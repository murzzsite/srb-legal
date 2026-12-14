(() => {
  const KEY = 'srb_cookie_ok';
  let seen = false;
  try { seen = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (seen) return;
  const box = document.createElement('div');
  box.className = 'cookie';
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Уведомление о cookie');
  box.innerHTML = 'Сайт использует только технические данные браузера и подгружает шрифты Google. Подробнее в <a href="privacy.html">политике обработки данных</a>.<br><button type="button" class="btn btn--primary">Понятно</button>';
  box.querySelector('button').addEventListener('click', () => {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    box.remove();
  });
  document.body.appendChild(box);
})();
