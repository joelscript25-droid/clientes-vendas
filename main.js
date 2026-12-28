(function(){
  var C=CONFIG,$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  function toast(m){var t=document.getElementById("toast");t.textContent=m;t.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(function(){t.style.display="none"},3500)}
  document.getElementById("yr").textContent=new Date().getFullYear();
  $(".buy").forEach(function(b) {

    if (C.KINTU_CHECKOUT_URL) {

      b.href = C.KINTU_CHECKOUT_URL;
      b.rel = "noopener";

      b.addEventListener("click", function() {

        if (typeof window.fbq === "function") {
          window.fbq("track", "InitiateCheckout");
        }

      });

    } else {

      b.addEventListener("click", function(e) {
        e.preventDefault();
        toast("Link de checkout ainda não configurado.");
      });

    }

  });
  function embed(u,pos){
    var m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    if(m)return '<iframe src="https://www.youtube-nocookie.com/embed/'+m[1]+'" title="Vídeo" allowfullscreen loading="lazy"></iframe>';
    m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if(m)return '<iframe src="https://player.vimeo.com/video/'+m[1]+'" title="Vídeo" allowfullscreen loading="lazy"></iframe>';
    if(/^\/_blob\/|\.(mp4|webm)(\?|$)/i.test(u))return '<video src="'+u+'" controls playsinline preload="'+(pos?'none':'metadata')+'"'+(pos?' poster="'+pos+'"':'')+'></video>';
    return '<iframe src="'+u+'" title="Vídeo" allowfullscreen loading="lazy"></iframe>';
  }
  $("[data-video]").forEach(function(el){var u=C[el.getAttribute("data-video")];if(u)el.innerHTML=embed(u,el.getAttribute("data-video")==="VSL_VIDEO_URL"?C.VSL_POSTER_URL:"")});
  $("[data-needs]").forEach(function(el){el.hidden=!el.getAttribute("data-needs").split(",").every(function(k){return C[k]})});
  if(C.COVER_IMAGE_URL)$("[data-cover]").forEach(function(i){i.src=C.COVER_IMAGE_URL});
  if(C.PRODUCT_PRICE)$("[data-price]").forEach(function(el){el.textContent=C.PRODUCT_PRICE;el.className="price set"});
  $("[data-cfg]").forEach(function(el){el.textContent=C[el.getAttribute("data-cfg")]||""});
  if(C.REFUND_PERIOD&&C.REFUND_POLICY)$("[data-faqrefund]")[0].textContent="Prazo: "+C.REFUND_PERIOD+". "+C.REFUND_POLICY;
  var ol=document.getElementById("steps");
  C.PAYMENT_STEPS.forEach(function(s){var li=document.createElement("li");li.textContent=s;ol.appendChild(li)});
  if(C.PAYMENT_STEPS.length)document.getElementById("stepsFb").hidden=true;
  $("[data-legal]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();toast("Texto legal a preencher antes da publicação.")})});
  function route(){
    var pay=location.hash==="#como-pagar";
    document.body.classList.toggle("pay",pay);
    document.title=pay?"Como pagar – CLIENTES & VENDAS":"CLIENTES & VENDAS – JoelScript JS";
    if(!pay&&location.hash.length>1&&document.getElementById(location.hash.slice(1)))return;
    window.scrollTo(0,0);
  }
  window.addEventListener("hashchange",route);route();
  var st=document.getElementById("sticky"),hide=0;
  if("IntersectionObserver"in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){hide+=e.isIntersecting?1:-1});upd()});
    ["oferta","final"].forEach(function(id){io.observe(document.getElementById(id))});
  }
  function upd(){st.classList.toggle("on",window.scrollY>700&&hide<=0)}
  window.addEventListener("scroll",upd,{passive:true});
})();
