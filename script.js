// Pipeline flow animation — only runs if the hero pipeline exists on this page
const pipeline = document.getElementById('pipeline');
if (pipeline) {
  const nodes = pipeline.querySelectorAll('.pipe-node');
  nodes.forEach((node, i) => {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.animationDelay = (i * 0.9) + 's';
    node.appendChild(p);
    setTimeout(function trigger(){
      node.classList.add('active');
      setTimeout(() => node.classList.remove('active'), 700);
    }, i * 900);
    setInterval(() => {
      node.classList.add('active');
      setTimeout(() => node.classList.remove('active'), 900);
    }, 3600);
  });
}

// Scroll reveal — runs on every page
const revealTargets = document.querySelectorAll('.stat, .cert, .cap-card, .current-card, .stack-group, .contact-item, .avail-card');
revealTargets.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
revealTargets.forEach(el => io.observe(el));
