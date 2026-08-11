// ==========================================================================
// 1. EFÈK TEKS MENGETIK OTOMATIS (TYPING EFFECT)
// ==========================================================================
const txtElement = document.querySelector('#home p');
const words = [
    'Siswa Rekayasa Perangkat Lunak',
    'Calon Web Developer Di Masa Depan',
    'Teknologi & Coding'
];
let txtIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeTarget() {
    const currentWord = words[txtIndex];
    
    if (isDeleting) {
        // Mengurangi karakter satu per satu saat menghapus
        charIndex--;
    } else {
        // Menambah karakter satu per satu saat mengetik
        charIndex++;
    }

    // Menampilkan potongan teks ke dalam tag HTML <p> di Hero Section
    txtElement.innerHTML = currentWord.substring(0, charIndex) + '<span class="cursor">|</span>';

    // Atur kecepatan mengetik (lebih cepat saat menghapus)
    let typeSpeed = isDeleting ? 50 : 100;

    // Jika kata sudah selesai diketik sepenuhnya
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 1500; // Jeda sebentar sebelum mulai menghapus
        isDeleting = true;
    } 
    // Jika kata sudah selesai dihapus sepenuhnya
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        txtIndex++; // Pindah ke kata berikutnya di dalam array
        if (txtIndex === words.length) {
            txtIndex = 0; // Ulangi lagi dari kata pertama jika sudah habis
        }
        typeSpeed = 500; // Jeda sebelum mulai mengetik kata baru
    }

    setTimeout(typeTarget, typeSpeed);
}

// Jalankan fungsi mengetik pertama kali setelah halaman web termuat sempurna
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeTarget, 500);
});


// ==========================================================================
// 2. NAVBAR BLUR & SHADOW ON SCROLL
// ==========================================================================
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    // Jika halaman discroll lebih dari 50px ke bawah
    header.classList.toggle('scrolled', window.scrollY > 50);
});
// ==========================================================================
// 3. DARK / LIGHT MODE TOGGLE
// ==========================================================================
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
        themeToggleBtn.textContent = '☀️';
    } else {
        themeToggleBtn.textContent = '🌙';
    }
});