// Asks for the page again every 15 seconds and takes the list of servers from it.
const list = document.getElementById('servers');
const stale = document.getElementById('stale');
let last = new Date();

async function refresh() {
    if (document.hidden) {
        return;
    }
    try {
        const answer = await fetch('/');
        const page = new DOMParser().parseFromString(await answer.text(), 'text/html');
        const fresh = page.getElementById('servers').innerHTML;
        if (fresh !== list.innerHTML) {
            list.innerHTML = fresh;
        }
        last = new Date();
        stale.textContent = '';
    } catch {
        stale.textContent = `The server list does not answer. This is the list of ${last.toLocaleTimeString()}.`;
    }
}

setInterval(refresh, 15000);
document.addEventListener('visibilitychange', refresh);
