// admin.js — AleCell Painel Administrativo

document.addEventListener('DOMContentLoaded', function () {

  // ---- SIDEBAR TOGGLE ----
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar   = document.getElementById('adminSidebar');
  const mainArea  = document.getElementById('adminMain');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', function () {
      sidebar.classList.toggle('collapsed');
      if (mainArea) mainArea.classList.toggle('expanded');
    });

    // Em mobile, clique fora fecha a sidebar
    document.addEventListener('click', function (e) {
      if (
        window.innerWidth <= 768 &&
        sidebar.classList.contains('open') &&
        !sidebar.contains(e.target) &&
        !toggleBtn.contains(e.target)
      ) {
        sidebar.classList.remove('open');
      }
    });

    // Em mobile o toggle abre/fecha com classe 'open'
    if (window.innerWidth <= 768) {
      toggleBtn.addEventListener('click', function () {
        sidebar.classList.toggle('open');
      });
    }
  }

  // ---- CONFIRMAÇÃO DE EXCLUSÃO ----
  document.querySelectorAll('[data-confirm]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (!confirm(el.dataset.confirm)) e.preventDefault();
    });
  });

  // ---- ALERTAS AUTO-DISMISS (admin) ----
  document.querySelectorAll('.alert').forEach(function (alerta) {
    setTimeout(function () {
      alerta.style.transition = 'opacity 0.5s ease';
      alerta.style.opacity = '0';
      setTimeout(function () { alerta.remove(); }, 500);
    }, 5000);
  });

});
