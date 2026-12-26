(function(){
  var PIXEL='1891306918855319', KEY='cookie_consent_v2', CLARITY='zz9gxdnxvw';
  function cargar(){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init',PIXEL); fbq('track','PageView');
    (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script",CLARITY);
    window.clarity('consent');
  }
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a&&!a.hasAttribute('data-arr')&&window.fbq){fbq('track','Contact');}});
  var v=null; try{v=localStorage.getItem(KEY)}catch(e){}
  if(v==='si'){cargar();return;}
  if(v==='no')return;
  var d=document.createElement('div');
  d.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:9999;background:rgba(9,21,64,.97);padding:14px 20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between';
  d.innerHTML='<p style="margin:0;font-size:.82rem;color:#cbd5e1;flex:1;min-width:220px">Este sitio usa cookies de Meta y Microsoft Clarity para medir mi publicidad y ver cómo se usa la página. <a href="politica-privacidad.html" style="color:#93c5fd;text-decoration:underline">Ver política de privacidad</a>.</p><div style="display:flex;gap:10px"></div>';
  [['Rechazar','no','transparent'],['Aceptar','si','#2563eb']].forEach(function(o){
    var b=document.createElement('button');b.textContent=o[0];
    b.style.cssText='background:'+o[2]+';color:#fff;border:1px solid #2563eb;border-radius:8px;padding:8px 20px;font-size:.82rem;font-weight:600;cursor:pointer';
    b.onclick=function(){try{localStorage.setItem(KEY,o[1])}catch(e){}d.remove();if(o[1]==='si')cargar();};
    d.lastChild.appendChild(b);
  });
  document.body.appendChild(d);
})();
