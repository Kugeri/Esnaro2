"use strict";
(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");
  const closeMenu = () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(expanded));
    nav.classList.toggle("is-open", expanded);
  });
  nav.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") { closeMenu(); toggle.focus(); } });
  const desktop = window.matchMedia("(min-width: 821px)");
  desktop.addEventListener("change", event => { if (event.matches) closeMenu(); });
  if ("IntersectionObserver" in window) {
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        links.forEach(link => { if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current"); });
      }
    }, { rootMargin: "-20% 0px -60% 0px" });
    links.forEach(link => { const section = document.querySelector(link.hash); if (section) observer.observe(section); });
  }
  const cards = [...document.querySelectorAll('.gear-card')];
  const kindButtons = [...document.querySelectorAll('.filter-buttons button')];
  const job = document.querySelector('#gear-job');
  const stage = document.querySelector('#gear-stage');
  let kind = 'zbrane';
  const filterGear = () => {
    let count = 0;
    cards.forEach(card => {
      const visible = card.dataset.kind === kind && (kind === 'sperky' || card.dataset.job === job.value) && (stage.value === 'vse' || stage.value === card.dataset.stage);
      card.hidden = !visible;
      if (visible) count++;
    });
    job.disabled = kind === 'sperky';
    kindButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.kind === kind)));
    document.querySelector('#gear-summary').textContent = `Zobrazeno předmětů: ${count}.`;
  };
  kindButtons.forEach(button => button.addEventListener('click', () => { kind = button.dataset.kind; filterGear(); }));
  job.addEventListener('change', filterGear);
  stage.addEventListener('change', filterGear);
  filterGear();
  const dialog = document.querySelector('#map-dialog');
  const mapImage = document.querySelector('#map-dialog-image');
  document.querySelectorAll('.map-preview').forEach(button => button.addEventListener('click', () => {
    document.querySelector('#map-dialog-title').textContent = button.dataset.title;
    mapImage.src = button.dataset.map;
    mapImage.alt = 'Atlas mapy ' + button.dataset.title;
    dialog.showModal();
  }));
  document.querySelector('.map-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
})();
