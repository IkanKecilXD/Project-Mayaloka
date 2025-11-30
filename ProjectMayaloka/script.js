document.addEventListener('DOMContentLoaded', function() {
    // 1. Fungsionalitas Menu Mobile (WAJIB untuk Responsif)
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const navLinksMobile = mobileNav.querySelectorAll('a');

    // Toggle menu saat tombol diklik
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileNav.classList.toggle('open');
            const icon = mobileMenuBtn.querySelector('i');
            // Ganti ikon burger menjadi close (X)
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // Tutup menu mobile saat link navigasi di klik
    navLinksMobile.forEach(link => {
        link.addEventListener('click', function() {
            if (mobileNav.classList.contains('open')) {
                mobileNav.classList.remove('open');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 2. Fungsionalitas Animasi On Scroll (Opsional, tapi bagus untuk UX)
    // Membuat elemen-elemen yang memiliki class 'card-animate' muncul saat di-scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'scale(1)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card-animate').forEach(card => {
        observer.observe(card);
    });
    
    // Perbaikan: Hanya tambahkan event listener jika ada tombol kirim form
    const form = document.querySelector('.contact-left form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Implementasi form submission Anda di sini (misalnya, ke layanan pihak ketiga atau backend)
            alert('Pesan terkirim (Simulasi). Silakan implementasikan fungsionalitas pengiriman form yang sebenarnya.');
            // Hapus baris di bawah jika Anda ingin benar-benar mengirim form
            // form.reset(); 
        });
    }
});

// Catatan: Saya menghapus semua kode JavaScript tentang modal detail paket karena
// elemen modal (HTML-nya) tidak ada di kode Anda, dan link paket mengarah ke paket.html.