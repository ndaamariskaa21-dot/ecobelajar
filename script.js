const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));
const lessons = {
  konsep: {
    title: 'Konsep Lingkungan',
    text: 'Lingkungan adalah segala sesuatu yang berada di sekitar makhluk hidup dan memengaruhi kehidupan. Lingkungan terdiri dari komponen biotik (makhluk hidup) dan abiotik (benda tak hidup), seperti manusia, hewan, tumbuhan, air, tanah, dan udara. Keduanya saling berhubungan dan membentuk kondisi tempat hidup.',
    example: 'Contoh: pohon di halaman membutuhkan tanah, air, udara, dan cahaya matahari untuk tumbuh.'
  },
  ekosistem: {
    title: 'Ekosistem',
    text: 'Ekosistem merupakan hubungan timbal balik antara makhluk hidup dengan lingkungan fisiknya. Di dalam ekosistem terdapat produsen, konsumen, dan pengurai yang saling berperan menjaga aliran energi serta daur materi.',
    example: 'Contoh: di taman, rumput dimakan belalang, belalang dimakan burung, dan sisa organisme diuraikan mikroorganisme.'
  },
  sampah: {
    title: 'Sampah dan Limbah',
    text: 'Sampah adalah sisa kegiatan sehari-hari manusia atau proses alam yang berbentuk padat. Secara sederhana, sampah dapat dikelompokkan menjadi organik dan anorganik. Limbah adalah sisa dari suatu usaha atau kegiatan yang dapat berbentuk padat, cair, maupun gas. Pengelolaan yang tepat membantu mengurangi pencemaran.',
    example: 'Contoh: sisa sayuran dapat diolah menjadi kompos, sedangkan botol plastik dapat dipilah untuk digunakan kembali atau didaur ulang.'
  },
  iklim: {
    title: 'Perubahan Iklim',
    text: 'Perubahan iklim adalah perubahan pola iklim dalam jangka panjang. Peningkatan gas rumah kaca dari berbagai aktivitas manusia menjadi salah satu faktor yang mendorong pemanasan global. Dampaknya dapat dirasakan melalui perubahan pola hujan, suhu, dan meningkatnya risiko cuaca ekstrem.',
    example: 'Contoh tindakan: menghemat listrik, menggunakan transportasi bersama, menanam dan merawat pohon, serta mengurangi pemborosan sumber daya.'
  }
};
const panel = document.getElementById('lessonPanel');
document.querySelectorAll('[data-topic]').forEach(button => button.addEventListener('click', () => {
  const lesson = lessons[button.dataset.topic];
  document.getElementById('lessonTitle').textContent = lesson.title;
  document.getElementById('lessonText').textContent = lesson.text;
  document.getElementById('lessonExample').textContent = lesson.example;
  panel.classList.add('show');
  panel.scrollIntoView({behavior:'smooth', block:'nearest'});
}));
document.getElementById('panelClose').addEventListener('click', () => panel.classList.remove('show'));
document.getElementById('year').textContent = new Date().getFullYear();
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 500));
backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value;
  const message = form.message.value.trim();
  const recipient = 'ndaamariskaa21@gmail.com'; // Ganti dengan alamat email aktif pengelola.
  const body = `Nama: ${name}%0AEmail: ${email}%0A%0A${encodeURIComponent(message)}`;
  document.getElementById('formNote').textContent = 'Aplikasi email sedang dibuka. Periksa kembali alamat tujuan sebelum mengirim.';
  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent('[EcoBelajar] ' + subject)}&body=${body}`;
});
