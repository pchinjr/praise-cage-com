function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

export default function HTML(props = {}) {
  const {
    title = "",
    html = "",
    imageUrl = "",
    releaseYear = "",
    api = "",
    genres = [],
  } = props;
  const safeTitle = escapeHtml(title);
  const poster = imageUrl
    ? `<img src="${escapeHtml(imageUrl)}" alt="${safeTitle} poster">`
    : `<div class="poster-placeholder" role="img" aria-label="Coming soon poster"><span>COMING<br>SOON</span></div>`;
  const genreTags = genres.map((genre) => `<span class="genre-tag">${escapeHtml(genre)}</span>`).join("");
  const safeApi = escapeHtml(api || "Not specified");

  return `<!doctype html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <meta name="theme-color" content="#f5ecd9">
      <title>${safeTitle} — Praise Cage</title>
      <style>
        :root{--paper:#f5ecd9;--ink:#121212;--red:#ef2b20;--blue:#1257bd;--yellow:#ffc400}
        *{box-sizing:border-box}
        body{margin:0;background:var(--paper);color:var(--ink);font-family:Arial,sans-serif;background-image:radial-gradient(#624d2b18 .7px,transparent .7px);background-size:7px 7px}
        a{color:inherit}
        .site-shell{width:min(1320px,calc(100% - 48px));margin:auto}
        .topbar{min-height:104px;display:flex;align-items:center;gap:28px;border-bottom:1px solid #1a1a1a55}
        .brand{font-size:clamp(2.6rem,5.8vw,5rem);line-height:.8;letter-spacing:-.09em;font-weight:900;text-decoration:none;white-space:nowrap}
        .collection{border-left:2px solid;padding-left:24px;font-size:13px;letter-spacing:.24em;line-height:1.35;font-weight:800;max-width:175px}
        .nav{display:flex;gap:42px;align-items:center;margin-left:auto;font-size:18px;font-weight:800}
        .nav a{text-decoration:none;position:relative}
        .nav a.active:after{content:"";position:absolute;height:5px;left:0;right:0;bottom:-11px;background:var(--red)}
        .project-hero{min-height:390px;display:grid;grid-template-columns:42% 58%;overflow:hidden;border-bottom:2px solid var(--ink)}
        .hero-copy{position:relative;z-index:1;padding:46px 24px 34px 12px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}
        .back-link{font-size:13px;font-weight:800;letter-spacing:.12em;text-decoration:none;text-transform:uppercase;margin-bottom:30px}
        .back-link:hover{text-decoration:underline;text-decoration-color:var(--red);text-decoration-thickness:3px;text-underline-offset:4px}
        .eyebrow{font-size:12px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;margin:0 0 12px}
        .hero-copy h1{position:relative;z-index:1;font-family:Arial,sans-serif;font-size:clamp(2.6rem,5vw,5.5rem);line-height:.92;letter-spacing:-.075em;text-transform:uppercase;margin:0;overflow-wrap:anywhere}
        .intro{position:relative;z-index:1;max-width:48ch;font-weight:700;font-size:15px;line-height:1.55;letter-spacing:.08em;text-transform:uppercase;margin:18px 0 20px}
        .hero-copy:after{content:"";position:absolute;z-index:0;left:-36px;bottom:0;width:min(85%,430px);height:152px;background:var(--yellow);border-radius:430px 430px 0 0}
        .project-art{position:relative;min-height:390px;background:var(--red);overflow:hidden;isolation:isolate;display:flex;justify-content:center;align-items:stretch}
        .project-art:before{content:"";position:absolute;z-index:-1;inset:0 0 0 72%;background:var(--blue)}
        .poster-frame{height:100%;width:min(48%,360px);margin:0 auto;position:relative;z-index:1;overflow:hidden;background:#1b1b1b;box-shadow:0 0 0 1px #12121225}
        .poster-frame img{display:block;width:100%;height:100%;min-height:390px;object-fit:cover;filter:grayscale(.12) contrast(1.05)}
        .poster-placeholder{height:100%;min-height:390px;display:grid;place-items:center;background:var(--ink);color:var(--paper);font-size:28px;font-weight:900;letter-spacing:.14em;text-align:center}
        .facts{display:flex;align-items:center;gap:22px;flex-wrap:wrap;padding:15px 12px;border-bottom:1px solid #12121266;font-weight:800;font-size:13px;letter-spacing:.08em;text-transform:uppercase}
        .fact{display:flex;gap:8px;align-items:center}.fact-label{opacity:.58}.genre-tags{display:flex;gap:7px;flex-wrap:wrap}.genre-tag{border:1px solid #12121255;border-radius:99px;padding:5px 9px;font-size:11px}
        .project-content{padding:40px 12px 64px}
        .project-body{max-width:1000px;margin:0 auto;background:#f8f0e2d9;border:1px solid #1212122b;padding:clamp(22px,4vw,52px);line-height:1.7;box-shadow:8px 8px 0 #1212120d}
        .project-body h1,.project-body h2,.project-body h3,.project-body h4,.project-body h5,.project-body h6{font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:-.04em;line-height:1.08;margin:2.2rem 0 1rem}
        .project-body h1{font-size:clamp(1.8rem,4vw,3rem)}.project-body h2{font-size:clamp(1.45rem,3vw,2.2rem)}.project-body h3{font-size:1.35rem}
        .project-body>:first-child{margin-top:0}
        .project-body p,.project-body li{font-size:16px;line-height:1.7}
        .project-body a{color:#104a9c;text-decoration-thickness:1px;text-underline-offset:3px}
        .project-body strong{font-weight:800}
        .project-body img{display:block;max-width:100%;height:auto}
        .project-body blockquote{margin:1.5rem 0;padding:12px 18px;border-left:5px solid var(--red);background:#ef2b2010}
        .project-body hr{border:0;border-top:2px solid #12121255;margin:2.5rem 0}
        .project-body code,.project-body pre{font-family:ui-monospace,SFMono-Regular,Consolas,monospace}
        .project-body pre{background:#151515;color:#f5ecd9;padding:20px;overflow-x:auto;border-left:5px solid var(--blue);line-height:1.5}
        .project-body code:not(pre code){background:#12121212;padding:2px 5px}
        .project-body table{width:100%;border-collapse:collapse;display:block;overflow-x:auto}.project-body th,.project-body td{border:1px solid #12121244;padding:8px 12px;text-align:left}
        footer{display:flex;justify-content:space-between;gap:16px;border-top:1px solid #12121255;padding:16px 0 24px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
        @media(max-width:800px){.site-shell{width:min(100% - 28px,620px)}.topbar{min-height:82px;gap:14px}.brand{font-size:2.55rem}.collection{display:none}.nav{gap:18px;font-size:14px}.project-hero{grid-template-columns:1fr}.hero-copy{padding:28px 8px 34px;min-height:310px}.back-link{margin-bottom:24px}.hero-copy:after{height:120px;width:300px}.project-art{min-height:310px}.poster-frame{width:min(52%,260px)}.poster-frame img,.poster-placeholder{min-height:310px}.facts{gap:12px;padding:14px 8px}.project-content{padding:24px 0 44px}.project-body{padding:24px 20px}.project-body p,.project-body li{font-size:15px}}
        @media(max-width:460px){.nav a[href="#about"]{display:none}.hero-copy h1{font-size:clamp(2.45rem,13vw,3.5rem)}.project-art{min-height:270px}.poster-frame{width:56%}.poster-frame img,.poster-placeholder{min-height:270px}.facts{font-size:11px}.project-body{padding:20px 16px}footer{font-size:10px}}
      </style>
    </head>
    <body>
      <div class="site-shell">
        <header class="topbar">
          <a class="brand" href="/">PRAISECAGE.</a>
          <div class="collection">THE<br>NICOLAS CAGE<br>WEB COLLECTION</div>
          <nav class="nav" aria-label="Main navigation"><a class="active" href="/">FILMS</a><a href="/#apis">APIS</a><a href="/#about">ABOUT</a></nav>
        </header>
        <section class="project-hero" id="about">
          <div class="hero-copy">
            <a class="back-link" href="/">← ALL FILMS</a>
            <p class="eyebrow">Nicolas Cage web collection</p>
            <h1>${safeTitle}</h1>
            <p class="intro">A browser experiment inspired by the films of Nicolas Cage.</p>
          </div>
          <div class="project-art"><div class="poster-frame">${poster}</div></div>
        </section>
        <div class="facts" aria-label="Film details">
          ${releaseYear ? `<div class="fact"><span class="fact-label">Release</span><span>${escapeHtml(releaseYear)}</span></div>` : ""}
          <div class="fact"><span class="fact-label">Web API</span><span>${safeApi}</span></div>
          ${genres.length ? `<div class="genre-tags" aria-label="Genres">${genreTags}</div>` : ""}
        </div>
        <main class="project-content"><article class="project-body">${html}</article></main>
        <footer><a href="/">← Browse all films</a><span>Praise Cage · Browser API collection</span></footer>
      </div>
      <script>
        const posterImg=document.querySelector('.poster-frame img');
        if(posterImg)posterImg.addEventListener('error',()=>{posterImg.remove();document.querySelector('.poster-frame').innerHTML='<div class="poster-placeholder" role="img" aria-label="Coming soon poster"><span>COMING<br>SOON</span></div>'},{once:true});
      </script>
    </body>
    </html>`;
}
