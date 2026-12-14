(() => {
  const profile = document.querySelector('#profile');
  document.querySelector('.avatar').onclick = () => profile.showModal();
  profile.querySelector('nav').addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    profile.close();
    if (link.hash === '#skills') document.querySelector('.toolkit-all').open = true;
  });
  profile.addEventListener('click', event => {
    if (event.target !== profile) return;
    const r = profile.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right ||
        event.clientY < r.top || event.clientY > r.bottom) profile.close();
  });
  function updateSky() {
    const h = new Date().getHours();
    document.documentElement.dataset.sky = h < 6 || h >= 20 ? 'night'
      : h < 9 ? 'dawn' : h < 17 ? 'day' : 'sunset';
  }
  updateSky();
  setInterval(updateSky, 60000);
  document.addEventListener('visibilitychange', updateSky);
})();
