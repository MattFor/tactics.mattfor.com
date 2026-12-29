// Puts buttons and a counter over each strip of pictures, and opens a large view after a click on a picture.
// Without this script the strip still scrolls, and a click opens the picture file.

// Chat apps paint the bar beside a link in the green of the page. The browser gets the dark ground.
document.querySelector('meta[name="theme-color"]').content = '#1b1c18';

// A picture with data-film is a short film: it plays over the picture while more than half of it is on the screen.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const toggled = new Set();
const isPaused = (picture) => reduced !== toggled.has(picture.dataset.film);
const watch = new IntersectionObserver(
    (changes) => {
        for (const { target, isIntersecting } of changes) {
            let film = target.parentElement.querySelector('video');
            if (!isIntersecting || isPaused(target)) {
                film?.pause();
                continue;
            }
            if (!film) {
                film = document.createElement('video');
                film.muted = film.loop = film.playsInline = true;
                film.ariaHidden = 'true';
                film.src = `${target.dataset.film}${target.clientWidth * Math.min(devicePixelRatio, 2) > 1400 ? '' : '-960'}.mp4`;
                target.after(film);
            }
            film.play().catch(() => {}); // the picture below stays when the browser cannot play it
        }
    },
    { threshold: 0.5 }
);

function films(part) {
    for (const picture of part.querySelectorAll('[data-film]')) {
        watch.unobserve(picture);
        watch.observe(picture);
    }
}

function control(box) {
    const strip = box.querySelector('.strip');
    const total = strip.children.length;
    const place = document.createElement('span');
    const bar = document.createElement('div');
    bar.className = 'turn';
    let at = 0;
    let rest = 0;
    let hold;

    const currentFilm = () => strip.children[at]?.querySelector('[data-film]');
    const name = strip.getAttribute('aria-label');
    const show = () => {
        place.textContent = `${at + 1} of ${total}`;
        if (!hold) {
            return;
        }
        const picture = currentFilm();
        hold.hidden = !picture;
        if (picture) {
            const word = isPaused(picture) ? 'Play' : 'Pause';
            hold.textContent = word;
            hold.setAttribute('aria-label', `${word} film: ${name}`);
        }
    };
    const step = (by) => {
        at = (at + by + total) % total;
        strip.scrollTo({ left: at * strip.clientWidth });
        show();
    };
    const jump = (to) => {
        at = to;
        strip.scrollTo({ left: at * strip.clientWidth, behavior: 'instant' });
        show();
    };

    // a swipe or a key also moves the strip; the counter follows when it stands still
    strip.addEventListener('scroll', () => {
        clearTimeout(rest);
        rest = setTimeout(() => {
            at = Math.round(strip.scrollLeft / strip.clientWidth);
            show();
        }, 100);
    });
    bar.append(
        button('\u2039', `Previous picture: ${name}`, () => step(-1)),
        place,
        button('\u203a', `Next picture: ${name}`, () => step(1))
    );
    if (strip.querySelector('[data-film]')) {
        hold = button('', '', () => {
            const picture = currentFilm();
            if (!picture) {
                return;
            }
            const key = picture.dataset.film;
            if (toggled.has(key)) {
                toggled.delete(key);
            } else {
                toggled.add(key);
            }
            show();
            watch.unobserve(picture);
            watch.observe(picture);
        });
        hold.className = 'hold';
        bar.append(hold);
    }
    box.append(bar);
    show();
    films(box);
    return { step, jump, at: () => at };
}

function button(sign, words, click) {
    const made = document.createElement('button');
    made.type = 'button';
    made.textContent = sign;
    made.setAttribute('aria-label', words);
    made.addEventListener('click', click);
    return made;
}

function enlarge(small, name, links, first) {
    const viewer = document.createElement('dialog');
    viewer.className = 'viewer';
    viewer.setAttribute('aria-label', name);
    const box = document.createElement('div');
    box.className = 'gallery';
    const strip = document.createElement('div');
    strip.className = 'strip';
    strip.setAttribute('aria-label', name);
    for (const link of links) {
        const figure = document.createElement('figure');
        const picture = link.firstElementChild.cloneNode();
        const caption = document.createElement('figcaption');
        picture.sizes = '100vw';
        caption.textContent = picture.alt;
        figure.append(picture, caption);
        strip.append(figure);
    }
    box.append(strip);
    const large = control(box);
    const close = button('\u00d7', 'Close', () => viewer.close());
    close.className = 'close';
    box.append(close);
    viewer.append(box);
    viewer.addEventListener('click', (event) => event.target === viewer && viewer.close());
    viewer.addEventListener('keydown', (event) => {
        const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
        if (by) {
            event.preventDefault();
            large.step(by);
        }
    });
    viewer.addEventListener('close', () => {
        small.jump(large.at());
        for (const picture of viewer.querySelectorAll('[data-film]')) {
            watch.unobserve(picture);
        }
        viewer.remove();
        films(document);
    });
    for (const film of document.querySelectorAll('video')) {
        film.pause();
    }
    document.body.append(viewer);
    viewer.showModal();
    large.jump(first);
}

for (const box of document.querySelectorAll('.gallery')) {
    const small = control(box);
    const name = box.querySelector('.strip').getAttribute('aria-label');
    const links = [...box.querySelectorAll('.strip a')];
    links.forEach((link, i) =>
        link.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey) {
                return;
            }
            event.preventDefault();
            enlarge(small, name, links, i);
        })
    );
}
