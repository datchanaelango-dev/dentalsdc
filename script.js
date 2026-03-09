/**
 * Lumina Dental - Main Script (Bootstrap & AOS Version)
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Initialize AOS (Animate on Scroll) ---
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50,
    });

    // --- 2. Sticky Navbar ---
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Trigger scroll event on load to check initial position
    window.dispatchEvent(new Event('scroll'));

    // --- 3. Hero Slider & Parallax ---
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;

    const goToSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
        currentSlide = index;
    };

    const nextSlide = () => {
        const next = (currentSlide + 1) % totalSlides;
        goToSlide(next);
    };

    const prevSlide = () => {
        const prev = (currentSlide - 1 + totalSlides) % totalSlides;
        goToSlide(prev);
    };

    const startSlider = () => {
        slideInterval = setInterval(nextSlide, 6000); // 6 seconds per slide for slower parallax feel
    };

    const stopSlider = () => {
        clearInterval(slideInterval);
    };

    // Event Listeners for Slider
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopSlider();
            startSlider();
        });

        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopSlider();
            startSlider();
        });
    }

    // Initialize Slider
    startSlider();


    // --- 4. Form Submission Preview ---
    const form = document.getElementById('appointment-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            // Simulate sending with Bootstrap spinner
            btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending Request...';
            btn.classList.add('disabled');

            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Request Sent Successfully';
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-success');
                form.reset();

                // Revert after 3 seconds
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.remove('btn-success', 'disabled');
                    btn.classList.add('btn-primary');
                }, 3000);
            }, 1500);
        });
    }

    // --- 5. Virtual Tour Video Play Button (Visual Effect) ---
    const playBtn = document.querySelector('.play-pulse');
    const videoPreview = document.querySelector('.video-preview');

    if (playBtn && videoPreview) {
        videoPreview.addEventListener('click', () => {
            // In a real scenario, this would trigger a modal or play the video.
            // For now, give a visual feedback.
            playBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>';
            setTimeout(() => {
                playBtn.innerHTML = '<i class="fa-solid fa-play fs-1 ms-1"></i>';
                alert("This would open the virtual tour video player!");
            }, 800);
        });
    }

});
