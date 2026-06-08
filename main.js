document.addEventListener('DOMContentLoaded', () => {
    // Select all elements that should animate on scroll
    const hiddenElements = document.querySelectorAll('.service-card, .feature-card, .trust-card, .section-title, .section-subtitle');

    // Create an Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    hiddenElements.forEach((el) => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    /* --- PREMIUM INTERACTIONS --- */

    // 1. Custom Cursor
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // 2. Mouse Reactive Background Glow
    const mouseGlow = document.querySelector('[data-mouse-glow]');
    
    window.addEventListener('mousemove', (e) => {
        if(mouseGlow) {
            const posX = e.clientX;
            const posY = e.clientY;
            mouseGlow.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 3000, fill: "forwards" }); // Slower tracking for smooth aurora effect
        }
    });

    // 3. Magnetic Buttons
    const magnets = document.querySelectorAll('.cta-btn, .outline-btn');
    
    magnets.forEach((magnet) => {
        magnet.addEventListener('mousemove', (e) => {
            const position = magnet.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;

            magnet.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        magnet.addEventListener('mouseout', (e) => {
            magnet.style.transform = `translate(0px, 0px)`;
        });
    });

    // 4. Vanilla 3D Tilt Effect
    const tiltElements = document.querySelectorAll('.tilt-effect');
    
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const multiplier = 20; // Max rotation
            const xRotation = multiplier * ((y - rect.height / 2) / rect.height);
            const yRotation = -multiplier * ((x - rect.width / 2) / rect.width);
            
            el.style.transform = `perspective(1000px) scale(1.02) rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
        });

        el.addEventListener('mouseout', () => {
            el.style.transform = `perspective(1000px) scale(1) rotateX(0) rotateY(0)`;
        });
    });

    // 5. Sequential Stages Highlight
    const stagesGrid = document.querySelector('.stages-grid');
    if (stagesGrid) {
        const stages = stagesGrid.querySelectorAll('.stage-step');
        
        const stagesObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    stagesGrid.classList.add('auto-highlighting');
                    
                    let delay = 500; // wait 0.5s after scroll
                    stages.forEach((stage, index) => {
                        setTimeout(() => {
                            // Remove highlight from all
                            stages.forEach(s => s.classList.remove('auto-highlight'));
                            // Add highlight to current
                            stage.classList.add('auto-highlight');
                            
                            // Clean up after the last stage completes
                            if (index === stages.length - 1) {
                                setTimeout(() => {
                                    stage.classList.remove('auto-highlight');
                                    stagesGrid.classList.remove('auto-highlighting');
                                }, 1000);
                            }
                        }, delay);
                        delay += 800; // 0.8s per card
                    });
                    
                    stagesObserver.unobserve(stagesGrid); // Only run once
                }
            });
        }, { threshold: 0.5 });
        
        stagesObserver.observe(stagesGrid);
    }

    // 6. Sequential Features Highlight
    const featuresGrid = document.querySelector('.features-grid');
    if (featuresGrid) {
        const features = featuresGrid.querySelectorAll('.feature-card');
        
        const featuresObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    featuresGrid.classList.add('auto-highlighting');
                    
                    let delay = 300; 
                    features.forEach((feature, index) => {
                        setTimeout(() => {
                            features.forEach(f => f.classList.remove('auto-highlight'));
                            feature.classList.add('auto-highlight');
                            
                            if (index === features.length - 1) {
                                setTimeout(() => {
                                    feature.classList.remove('auto-highlight');
                                    featuresGrid.classList.remove('auto-highlighting');
                                }, 1000);
                            }
                        }, delay);
                        delay += 800; 
                    });
                    
                    featuresObserver.unobserve(featuresGrid);
                }
            });
        }, { threshold: 0.4 });
        
        featuresObserver.observe(featuresGrid);
    }
});
