  document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // 0. INISIASI LENIS SMOOTH SCROLL
  // ==========================================
  const lenis = new Lenis({
    duration: 1.2, // Tingkat kelembutan scroll (semakin tinggi, semakin melayang)
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Kurva kecepatan
    smooth: true,
  });

  // Sinkronisasi Lenis dengan GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // --- KODE GSAP KAMU YANG LAIN TETAP DI BAWAH SINI ---
  // gsap.registerPlugin(ScrollTrigger);
  // const tl = gsap.timeline(); ... dst ...
  
  // 1. DAFTARKAN SCROLLTRIGGER DULU (Wajib di awal)
  gsap.registerPlugin(ScrollTrigger);

// ==========================================
  // 2. TIMELINE UNTUK PRELOADER COUNTER & HERO
  // ==========================================
  const tl = gsap.timeline();
  let counter = { val: 0 };

  // A. Logo CreatixUp muncul mulus dari transparan
  tl.from(".preloader-text-center", {
    opacity: 0,
    scale: 0.9,
    duration: 1,
    ease: "power2.out"
  })
  // B. Angka berhitung bersamaan dengan munculnya logo
  .to(counter, {
    val: 100,
    duration: 2.5,
    roundProps: "val",
    ease: "power3.inOut",
    onUpdate: function() {
      document.querySelector(".counter-text").innerText = counter.val.toString().padStart(3, '0');
    }
  }, "<") // Simbol "<" artinya animasi ini jalan berbarengan dengan animasi logo di atasnya
  // C. Tirai hitam terangkat setelah angka 100
  .to(".preloader", {
    yPercent: -100,
    duration: 1.2,
    ease: "power4.inOut",
    delay: 0.2 // Ditahan sebentar di angka 100 biar dramatis
  })
  // D. Hero jalan
  .to(".hero-title", {
    y: 0,
    opacity: 1,
    duration: 1.2,
    ease: "power4.out"
  }, "-=0.6") 
  .to(".hero-subtitle", {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out"
  }, "-=0.8");
  // 3. ANIMASI SCROLL UNTUK KOTAK SERVICES
  gsap.from(".service-card", {
    scrollTrigger: {
      trigger: ".services",
      start: "top 80%", // Animasi mulai saat area services menyentuh 80% layar
      toggleActions: "play none none none" // Biar animasinya jalan sekali aja
    },
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.2, // Muncul bergiliran
    ease: "power3.out"
  });

});

// 4. ANIMASI INFINITE MARQUEE (TEKS BERJALAN)
  gsap.to(".marquee-track", {
    xPercent: -50,    // Geser ke kiri sejauh 50% dari total panjang wadah
    duration: 15,     // Kecepatan jalan (semakin besar angka, semakin pelan)
    ease: "none",     // Kecepatan stabil/linear
    repeat: -1        // Ulangi terus-menerus tanpa henti
  });

  // 5. ANIMASI "WAH" - PARALLAX & REVEAL (SCRUBBING)
  const tlReveal = gsap.timeline({
    scrollTrigger: {
      trigger: ".featured-work",
      start: "top 70%",   // Mulai saat area ini masuk 70% di layar
      end: "top 10%",     // Berakhir saat area ini mau menyentuh atas layar
      scrub: 1,           // INI DIA! Scrub: 1 artinya animasi mengikuti scroll dengan efek "delay" membal selama 1 detik.
    }
  });

  // Animasi yang dijalankan bersamaan saat di-scroll
  tlReveal.to(".reveal-container", {
    clipPath: "inset(0% 0% 0% 0%)", // Kotakan membuka penuh selebar layar
    borderRadius: "0px",            // Sudut melengkung jadi kotak tajam
    ease: "none"
  }, 0)
  .to(".reveal-image", {
    scale: 1,                       // Gambar nge-zoom out ke ukuran normal (Efek Parallax)
    ease: "none"
  }, 0)
  .to(".reveal-text", {
    opacity: 1,                     // Teks "THE MASTERPIECE" muncul perlahan
    scale: 1.1,
    ease: "none"
  }, 0.2);

  // 6. ANIMASI TRANSISI WARNA (DARK TO LIGHT)
  ScrollTrigger.create({
    trigger: ".contact-section",
    start: "top 50%", // Mulai saat bagian Contact menyentuh tengah layar
    end: "bottom top",
    
    // Saat masuk ke area ini (Scroll ke bawah)
    onEnter: () => {
      gsap.to("body", { backgroundColor: "#e5e5e5", duration: 0.8 }); // Layar jadi terang
      gsap.to(".contact-title", { color: "#0a0a0a", duration: 0.8 }); // Teks jadi hitam
      gsap.to("nav .logo, nav .btn-contact", { color: "#0a0a0a", duration: 0.8 }); // Navbar ikut hitam
    },
    
    // Saat kembali naik ke atas (Scroll balik)
    onLeaveBack: () => {
      gsap.to("body", { backgroundColor: "#0a0a0a", duration: 0.8 }); // Layar balik hitam pekat
      gsap.to(".contact-title", { color: "#ffffff", duration: 0.8 }); // Teks balik putih
      gsap.to("nav .logo, nav .btn-contact", { color: "#ffffff", duration: 0.8 }); // Navbar ikut putih
    }
  });

