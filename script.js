/* Script para interação da página FETEC 2025
   - Smooth scroll para âncoras
   - Zoom do PDF embutido (controlado por escala CSS)
   - Botão Inscrever-se: informa que link ainda não foi definido (conforme solicitado)
*/

document.addEventListener('DOMContentLoaded', function () {
    // Atualiza o ano no footer
    document.getElementById('year').textContent = new Date().getFullYear();
  
    // Smooth scroll para links de navegação
    document.querySelectorAll('a.nav-link').forEach(function (link) {
      link.addEventListener('click', function (e) {
        // Se for um hash interno, faz scroll suave
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({behavior: 'smooth', block: 'start'});
            // Update focus for accessibility
            target.setAttribute('tabindex', '-1');
            target.focus({preventScroll: true});
          }
        }
      });
    });
  
    // CONTROLES DO PDF
    const pdfFrame = document.getElementById('pdfFrame');
    let scale = 1;
    const minScale = 0.6;
    const maxScale = 2.2;
    const step = 0.15;
  
    function applyScale() {
      pdfFrame.style.transform = `scale(${scale})`;
    }
  
    document.getElementById('pdfZoomIn').addEventListener('click', function(){
      if (scale + step <= maxScale) scale = +(scale + step).toFixed(2);
      applyScale();
    });
  
    document.getElementById('pdfZoomOut').addEventListener('click', function(){
      if (scale - step >= minScale) scale = +(scale - step).toFixed(2);
      applyScale();
    });
  
    // Botão Inscrever-se
    const inscreverBtn = document.getElementById('inscreverBtn');
    // Caso você queira setar o link depois, altere a variável abaixo:
    const VESTIBULINHO_URL = 'https://vestibulinho.etec.sp.gov.br/home/'; // <-- deixar string vazia significa "ainda vazio"
  
    inscreverBtn.addEventListener('click', function () {
      if (VESTIBULINHO_URL && VESTIBULINHO_URL.trim().length > 0) {
        window.location.href = VESTIBULINHO_URL;
      } else {
        // O usuário pediu que, no momento, esteja vazio. Avisamos.
        alert('O link do Vestibulinho 2025 ainda não foi definido. Em breve estará disponível aqui.');
      }
    });
  
    // Melhorias acessibilidade: indicar seção ativa durante scroll
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.main-nav a');
  
    function onScroll() {
      const fromTop = window.scrollY + 120;
      sections.forEach(sec => {
        if (sec.offsetTop <= fromTop && (sec.offsetTop + sec.offsetHeight) > fromTop) {
          navLinks.forEach(a => a.classList.remove('active'));
          const anchor = document.querySelector(`.main-nav a[href="#${sec.id}"]`);
          if (anchor) anchor.classList.add('active');
        }
      });
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
  });
  