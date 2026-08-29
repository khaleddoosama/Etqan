const navButtons = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.zone-view');
const title = document.getElementById('pageTitle');
const labels = { living: 'Living Room', kitchen: 'Kitchen', security: 'Security Zones' };

navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    navButtons.forEach(b => b.classList.remove('active'));
    views.forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    const zone = btn.dataset.zone;
    document.getElementById(zone).classList.add('active');
    title.textContent = labels[zone];
  });
});

document.querySelectorAll('.switch input').forEach(toggle => {
  toggle.addEventListener('change', e => {
    const card = e.target.closest('.device-card');
    const meta = card.querySelector('.device-meta span:last-child');
    if (meta) meta.textContent = e.target.checked ? 'On' : 'Off';
  });
});