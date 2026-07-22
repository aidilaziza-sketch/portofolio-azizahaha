// --- PEMILIH BAHASA (ID / EN) ---
const langButtons = document.querySelectorAll('.lang-btn');

function applyLanguage(lang) {
    // Teks biasa (textContent)
    document.querySelectorAll('[data-id][data-en]').forEach(el => {
        el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-id');
    });

    // Placeholder pada form
    document.querySelectorAll('[data-id-placeholder][data-en-placeholder]').forEach(el => {
        el.setAttribute('placeholder', lang === 'en'
            ? el.getAttribute('data-en-placeholder')
            : el.getAttribute('data-id-placeholder'));
    });

    // Tandai tombol yang aktif
    langButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('site-lang', lang);
}

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'));
    });
});

// Ingat pilihan bahasa terakhir (jika ada)
const savedLang = localStorage.getItem('site-lang');
if (savedLang === 'en') {
    applyLanguage('en');
}


// --- NAVBAR MOBILE TOGGLE ---
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Animasi icon hamburger ke cross jika diperlukan
    const icon = mobileMenu.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Tutup menu jika salah satu link di klik (khusus mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenu.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});


// --- SCROLL ACTIVE LINK HIGHLIGHT ---
const sections = document.querySelectorAll('section, header');
const navLi = document.querySelectorAll('.nav-links li a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Memberikan toleransi agar perpindahan active link pas saat scroll
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLi.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });
});


// --- FORM SUBMIT SIMULATION ---
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Mencegah reload halaman asli
    
    // Ambil input (bisa dikembangkan untuk integrasi email)
    alert('Terima kasih! Pesan Anda berhasil dikirim (Ini hanya simulasi).');
    contactForm.reset();
});

// --- PRELOADER (LOADING SCREEN DENGAN ANGKA PERSEN) ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const percentEl = document.getElementById('loaderPercentNum');
    const barFillEl = document.getElementById('loaderBarFill');

    if (!preloader) return;

    let percent = 0;
    const duration = 1400; // total durasi hitungan 0 -> 100 (ms)
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = 100 / steps;

    const counter = setInterval(() => {
        percent = Math.min(100, percent + increment);
        const rounded = Math.round(percent);

        if (percentEl) percentEl.textContent = rounded;
        if (barFillEl) barFillEl.style.width = rounded + '%';

        if (percent >= 100) {
            clearInterval(counter);
            // Jeda sebentar di 100% sebelum layar loading naik ke atas (curtain reveal)
            setTimeout(() => {
                preloader.classList.add('loaded');
                document.body.classList.add('intro-ready');
                // Baru mainkan animasi masuk Beranda (teks + foto) setelah tirai naik,
                // supaya animasinya benar-benar terlihat, bukan terjadi di balik layar loading.
                document.querySelectorAll('.intro-el').forEach(el => {
                    el.classList.add('revealed');
                });
            }, 350);
        }
    }, stepTime);
});


// --- SCROLL REVEAL (EFEK MASUK SETIAP OBJEK SAAT DI-SCROLL) ---
// .intro-el (hero-left & hero-right) dikecualikan karena animasinya
// dikendalikan oleh urutan preloader di atas, bukan oleh scroll.
const revealElements = document.querySelectorAll('.reveal:not(.intro-el)');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target); // Cukup animasi sekali saat pertama muncul
        }
    });
}, {
    threshold: 0.15,       // Muncul saat 15% elemen terlihat
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));


// --- WIDGET MUSIK DI NAVBAR ---
const musicBtn = document.getElementById('musicBtn');
const musicDropdown = document.getElementById('musicDropdown');
const bgAudio = document.getElementById('bgAudio');
const musicPlayBtn = document.getElementById('musicPlayBtn');
const musicVolume = document.getElementById('musicVolume');
const musicDisc = document.getElementById('musicDisc');

