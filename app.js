/* FOUNDRY-BUILT · TikTok Video to MP4/MP3 — Foundry Tools (web surface).
   Honest Tier-D page: browser CORS + signed URLs + TikTok ToS mean a server (yt-dlp) is
   required to fetch/convert. Ships UI + bring-your-own-backend hook. No fake downloads. */
(function () {
  "use strict";
  const { el } = RW;
  const app = document.getElementById("app");
  function render() {
    app.replaceChildren(
      el("div.rw-card", null,
        el("label.rw-label", null, "TikTok video URL"),
        el("div.rw-row", null, el("input", { id: "url", type: "url", placeholder: "https://www.tiktok.com/@user/video/…", style: { flex: 1 } }),
          sel("fmt", [["mp4", "MP4 video"], ["mp3", "MP3 audio"]], "mp4"),
          el("button.rw-btn", { onclick: go }, "Get")),
        el("div", { id: "out", style: { marginTop: ".8rem" } })),
      el("div.rw-card", null,
        el("h3", { style: { marginTop: 0 } }, "Why a server is required"),
        el("p.rw-note", null, "TikTok's media URLs are signed and CORS-protected, and downloading (especially watermark removal) is restricted by TikTok's Terms of Service. A self-hosted ", el("b", null, "yt-dlp + ffmpeg"), " service makes this a real client for your own authorized backend. The rest of Foundry Tools runs entirely in your browser at $0.")));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
  }
  function sel(id, opts, val) { const s = el("select", { id, style: { maxWidth: "130px" } }); opts.forEach(([v, t]) => s.append(el("option", { value: v, selected: v === val ? "" : null }, t))); return s; }
  function go() {
    const url = document.getElementById("url").value.trim(), out = document.getElementById("out");
    if (!/tiktok\.com/.test(url)) { out.replaceChildren(el("p.rw-warn", null, "Enter a valid TikTok URL.")); return; }
    out.replaceChildren(el("div.rw-card", { style: { borderColor: "var(--rw-warn)" } },
      el("p", null, el("b.rw-warn", null, "This step needs a backend (yt-dlp).")),
      el("div.rw-row", null, el("input", { id: "ep", type: "url", placeholder: "https://your-server.example/api/extract", style: { flex: 1 } }),
        el("button.rw-btn.ghost", { onclick: () => tryBackend(url) }, "Use my backend"))));
  }
  async function tryBackend(url) {
    const ep = document.getElementById("ep").value.trim(), out = document.getElementById("out"); if (!ep) return;
    const fmt = document.getElementById("fmt").value;
    try { const r = await fetch(`${ep}?format=${fmt}&url=${encodeURIComponent(url)}`); if (!r.ok) throw new Error("HTTP " + r.status);
      const b = await r.blob(), a = el("a", { href: URL.createObjectURL(b), download: "tiktok." + fmt }); document.body.append(a); a.click(); a.remove();
      out.append(el("p.rw-ok", { style: { marginTop: ".5rem" } }, "✓ Downloaded via your backend.")); }
    catch (e) { out.append(el("p.rw-err", { style: { marginTop: ".5rem" } }, "Backend call failed: " + e.message)); }
  }
  render();
})();
