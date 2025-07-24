function injectHTML(selector, url) {
    fetch(url)
        .then(res => {
            if (!res.ok) throw new Error(`Failed to fetch ${url}`);
            return res.text();
        })
        .then(html => {
            document.querySelector(selector).innerHTML = html;
        })
        .catch(err => console.error(err));
}

document.addEventListener("DOMContentLoaded", () => {
    injectHTML("header", "shared/header.html");
    injectHTML("footer", "shared/footer.html");
});
