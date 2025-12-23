// ===== UX CASE STUDY WEBSITE - INTERACTIVE FEATURES =====

document.addEventListener('DOMContentLoaded', () => {
    initCursorFollower();
    initScrollProgress();
    initScrollAnimations();
    initPersonaCards();
    initWireframeHotspots();
    initComparisonSlider();
    initComparisonToggle();
    initHoverNotes();
    initCounterAnimation();
    initSmoothScroll();
});

// ===== CURSOR FOLLOWER =====
function initCursorFollower() {
    const cursor = document.querySelector('.cursor-follower');
    if (!cursor) return;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animate() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';
        requestAnimationFrame(animate);
    }
    animate();
    
    // Scale on hover
    document.querySelectorAll('a, button, .persona-card, .metric-card, .wire-element').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(1.5)');
        el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
    });
}

// ===== SCROLL PROGRESS =====
function initScrollProgress() {
    const progressBar = document.querySelector('.progress-bar');
    if (!progressBar) return;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const revealElements = document.querySelectorAll(
        '.section-header, .problem-statement, .metric-card, .persona-card, ' +
        '.journey-stage, .wireframe-container, .comparison-wrapper, ' +
        '.showcase-item, .feature-card, .result-card, .testimonial-card'
    );
    
    revealElements.forEach(el => el.classList.add('reveal'));
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    revealElements.forEach(el => observer.observe(el));
}

// ===== PERSONA CARDS FLIP =====
function initPersonaCards() {
    document.querySelectorAll('.persona-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });
}

// ===== WIREFRAME HOTSPOTS =====
function initWireframeHotspots() {
    const wireElements = document.querySelectorAll('.wire-element');
    const annotationContent = document.querySelector('.annotation-content');
    const annotationPlaceholder = document.querySelector('.annotation-placeholder');
    
    if (!annotationContent) return;
    
    wireElements.forEach(el => {
        el.addEventListener('click', () => {
            // Remove active from all
            wireElements.forEach(w => w.classList.remove('active'));
            // Add active to clicked
            el.classList.add('active');
            // Update annotation
            const annotation = el.dataset.annotation;
            if (annotation && annotationPlaceholder) {
                annotationContent.innerHTML = `<p>${annotation}</p>`;
            }
        });
    });
}

// ===== COMPARISON SLIDER =====
function initComparisonSlider() {
    const slider = document.querySelector('.comparison-slider');
    const wrapper = document.querySelector('.comparison-wrapper');
    const beforeSide = document.querySelector('.comparison-side.before');
    const afterSide = document.querySelector('.comparison-side.after');
    
    if (!slider || !wrapper) return;
    
    let isDragging = false;
    
    const updateSliderPosition = (x) => {
        const rect = wrapper.getBoundingClientRect();
        let percent = ((x - rect.left) / rect.width) * 100;
        percent = Math.max(10, Math.min(90, percent));
        
        slider.style.left = percent + '%';
        
        if (beforeSide && afterSide) {
            beforeSide.style.flex = `0 0 ${percent}%`;
            afterSide.style.flex = `0 0 ${100 - percent}%`;
        }
    };
    
    slider.addEventListener('mousedown', (e) => {
        isDragging = true;
        e.preventDefault();
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        updateSliderPosition(e.clientX);
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    // Touch support
    slider.addEventListener('touchstart', (e) => {
        isDragging = true;
    });
    
    document.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        updateSliderPosition(e.touches[0].clientX);
    });
    
    document.addEventListener('touchend', () => {
        isDragging = false;
    });
}

// ===== COMPARISON TOGGLE =====
function initComparisonToggle() {
    const toggle = document.getElementById('comparisonToggle');
    const beforeLabel = document.querySelector('[data-side="before"]');
    const afterLabel = document.querySelector('[data-side="after"]');
    const beforeSide = document.querySelector('.comparison-side.before');
    const afterSide = document.querySelector('.comparison-side.after');
    const slider = document.querySelector('.comparison-slider');
    
    if (!toggle) return;
    
    toggle.addEventListener('change', () => {
        const isAfter = toggle.checked;
        
        if (beforeLabel) {
            beforeLabel.style.color = isAfter ? 'var(--text-muted)' : 'var(--text-primary)';
        }
        if (afterLabel) {
            afterLabel.style.color = isAfter ? 'var(--text-primary)' : 'var(--text-muted)';
        }
        
        // Animate to show full before or after
        if (beforeSide && afterSide && slider) {
            if (isAfter) {
                slider.style.left = '10%';
                beforeSide.style.flex = '0 0 10%';
                afterSide.style.flex = '0 0 90%';
            } else {
                slider.style.left = '90%';
                beforeSide.style.flex = '0 0 90%';
                afterSide.style.flex = '0 0 10%';
            }
        }
    });
}

// ===== HOVER NOTES / TOOLTIPS =====
function initHoverNotes() {
    const tooltip = document.getElementById('thoughtTooltip');
    const tooltipContent = tooltip?.querySelector('.tooltip-content');
    
    if (!tooltip || !tooltipContent) return;
    
    // Elements with data-note attribute
    const noteElements = document.querySelectorAll('[data-note]');
    
    noteElements.forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            const note = el.dataset.note;
            if (!note) return;
            
            tooltipContent.textContent = note;
            tooltip.classList.add('visible');
            
            // Position tooltip
            const rect = el.getBoundingClientRect();
            const tooltipRect = tooltip.getBoundingClientRect();
            
            let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
            let top = rect.top - tooltipRect.height - 15;
            
            // Keep in viewport
            if (left < 10) left = 10;
            if (left + tooltipRect.width > window.innerWidth - 10) {
                left = window.innerWidth - tooltipRect.width - 10;
            }
            if (top < 10) {
                top = rect.bottom + 15;
                tooltip.querySelector('.tooltip-arrow').style.cssText = 
                    'top: -8px; bottom: auto; border-top: none; border-bottom: 8px solid var(--accent-1);';
            } else {
                tooltip.querySelector('.tooltip-arrow').style.cssText = '';
            }
            
            tooltip.style.left = left + 'px';
            tooltip.style.top = top + 'px';
        });
        
        el.addEventListener('mouseleave', () => {
            tooltip.classList.remove('visible');
        });
    });
}

