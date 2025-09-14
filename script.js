// === Hamburger Menu ===
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

// === Highlight Hari Ini di Jadwal ===
const hariMap = {
  0: 'Minggu',
  1: 'Senin',
  2: 'Selasa',
  3: 'Rabu',
  4: 'Kamis',
  5: 'Jumat',
  6: 'Sabtu'
};

const today = new Date().getDay();
const todayName = hariMap[today];

document.querySelectorAll('.day-box').forEach(box => {
  const heading = box.querySelector('h2');
  if (heading && heading.textContent.trim() === todayName) {
    box.style.boxShadow = '0 0 20px #e14eca';
    box.style.transform = 'scale(1.05)';
  }
});