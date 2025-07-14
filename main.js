


Mermaid
mermaid.initialize({
  startOnLoad: false,
});

function initMermaid() {
  document.querySelectorAll('.mermaid').forEach((element) => {
    try {
      // Render langsung ke DOM
      mermaid.run({
        nodes: [element],
      });
    } catch (e) {
      console.error('Gagal render mermaid', e);
    }
  });
}

// Inisialisasi Reveal.js



;

// Jalankan Mermaid saat slide pertama kali dimuat
Reveal.addEventListener('ready', () => {
  initMermaid();


// Ulangi rendering jika slide berubah
Reveal.addEventListener('slidechanged', () => {
  initMermaid();
});
