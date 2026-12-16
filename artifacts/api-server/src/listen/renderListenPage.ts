function escapeHtml(value: string): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderListenPage(title: string, audioUrl: string): string {
  const t = escapeHtml(title);
  const src = escapeHtml(audioUrl);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<script>!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f);}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"Xdi1DHrTs1CGRBmRBYtiQb",debug:true});</script>
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="robots" content="noindex, nofollow" />
<title>${t} | Revryze</title>
<link rel="icon" type="image/x-icon" href="/favicon.ico" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-JYE520TK8T"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-JYE520TK8T');
</script>
<script type="text/javascript">
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "yd3hfp2nei");
</script>
<style>
  *,*::before,*::after{box-sizing:border-box}
  html,body{margin:0;padding:0}
  body{
    min-height:100vh;min-height:100dvh;
    background:#060807;
    background-image:radial-gradient(ellipse 70% 45% at 50% 0%,rgba(43,240,166,.07),transparent 70%);
    color:#F4F6F4;
    font-family:"Space Grotesk","Inter",system-ui,-apple-system,"Segoe UI",sans-serif;
    -webkit-font-smoothing:antialiased;
    display:flex;flex-direction:column;
  }
  header{padding:28px 24px;border-bottom:1px solid #1c2821}
  .logo{display:inline-flex;align-items:center;border-radius:6px}
  .logo img{height:32px;width:auto;display:block}
  main{flex:1;display:flex;align-items:center;justify-content:center;padding:48px 20px 72px}
  .card{
    width:100%;max-width:640px;
    background:#101513;border:1px solid #1c2821;border-radius:16px;
    padding:40px 36px;
  }
  .card::before{content:"";display:block;width:40px;height:3px;background:#2BF0A6;border-radius:2px;margin-bottom:24px}
  h1{margin:0 0 28px;font-size:clamp(1.5rem,4vw,2.125rem);line-height:1.15;font-weight:700;letter-spacing:-0.02em}
  audio{display:block;width:100%;border-radius:999px;color-scheme:dark}
  a:focus-visible,audio:focus-visible{outline:2px solid #2BF0A6;outline-offset:4px}
  @media (max-width:600px){
    header{padding:20px 18px}
    .logo img{height:26px}
    main{align-items:flex-start;padding:32px 16px 48px}
    .card{padding:28px 20px;border-radius:12px}
  }
</style>
</head>
<body>
<header>
  <a class="logo" href="/" aria-label="Revryze home"><img src="/revryze-wordmark.png" alt="Revryze" /></a>
</header>
<main>
  <section class="card">
    <h1 id="listen-title">${t}</h1>
    <audio controls preload="metadata" aria-labelledby="listen-title">
      <source src="${src}" type="audio/mpeg" />
    </audio>
  </section>
</main>
</body>
</html>`;
}
