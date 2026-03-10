// Scroll-triggered card animations
const cards = document.querySelectorAll('.card[data-aos]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
cards.forEach(card => observer.observe(card));

// Add to cart toast
function addToCart(name) {
  const toast = document.getElementById('toast');
  toast.textContent = `🌸 ${name} added to cart!`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// Contact form submit
function handleSubmit(e) {
  e.preventDefault();
  e.target.reset();
  const msg = document.getElementById('successMsg');
  msg.style.display = 'block';
  setTimeout(() => msg.style.display = 'none', 4000);
}
