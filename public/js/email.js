// Builds mailto: links at runtime from data-user / data-domain attributes so the
// full address never appears in the page source for spam-harvesting bots to scrape.
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.js-email').forEach(function (el) {
        var user = el.getAttribute('data-user');
        var domain = el.getAttribute('data-domain');
        if (!user || !domain) return;
        el.setAttribute('href', 'mailto:' + user + '@' + domain);
    });
});
