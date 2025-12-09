
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav ul');
  if(btn){
    btn.addEventListener('click', () => {
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  // simple fade-in on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) e.target.style.opacity = 1, e.target.style.transform = 'translateY(0)';
    });
  }, {threshold: 0.15});

  document.querySelectorAll('.card, .team-member, form').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity .6s ease, transform .6s cubic-bezier(.2,.9,.3,1)';
    io.observe(el);
  });
});