// Buka/tutup panel musik saat ikon diklik
if (musicBtn && musicDropdown) {
    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        musicDropdown.classList.toggle('active');
    });

    // Tutup panel jika klik di luar area widget
    document.addEventListener('click', (e) => {
        if (!musicDropdown.contains(e.target) && !musicBtn.contains(e.target)) {
            musicDropdown.classList.remove('active');
        }
    });
}

// Atur volume awal
if (bgAudio && musicVolume) {
    bgAudio.volume = parseFloat(musicVolume.value);
}

// Tombol play/pause (lagu sudah diatur langsung lewat tag <audio> di index.html)
if (musicPlayBtn && bgAudio) {
    musicPlayBtn.addEventListener('click', () => {
        if (bgAudio.paused) {
            bgAudio.play().then(() => {
                musicPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
                musicDisc.classList.add('spinning');
            }).catch(() => {
                alert('Lagu belum ditemukan. Pastikan file mp3 sudah disimpan di folder "music/" dan namanya sesuai dengan yang ditulis di index.html.');
            });
        } else {
            bgAudio.pause();
            musicPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
            musicDisc.classList.remove('spinning');
        }
    });
}

// Slider volume
if (musicVolume && bgAudio) {
    musicVolume.addEventListener('input', () => {
        bgAudio.volume = parseFloat(musicVolume.value);
    });
}

// Reset ikon jika lagu selesai (untuk kondisi tanpa loop)
if (bgAudio) {
    bgAudio.addEventListener('ended', () => {
        if (!bgAudio.loop) {
            musicPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
            musicDisc.classList.remove('spinning');
        }
    });
}


// --- ANIMASI MENGETIK (TYPEWRITER) PADA NAMA DI BERANDA ---
const typedNameEl = document.getElementById('typed-name');

if (typedNameEl) {
    // "Aidil " ditulis normal, "Azizah" ditulis dengan warna highlight
    const typingParts = [
        { text: 'Aidil ', highlight: false },
        { text: 'Azizah', highlight: true }
    ];

    const typeSpeed = 130;      // kecepatan mengetik (ms per huruf)
    const deleteSpeed = 70;     // kecepatan menghapus (ms per huruf)
    const pauseAfterType = 1800; // jeda setelah selesai mengetik (ms)
    const pauseAfterDelete = 500; // jeda sebelum mulai mengetik ulang (ms)

    // Gabungkan semua karakter jadi satu array, tiap karakter tahu apakah ia bagian highlight
    const allChars = [];
    typingParts.forEach(part => {
        part.text.split('').forEach(char => {
            allChars.push({ char, highlight: part.highlight });
        });
    });

    let charIndex = 0;
    let isDeleting = false;

    function renderTypedText() {
        // Bangun ulang HTML berdasarkan karakter yang sudah "diketik"
        let html = '';
        let inHighlight = false;

        for (let i = 0; i < charIndex; i++) {
            const item = allChars[i];
            if (item.highlight && !inHighlight) {
                html += '<span class="typed-highlight">';
                inHighlight = true;
            } else if (!item.highlight && inHighlight) {
                html += '</span>';
                inHighlight = false;
            }
            html += item.char;
        }
        if (inHighlight) html += '</span>';

        typedNameEl.innerHTML = html;
    }

    function typeLoop() {
        if (!isDeleting) {
            // Sedang mengetik maju
            if (charIndex < allChars.length) {
                charIndex++;
                renderTypedText();
                setTimeout(typeLoop, typeSpeed);
            } else {
                // Selesai mengetik, tunggu lalu mulai menghapus
                isDeleting = true;
                setTimeout(typeLoop, pauseAfterType);
            }
        } else {
            // Sedang menghapus mundur
            if (charIndex > 0) {
                charIndex--;
                renderTypedText();
                setTimeout(typeLoop, deleteSpeed);
            } else {
                // Selesai menghapus, tunggu lalu mulai mengetik lagi
                isDeleting = false;
                setTimeout(typeLoop, pauseAfterDelete);
            }
        }
    }

    // Mulai animasi
    typeLoop();
}