// ==========================================
  // 7. EFEK MAGNETIC BUTTON (Hanya untuk Laptop/PC)
  // ==========================================
  if (window.innerWidth > 768) {
    const magnets = document.querySelectorAll('.magnetic-btn');

    magnets.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const position = btn.getBoundingClientRect();
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;

        gsap.to(btn, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.5,
          ease: "power3.out"
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 1,
          ease: "elastic.out(1, 0.3)"
        });
      });
    });
  }
  // ==========================================
  // 8. ANIMASI PORTFOLIO GRID (TERJEMAHAN GSAP)
  // ==========================================
  
  // A. Animasikan Gambar Utama Tengah (Mengecil)
  gsap.to(".scaler img", {
    scrollTrigger: {
      trigger: ".portfolio-wrap",
      start: "top top",
      end: "bottom bottom",
      scrub: true, // Animasi mengikuti pergerakan scroll
    },
    width: "100%", // Kembali ke ukuran natural kotak grid
    height: "100%",
    borderRadius: "1rem",
    ease: "power2.inOut"
  });

  // B. Animasikan Kemunculan Layer Sekitar (Muncul Bergantian)
  const layers = document.querySelectorAll('.grid > .layer');
  
  layers.forEach((layer, index) => {
    gsap.to(layer, {
      scrollTrigger: {
        trigger: ".portfolio-wrap",
        start: () => `top+=${index * 15}% top`, // Delay kemunculan tiap layer berbeda
        end: "bottom bottom",
        scrub: true,
      },
      opacity: 1, // Berubah dari opacity 0 menjadi 1
      scale: 1,   // Membesar ke ukuran normal
      ease: "power3.out"
    });
  });

  // ==========================================
  // X. ANIMASI TEXT REVEAL (ABOUT SECTION)
  // ==========================================
  const tlAbout = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-section",
      start: "top 70%", // Animasi mulai saat ujung atas area putih mencapai 70% tinggi layar
      toggleActions: "play none none reverse" // Animasi mundur kalau di-scroll ke atas lagi
    }
  });

  // 1. Tarik Teks Raksasa dari bawah tirai (Masking)
  tlAbout.from(".line-text", {
    yPercent: 110,    // Posisi awal teks disembunyikan di bawah
    duration: 1.2,
    stagger: 0.15,    // Muncul berurutan dengan jeda 0.15 detik per baris
    ease: "power4.out"
  })
  // 2. Munculkan teks kecil dan tombol dari sebelah kanan
  .from(".about-small-text", {
    opacity: 0,
    x: 50,
    duration: 1,
    ease: "power3.out"
  }, "-=0.8"); // Mencuri start 0.8 detik biar animasinya nyambung mulus

  // ==========================================
  // X2. UBAH WARNA NAVBAR SAAT MASUK AREA PUTIH
  // ==========================================
  // Biar logo dan menu nggak ngilang karena backgroundnya terang
  ScrollTrigger.create({
    trigger: ".about-section",
    start: "top 10%", 
    end: "bottom 10%",
    onEnter: () => gsap.to("nav .logo, nav .btn-contact", { color: "#0a0a0a", duration: 0.3 }),
    onLeave: () => gsap.to("nav .logo, nav .btn-contact", { color: "#ffffff", duration: 0.3 }),
    onEnterBack: () => gsap.to("nav .logo, nav .btn-contact", { color: "#0a0a0a", duration: 0.3 }),
    onLeaveBack: () => gsap.to("nav .logo, nav .btn-contact", { color: "#ffffff", duration: 0.3 })
  });

  