// ===== COUNTER ANIMATION =====
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count], .counter[data-target]');
    
    const animateCounter = (el) => {
        const target = parseInt(el.dataset.count || el.dataset.target);
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (target - start) * easeOut);
            
            el.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        requestAnimationFrame(updateCounter);
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== PARALLAX EFFECT FOR HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.querySelector('.hero-content');
    const orbs = document.querySelectorAll('.gradient-orb');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight);
    }
    
    orbs.forEach((orb, i) => {
        const speed = 0.1 + (i * 0.05);
        orb.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== NAVBAR ACTIVE STATE =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    // Escape to close flipped cards
    if (e.key === 'Escape') {
        document.querySelectorAll('.persona-card.flipped').forEach(card => {
            card.classList.remove('flipped');
        });
    }
    
    // Arrow keys for navigation
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const sections = Array.from(document.querySelectorAll('.section'));
        const currentSection = sections.find(s => {
            const rect = s.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom > 100;
        });
        
        if (currentSection) {
            const currentIndex = sections.indexOf(currentSection);
            const nextIndex = e.key === 'ArrowDown' 
                ? Math.min(currentIndex + 1, sections.length - 1)
                : Math.max(currentIndex - 1, 0);
            
            sections[nextIndex].scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger hero animations
    const heroElements = document.querySelectorAll('.hero-badge, .title-line, .hero-subtitle, .hero-stats, .hero-cta');
    heroElements.forEach((el, i) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, i * 150);
    });
});

// ===== SVG GRADIENT FOR PROGRESS CIRCLE =====
// Add SVG gradient definition for result circles
const svgNS = 'http://www.w3.org/2000/svg';
const statCircles = document.querySelectorAll('.stat-circle svg');

statCircles.forEach(svg => {
    const defs = document.createElementNS(svgNS, 'defs');
    const gradient = document.createElementNS(svgNS, 'linearGradient');
    gradient.setAttribute('id', 'progressGradient');
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '100%');
    gradient.setAttribute('y2', '100%');
    
    const stop1 = document.createElementNS(svgNS, 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('style', 'stop-color:#667eea');
    
    const stop2 = document.createElementNS(svgNS, 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('style', 'stop-color:#764ba2');
    
    gradient.appendChild(stop1);
    gradient.appendChild(stop2);
    defs.appendChild(gradient);
    svg.insertBefore(defs, svg.firstChild);
});

console.log('🎨 UX Case Study Website loaded successfully!');
