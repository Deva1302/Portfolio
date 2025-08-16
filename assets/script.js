// UI interactions and content loading
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const navLinks = document.getElementById('navLinks');
document.querySelector('.menu-toggle')?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
});

// Projects
fetch('assets/projects.js')
  .catch(() => {});

(async () => {
  try {
    const { projects } = await import('./projects.js');
    const grid = document.getElementById('projectGrid');
    projects.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="links">
          ${p.demo ? `<a class="btn ghost" href="${p.demo}" target="_blank" rel="noopener">Live</a>` : ''}
          ${p.source ? `<a class="btn primary" href="${p.source}" target="_blank" rel="noopener">Source</a>` : ''}
        </div>
      `;
      grid.appendChild(card);
    });
  } catch (e) {
    console.error(e);
  }
})();

// Contact (uses mailto as default)
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const email = data.get('email');
  const message = data.get('message');
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
  window.location.href = `mailto:you@example.com?subject=${subject}&body=${body}`;
  statusEl.textContent = 'Opening your email client...';
});
