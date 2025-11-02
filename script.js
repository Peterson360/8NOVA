// NAV HIGHLIGHT + SMOOTH SCROLL
document.querySelectorAll('.main-nav .nav-link').forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    const id = link.getAttribute('href');
    document.querySelector(id).scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// highlight current section while scrolling
const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
const sections = Array.from(document.querySelectorAll('section'));

function onScroll(){
  const y = window.scrollY;
  let current = sections[0].id;
  for(let s of sections){
    if (s.offsetTop - 120 <= y) current = s.id;
  }
  navLinks.forEach(a=>{
    a.classList.toggle('active', a.getAttribute('href') === '#'+current);
  });

  // header tint
  const header = document.querySelector('.site-header');
  header.style.background = (window.scrollY > 80) ? 'rgba(0,0,0,0.28)' : 'rgba(0,0,0,0.18)';
}
window.addEventListener('scroll', onScroll);
onScroll();

// small progressive entrance for cards (lightweight)
const appearObserver = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) {
      e.target.classList.add('in-view');
      appearObserver.unobserve(e.target);
    }
  });
},{threshold: 0.12});

document.querySelectorAll('.team-card, .project-card, .hero-card').forEach(node=>{
  appearObserver.observe(node);
});
