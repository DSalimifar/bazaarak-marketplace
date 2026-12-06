/* DYS GROUP anonymous page-view counter.
   No cookies, no local storage, no personal data. Skips Do-Not-Track, admin pages and pages marked off. */
(function () {
  try {
    var d = document, l = location;
    if (l.protocol === "file:" || /^(localhost|127\.|0\.0\.0\.0)/.test(l.hostname)) return;
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return;
    var off = d.querySelector('meta[name="dys-analytics"]');
    if (off && off.content === "off") return;
    if (/^\/admin(\/|$)/.test(l.pathname)) return;
    var p = l.pathname.replace(/index\.html$/, "");
    var id = new URLSearchParams(l.search).get("id");
    if (id && /^[\w-]{1,80}$/.test(id)) p += "?id=" + id;
    var ref = "";
    try { if (d.referrer) { var h = new URL(d.referrer).hostname; if (h && h !== l.hostname) ref = h; } } catch (e) {}
    function send() {
      fetch("https://api.dysgroup.ir/api/hit", {
        method: "POST", mode: "cors", credentials: "omit", keepalive: true,
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify({ path: p, ref: ref, title: (d.title || "").slice(0, 120) })
      }).catch(function () {});
    }
    if (d.readyState === "complete") setTimeout(send, 600);
    else addEventListener("load", function () { setTimeout(send, 600); });
  } catch (e) {}
})();
