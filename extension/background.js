// Service worker — proxies TMDB fetch requests from the content script.
// Content scripts cannot make cross-origin requests directly; messages
// are passed here so the extension's host_permissions apply.

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg.type !== 'tmdb_fetch') return false;

    fetch(msg.url, {
        credentials: 'include', // send browser cookies (aws-waf-token etc.)
        headers: msg.headers,
    })
        .then(async r => sendResponse({ status: r.status, text: await r.text() }))
        .catch(err => sendResponse({ error: err.message }));

    return true; // keep message channel open for async sendResponse
});
