 window.addEventListener('load', () => {
        setTimeout(() => {
            const loader = document.getElementById('loader');
            if(loader) {
                loader.style.opacity = '0';
                setTimeout(() => loader.style.display = 'none', 500);
            }
        }, 800);
    });

    // Schedule Data
    const scheduleData = [
        { day: 'Monday', time: '09:00 AM', type: 'Yoga', instructor: 'Ayesha' },
        { day: 'Monday', time: '06:00 PM', type: 'Cardio', instructor: 'Bilal' },
        { day: 'Tuesday', time: '10:00 AM', type: 'Strength', instructor: 'Hamza' },
        { day: 'Wednesday', time: '09:00 AM', type: 'Yoga', instructor: 'Fatima' },
        { day: 'Wednesday', time: '07:00 PM', type: 'Cardio', instructor: 'Usman' },
        { day: 'Thursday', time: '05:30 PM', type: 'Strength', instructor: 'Zain' },
        { day: 'Friday', time: '08:00 AM', type: 'Cardio', instructor: 'Sana' },
        { day: 'Saturday', time: '10:00 AM', type: 'Yoga', instructor: 'Ayesha' },
    ];
    
    function renderSchedule(filter = 'all') {
        const tbody = document.getElementById('scheduleBody');
        if(!tbody) return;
        tbody.innerHTML = '';
        scheduleData.forEach(item => {
            if(filter !== 'all' && item.type !== filter) return;
            const row = tbody.insertRow();
            row.insertCell(0).innerText = item.day;
            row.insertCell(1).innerText = item.time;
            const typeCell = row.insertCell(2);
            typeCell.innerText = item.type;
            if(item.type === 'Cardio' || item.type === 'Strength') typeCell.classList.add('class-highlight');
            row.insertCell(3).innerText = item.instructor;
        });
    }
    
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function(){
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderSchedule(this.dataset.filter);
        });
    });
    renderSchedule('all');

    // Trainer Data - Pakistani/South Asian Models
    const trainers = [
        { name: 'Bilal Ahmed', spec: 'Strength & Conditioning', exp: '10 years', img: 'assets/images/trainer-bilal.jpg', social: ['fab fa-instagram','fab fa-twitter'] },
        { name: 'Fatima Khan', spec: 'Yoga & Mobility', exp: '7 years', img: 'assets/images/trainer-fatima.jpg', social: ['fab fa-instagram','fab fa-linkedin'] },
        { name: 'Usman Chaudhry', spec: 'HIIT & Cardio', exp: '12 years', img: 'assets/images/trainer-usman.jpg', social: ['fab fa-twitter','fab fa-facebook'] },
        { name: 'Zara Tariq', spec: 'Nutrition & Wellness', exp: '8 years', img: 'assets/images/trainer-zara.jpg', social: ['fab fa-instagram','fab fa-youtube'] }
    ];
    
    const trainersGrid = document.getElementById('trainersGrid');
    if(trainersGrid) {
        trainers.forEach(t => {
            const card = document.createElement('div');
            card.className = 'trainer-card';
            card.innerHTML = `<img src="${t.img}" alt="${t.name}"><h3>${t.name}</h3><p>${t.spec}</p><p>🏆 ${t.exp} experience</p><div class="social-icons">${t.social.map(ic => `<a href="#"><i class="${ic}"></i></a>`).join('')}</div>`;
            trainersGrid.appendChild(card);
        });
    }

    // Testimonials Slider
    const testimonials = [
        { text: "RohaniFit completely transformed my physique. The trainers are world-class and the environment is unmatched in Lahore!", name: "– Hamza A." },
        { text: "Best decision I made in 2024. From zero to hero, the community here pushes you beyond your limits.", name: "– Sara M." },
        { text: "Premium equipment, motivating atmosphere, and the Pakistani spirit! Highly recommended for serious athletes.", name: "– Ali R." }
    ];
    
    let slideIndex = 0;
    const testimonialContainer = document.getElementById('testimonialContainer');
    
    function buildSlider(){
        if(!testimonialContainer) return;
        testimonialContainer.innerHTML = '';
        testimonials.forEach((t) => {
            const div = document.createElement('div');
            div.className = 'testimonial';
            div.innerHTML = `<i class="fas fa-quote-right"></i><p style="font-size:1.2rem; margin:20px 0;">“${t.text}”</p><h4>${t.name}</h4>`;
            testimonialContainer.appendChild(div);
        });
        updateSlider();
    }
    
    function updateSlider(){ 
        if(testimonialContainer) testimonialContainer.style.transform = `translateX(-${slideIndex * 100}%)`; 
    }
    
    const nextSlide = document.getElementById('nextSlide');
    const prevSlide = document.getElementById('prevSlide');
    if(nextSlide) nextSlide.addEventListener('click',()=>{ slideIndex = (slideIndex+1)%testimonials.length; updateSlider(); });
    if(prevSlide) prevSlide.addEventListener('click',()=>{ slideIndex = (slideIndex-1+testimonials.length)%testimonials.length; updateSlider(); });
    buildSlider();

    // Form Validation
    const regForm = document.getElementById('regForm');
    if(regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            
            document.getElementById('nameError').innerText = '';
            document.getElementById('emailError').innerText = '';
            document.getElementById('phoneError').innerText = '';
            
            if(name.length < 2) { document.getElementById('nameError').innerText = 'Name must be at least 2 characters'; valid=false; }
            if(!/^[^\s@]+@([^\s@]+\.)+[^\s@]+$/.test(email)) { document.getElementById('emailError').innerText = 'Valid email required'; valid=false; }
            if(!/^[\d\s+()-]{10,}$/.test(phone.replace(/\s/g,''))) { document.getElementById('phoneError').innerText = 'Valid Pakistani phone number required'; valid=false; }
            
            const feedback = document.getElementById('formFeedback');
            if(valid){
                const plan = document.getElementById('planSelect').value;
                feedback.innerHTML = `<span style="color: #25D366;">✅ Welcome to RohaniFit! Your ${plan} membership request submitted. Our team will contact you soon.</span>`;
                regForm.reset();
            } else { 
                feedback.innerHTML = '<span style="color:#e31b23;">⚠️ Please fix errors above</span>';
            }
        });
    }

    // Buy Now plan alerts
    document.querySelectorAll('.buy-plan').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plan = btn.getAttribute('data-plan');
            alert(`🔥 You selected the ${plan} plan! Proceed to checkout at RohaniFit.`);
        });
    });

    // Sticky Nav, Back to top, Scroll animations
    const backBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if(!backBtn) return;
        if(window.scrollY > 500) backBtn.classList.add('show');
        else backBtn.classList.remove('show');
    });
    if(backBtn) backBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

    // Smooth scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const hash = this.getAttribute('href');
            if(hash && hash !== '#' && hash.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(hash);
                if(target) target.scrollIntoView({ behavior: 'smooth' });
                const navLinks = document.getElementById('navLinks');
                if(navLinks) navLinks.classList.remove('active');
            }
        });
    });

    // Nav link highlight on scroll
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if(window.scrollY >= sectionTop) current = section.getAttribute('id');
        });
        navItems.forEach(link => {
            link.classList.remove('active-link');
            if(link.getAttribute('href') === `#${current}`) link.classList.add('active-link');
        });
    });
    
    // Plan calculator
    const calcBtn = document.getElementById('calcBtn');
    if(calcBtn) {
        const durationInput = document.getElementById('duration');
        const planSelect = document.getElementById('selectedPlan');
        const ptAddon = document.getElementById('ptAddon');
        const calcResult = document.getElementById('calcResult');

        function updateCalculator() {
            const months = Number(durationInput.value) || 1;
            const planPrice = Number(planSelect.value) || 3999;
            const addon = ptAddon.checked ? 2499 : 0;
            const total = (planPrice + addon) * months;
            calcResult.innerText = `Total: ₨ ${total.toLocaleString()} (${months} month${months>1?'s':''})`;
        }

        calcBtn.addEventListener('click', updateCalculator);
        [durationInput, planSelect, ptAddon].forEach(el => el.addEventListener('input', updateCalculator));
        updateCalculator();
    }

    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            const container = q.parentElement;
            if(!container) return;
            container.classList.toggle('open');
        });
    });

    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;

    function applyTheme(theme) {
        document.body.classList.toggle('dark-mode', theme === 'dark');
        themeToggle.innerText = theme === 'dark' ? '☀️' : '🌙';
        localStorage.setItem('rohaniTheme', theme);
    }

    if(themeToggle) {
        const savedTheme = localStorage.getItem('rohaniTheme') || 'dark';
        applyTheme(savedTheme);
        themeToggle.addEventListener('click', () => {
            const newTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    }

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Scroll Fade-Up Observer
    const faders = document.querySelectorAll('.fade-up');
    const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -40px 0px" };
    const appearOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('appear'); });
    }, appearOptions);
    faders.forEach(f => appearOnScroll.observe(f));
    
    // Ensure video plays and handles errors
    const heroVideo = document.querySelector('.hero-video');
    if(heroVideo) {
        // Hero poster fallback if local image deleted or missing
        const defaultPoster = 'https://images.pexels.com/photos/4162499/pexels-photo-4162499.jpeg?auto=compress&cs=tinysrgb&w=1600';
        const poster = heroVideo.getAttribute('poster');
        if(poster) {
            const testPoster = new Image();
            testPoster.onload = () => {}; // poster exists
            testPoster.onerror = () => {
                console.warn('Hero poster image missing, using remote fallback.');
                heroVideo.setAttribute('poster', defaultPoster);
            };
            testPoster.src = poster;
        }

        const sources = heroVideo.querySelectorAll('source');
        let sourceErrorCount = 0;

        function setVideoFallback() {
            heroVideo.style.display = 'none';
            const overlay = document.querySelector('.hero-overlay');
            if(overlay) {
                overlay.style.background = 'url("https://images.pexels.com/photos/4162499/pexels-photo-4162499.jpeg?auto=compress&cs=tinysrgb&w=1600") center/cover no-repeat';
                overlay.style.backgroundBlendMode = 'normal';
            }
            document.body.classList.add('video-fallback');
        }

        sources.forEach(source => {
            source.addEventListener('error', () => {
                sourceErrorCount += 1;
                if(sourceErrorCount === sources.length) {
                    console.warn('All hero-video sources failed to load. Switching to image fallback.');
                    setVideoFallback();
                }
            });
        });

        heroVideo.addEventListener('error', (e) => {
            console.warn('Hero video failed to load / play:', e);
            setVideoFallback();
        });

        heroVideo.addEventListener('stalled', () => {
            console.info('Hero video loading stalled; retaining fallback UI for smooth experience.');
        });

        if(navigator.onLine) {
            heroVideo.load();
            heroVideo.play().catch(e => console.log('Auto-play prevented:', e));
        } else {
            console.warn('Offline: hero-video will not start, using fallback background.');
            setVideoFallback();
        }
    }

    // Trainer image fallback if deleted or not loaded
    const trainerImgFallback = 'https://images.pexels.com/photos/414029/pexels-photo-414029.jpeg?auto=compress&cs=tinysrgb&w=600';
    document.querySelectorAll('.trainer-card img').forEach(img => {
        img.onerror = () => {
            img.src = trainerImgFallback;
        };
    });

    // CDN icon fallback for Font Awesome
    const fontAwesomeLink = document.querySelector('link[href*="font-awesome"]');
    if(fontAwesomeLink) {
        fontAwesomeLink.addEventListener('error', () => {
            console.warn('Font Awesome CDN failed to load. Applying fallback UI.');
            const fallbackStyle = document.createElement('style');
            fallbackStyle.id = 'font-awesome-fallback';
            fallbackStyle.innerHTML = `
                .fab,.fas,.fa { display:none !important; }
                .social-icons a::before { content:'★'; color:#e31b23; margin-right:4px; }
                .slider-nav span, .back-to-top i {
                    font-size: 1.2rem;
                }
            `;
            document.head.appendChild(fallbackStyle);
        });
        // If already loaded, do nothing.
    }

    window.addEventListener('error', (event) => {
        const message = event.message || '';
        if(/Failed to load resource|ERR_ABORTED|NetworkError|Not allowed to load local resource/.test(message)) {
            event.preventDefault();
            return true;
        }
        return false;
    });
