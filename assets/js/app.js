
/* SPA Router para ONG - versão final (somente Projetos e Cadastro) */
(function(){
  const main = document.querySelector("main") || document.body;

  function extractMain(htmlText){
    const m = htmlText.match(/<main[^>]*>([\s\S]*)<\/main>/i);
    if(m) return m[1];
    const b = htmlText.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    if(b) return b[1];
    return htmlText;
  }

  async function loadPage(href, addHistory = true){
    try {
      const resp = await fetch(href, {cache: "no-store"});
      if(!resp.ok) throw new Error("HTTP "+resp.status);
      const text = await resp.text();
      const content = extractMain(text);
      main.innerHTML = content;
      const scripts = main.querySelectorAll("script");
      scripts.forEach(old => {
        const s = document.createElement("script");
        if(old.src) s.src = old.src;
        else s.textContent = old.textContent;
        document.body.appendChild(s);
        old.remove();
      });
      if(addHistory){
        const page = href.replace(/^.*[\/\\]/,"");
        const path = page === "index.html" ? "/" : "/" + page.replace(".html","");
        history.pushState({spa:true, href:href}, "", path);
      }
      window.scrollTo(0,0);
    } catch(err){
      console.error("Erro ao carregar", href, err);
      window.location.href = href;
    }
  }

  document.addEventListener("click", function(e){
    const a = e.target.closest("a");
    if(!a) return;
    const href = a.getAttribute("href");
    if(!href) return;
    const targetPages = ["projetos.html", "cadastro.html"];
    if(targetPages.includes(href)){
      e.preventDefault();
      loadPage(href, true);
    }
  });

  window.addEventListener("popstate", function(e){
    const path = location.pathname.replace(/^\/+/,'').replace(/\/+$/,'');
    if(!path || path === "index.html") {
      loadPage("index.html", false);
    } else if(path === "projetos" || path === "projetos.html"){
      loadPage("projetos.html", false);
    } else if(path === "cadastro" || path === "cadastro.html"){
      loadPage("cadastro.html", false);
    }
  });

  document.addEventListener("DOMContentLoaded", function(){
    const path = location.pathname.replace(/^\/+/,'').replace(/\/+$/,'');
    if(path === "projetos" || path === "projetos.html"){
      loadPage("projetos.html", false);
    } else if(path === "cadastro" || path === "cadastro.html"){
      loadPage("cadastro.html", false);
    }
  });
})();
