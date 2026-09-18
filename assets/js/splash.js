document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');
  document.querySelectorAll('.lang-card').forEach(card => {
    card.addEventListener('click', () => {
      const lang = card.dataset.lang;
      if (lang) localStorage.setItem('preferredPortfolioLanguage', lang);
    });
  });
});
