// node --test test/site.test.mjs   Checks the files that go online: links, metadata, sitemap, robots.txt and llms.txt.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const HOST = 'tactics.mattfor.com';
const ROOT = join(import.meta.dirname, '..', 'site');
// Paths that another build puts on the server
const ELSEWHERE = [];

const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const files = readdirSync(ROOT, { recursive: true }).filter((file) => statSync(join(ROOT, file)).isFile());
const html = files.filter((file) => file.endsWith('.html') && !/^google\w+\.html$/.test(file));
const pages = html.filter((file) => file !== '404.html' && !/http-equiv="refresh"/i.test(read(file)));
const urlOf = (file) => `https://${HOST}/${file.replace(/(^|\/)index\.html$/, '$1')}`;
const all = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
const plain = (text) => text.replaceAll('&amp;', '&');
const meta = (text, name) =>
    text.match(new RegExp(`<meta\\s[^>]*(?:name|property)="${name}"[^>]*?\\scontent="([^"]*)"`, 's'))?.[1];

function found(path) {
    if (ELSEWHERE.some((start) => path.startsWith(start))) return true;
    const file = decodeURIComponent(path).slice(1);
    return [file, `${file}.html`, join(file, 'index.html')].some(
        (name) => existsSync(join(ROOT, name)) && statSync(join(ROOT, name)).isFile()
    );
}

function faults(check) {
    const list = html.flatMap((file) => check(read(file), file).map((fault) => `${file}: ${fault}`));
    assert.deepEqual(list, []);
}

test('each address in a page leads to a file', () =>
    faults((text, file) => {
        const sets = all(text, /\s(?:srcset|imagesrcset)="([^"]+)"/g).flatMap((set) =>
            set.split(',').map((part) => part.trim().split(/\s+/)[0])
        );
        return [...all(text, /\s(?:href|src|poster)="([^"]+)"/g), ...sets]
            .map((link) => new URL(plain(link), urlOf(file)))
            .filter((url) => url.host === HOST && !found(url.pathname))
            .map((url) => `no file for ${url.pathname}`);
    }));

test('each part of a page that a link names is there', () =>
    faults((text, file) =>
        all(text, /\shref="([^"]+)"/g)
            .map((link) => new URL(plain(link), urlOf(file)))
            .filter((url) => url.href.startsWith(`${urlOf(file)}#`) && url.hash.length > 1)
            .map((url) => decodeURIComponent(url.hash.slice(1)))
            .filter((id) => !text.includes(`id="${id}"`))
            .map((id) => `no part #${id}`)
    ));

test('each page has the data that search engines and chat apps read', () =>
    faults((text, file) => {
        const list = [];
        const need = (good, fault) => good || list.push(fault);
        need(/<html[^>]*\slang="/.test(text), 'no lang');
        need(/<title>[^<]{5,70}<\/title>/.test(text), 'title: 5 to 70 characters');
        need(/<h1[\s>]/.test(text), 'no h1');
        if (!pages.includes(file)) return list;
        const about = plain(meta(text, 'description') ?? '');
        need(about.length >= 50 && about.length <= 200, `description: ${about.length} characters, not 50 to 200`);
        const canonical = text.match(/<link\s[^>]*rel="canonical"[^>]*\shref="([^"]+)"/)?.[1];
        need(canonical?.startsWith(`https://${HOST}/`), 'no canonical address');
        need(canonical === meta(text, 'og:url'), 'og:url is not the canonical address');
        for (const name of ['og:title', 'og:description', 'og:image', 'og:image:alt', 'twitter:card'])
            need(meta(text, name), `no ${name}`);
        need(found(new URL(meta(text, 'og:image') ?? '/none', urlOf(file)).pathname), 'no file for og:image');
        need(/max-image-preview:large/.test(meta(text, 'robots') ?? ''), 'robots: no max-image-preview:large');
        const data = all(text, /<script type="application\/ld\+json">(.*?)<\/script>/gs);
        need(data.length, 'no JSON-LD');
        for (const part of data) JSON.parse(part);
        return list;
    }));

test('no page turns a crawler away', () => {
    const robots = read('robots.txt');
    assert.doesNotMatch(robots, /^Disallow:\s*\S/im);
    for (const name of [
        '\\*',
        'Googlebot',
        'bingbot',
        'GPTBot',
        'ClaudeBot',
        'PerplexityBot',
        'CCBot',
        'Google-Extended',
        'archive.org_bot'
    ])
        assert.match(robots, new RegExp(`^User-agent: ${name}$`, 'm'));
    assert.match(robots, /^Content-Signal: search=yes, ai-input=yes, ai-train=yes$/m);
    assert.match(robots, /^Allow: \/$/m);
    assert.ok(robots.includes(`Sitemap: https://${HOST}/sitemap.xml`));
    faults((text, file) =>
        file !== '404.html' && /noindex|nofollow"|noai/i.test(meta(text, 'robots') ?? '') ? ['noindex'] : []
    );
});

test('the sitemap has each page once', () => {
    const canonical = pages.map((file) => read(file).match(/rel="canonical"[^>]*\shref="([^"]+)"/)?.[1] ?? urlOf(file));
    const listed = all(read('sitemap.xml'), /<loc>([^<]+)<\/loc>/g).filter(
        (url) => !ELSEWHERE.some((start) => new URL(url).pathname.startsWith(start))
    );
    assert.deepEqual(listed.toSorted(), [...new Set(canonical)].toSorted());
});

test('llms.txt names the pages', () => {
    const text = read('llms.txt');
    assert.match(text, /^# .+\n\n> .+/);
    const links = all(text, /\]\((https:\/\/[^)]+)\)/g).filter((url) => new URL(url).host === HOST);
    assert.ok(links.length);
    assert.deepEqual(
        links.filter((url) => !found(new URL(url).pathname)),
        []
    );
});

test('the text never addresses the reader', () =>
    faults((text) => {
        const words = text.replace(/<(script|style|pre|code)[\s>].*?<\/\1>/gs, ' ').replace(/<[^>]+>/g, ' ');
        return all(words, /((?:\S+\s+){0,3}\b(?:you|your|yours|yourself)\b(?:\s+\S+){0,3})/gi).map((part) =>
            part.replace(/\s+/g, ' ')
        );
    }));

test('the usual files of a site are there', () =>
    assert.deepEqual(
        ['favicon.ico', '404.html', 'google51cd551df52b5546.html'].filter((file) => !files.includes(file)),
        []
    ));
