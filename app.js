document.addEventListener('DOMContentLoaded', () => {
  const stickyBar = document.getElementById('sticky-bar');

  if (stickyBar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        stickyBar.classList.remove('-translate-y-full');
        stickyBar.classList.add('translate-y-0');
      } else {
        stickyBar.classList.add('-translate-y-full');
        stickyBar.classList.remove('translate-y-0');
      }
    });
  }
});