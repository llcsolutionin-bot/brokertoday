/* Google Analytics for the public pages of brokertoday.in.
   Not loaded on admin-sp.html. rangoli.html has its own copy with plot events.
   Never send names, phone numbers or OTPs from here. */
(function () {
    var ID = 'G-K0CZRBVHM7';
    if (!/(^|\.)brokertoday\.in$/.test(location.hostname)) return;   // no hits from local testing

    // Login tools hold customers' phone numbers in links and order ids in the address.
    // Google's code never runs in those pages: an isolated frame counts the visit only.
    var tool = location.pathname.match(/\/(service|marketing)(\.html)?$/);
    if (tool) {
        var f = document.createElement('iframe');
        f.referrerPolicy = 'no-referrer';
        f.src = '/ga-view.html#' + tool[1];
        f.title = ''; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true');
        f.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
        (document.body || document.documentElement).appendChild(f);
        setTimeout(function () { f.remove(); }, 20000);
        return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID);
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href]');
        if (!a) return;
        if (/^tel:/i.test(a.href)) gtag('event', 'call_click');
        else if (/wa\.me|whatsapp/i.test(a.href)) gtag('event', 'whatsapp_click');
        else if (/maps\.app\.goo\.gl|google\.[a-z.]+\/maps/i.test(a.href)) gtag('event', 'maps_click');
    }, true);

    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
})();
