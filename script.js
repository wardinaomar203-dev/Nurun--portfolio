// script.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const resultArea = document.getElementById('result');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // ambil nilai
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();

    // validasi ringkas
    if (!name) return alert('Sila masukkan nama penuh anda.');
    if (!email) return alert('Sila masukkan emel yang sah.');
    // emel format ringkas
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return alert('Format emel tidak sah. Contoh: contoh@mail.com');
    if (!message) return alert('Sila taipkan mesej.');

    // bina output terstruktur (seperti contoh tugasan)
    const time = new Date().toLocaleString();
    const output = `
      <h2>Data Dihantar</h2>
      <table>
        <tr><th>Nama</th><td>${escapeHtml(name)}</td></tr>
        <tr><th>Emel</th><td>${escapeHtml(email)}</td></tr>
        <tr><th>Telefon</th><td>${escapeHtml(phone || '-')}</td></tr>
        <tr><th>Mesej</th><td>${escapeHtml(message)}</td></tr>
        <tr><th>Tarikh & Masa</th><td>${time}</td></tr>
      </table>
    `;
    resultArea.innerHTML = output;

    // tunjukkan popup alert berjaya
    alert('Terima kasih! Mesej anda telah dipaparkan di bawah borang.');

    // optionally reset form
    form.reset();
  });

  // fungsi kecil untuk mengelak XSS dalam paparan
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
});

