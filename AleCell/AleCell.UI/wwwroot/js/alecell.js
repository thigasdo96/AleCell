// ============================================================
// ALECELL — JavaScript Principal
// ============================================================

document.addEventListener('DOMContentLoaded', function () {

  // ---- MENU MOBILE ----
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      navLinks.classList.toggle('aberto');
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', function (e) {
      if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('aberto');
      }
    });
  }

  // ---- FAQ ACCORDION ----
  // Exposto globalmente para uso no onclick do HTML
  window.toggleFaq = function (btn) {
    const item = btn.parentElement;
    const resposta = item.querySelector('.faq-resposta');
    const icon = btn.querySelector('.faq-icon');
    const isAberto = resposta.classList.contains('aberto');

    // Fechar todos os itens abertos
    document.querySelectorAll('.faq-resposta.aberto').forEach(function (r) {
      r.classList.remove('aberto');
    });
    document.querySelectorAll('.faq-icon').forEach(function (i) {
      i.textContent = '+';
    });

    // Abrir o clicado (se estava fechado)
    if (!isAberto) {
      resposta.classList.add('aberto');
      icon.textContent = '−';
    }
  };

  // ---- ALERTAS AUTO-DISMISS ----
  const alertas = document.querySelectorAll('.alert');
  alertas.forEach(function (alerta) {
    setTimeout(function () {
      alerta.style.transition = 'opacity 0.5s ease';
      alerta.style.opacity = '0';
      setTimeout(function () { alerta.remove(); }, 500);
    }, 5000);
  });

  // ---- SELETOR DE ESTRELAS (Avaliação) ----
  const estrelasLabels = document.querySelectorAll('.estrela-label');
  estrelasLabels.forEach(function (label, index) {
    label.addEventListener('mouseenter', function () {
      estrelasLabels.forEach(function (l, i) {
        l.querySelector('span').style.opacity = i <= index ? '1' : '0.3';
      });
    });

    label.addEventListener('mouseleave', function () {
      const checked = document.querySelector('.estrela-label input:checked');
      const checkedIndex = checked ? parseInt(checked.value) - 1 : -1;
      estrelasLabels.forEach(function (l, i) {
        l.querySelector('span').style.opacity = i <= checkedIndex ? '1' : '0.3';
      });
    });

    label.addEventListener('click', function () {
      const val = parseInt(label.querySelector('input').value) - 1;
      estrelasLabels.forEach(function (l, i) {
        l.querySelector('span').style.opacity = i <= val ? '1' : '0.3';
      });
    });
  });

  // ---- SELETOR DE PARCELAS ----
  const parcelaOpcoes = document.querySelectorAll('.parcela-opcao input');
  parcelaOpcoes.forEach(function (input) {
    input.addEventListener('change', function () {
      // Remover destaque de todos
      document.querySelectorAll('.parcela-card').forEach(function (card) {
        card.style.borderColor = '';
        card.style.background = '';
      });
      // Destacar o selecionado
      const card = input.nextElementSibling;
      if (card) {
        card.style.borderColor = 'var(--verde-neon)';
        card.style.background = 'rgba(0,255,0,0.08)';
      }
    });
  });

  // ---- CONFIRMAÇÃO DE FORMULÁRIOS DESTRUTIVOS ----
  // Já tratado com onclick="return confirm(...)" nas views

  // ---- EFEITO NEON NO LOGO ----
  const logo = document.querySelector('.logo');
  if (logo) {
    setInterval(function () {
      logo.style.textShadow = '0 0 20px rgba(0,255,0,0.8), 0 0 40px rgba(0,255,0,0.4)';
      setTimeout(function () {
        logo.style.textShadow = '0 0 12px rgba(0,255,0,0.35)';
      }, 150);
    }, 3000);
  }

  // ---- ANIMAÇÃO DE ENTRADA DOS CARDS ----
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.produto-card, .servico-card, .stat-card, .diferencial-item').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    observer.observe(el);
  });

});
