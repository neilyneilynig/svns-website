/**
 * SVNS - Main JavaScript
 * 
 * Handles all interactive features:
 * - Three.js 3D scene
 * - GSAP animations
 * - UI effects (cursor glow, particles)
 * - Form handling
 * 
 * @requires Three.js r128+
 * @requires GSAP 3.12+
 */

(function() {
    'use strict';

    // =========================================================================
    // THREE.JS 3D SCENE
    // =========================================================================
    function initScene() {
        const config = window.SVNS_CONFIG?.scene || {};
        if (config.enabled === false) return;

        const container = document.getElementById('canvas-container');
        if (!container) return;

        // Scene setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        camera.position.z = 30;

        // Materials
        const materials = [
            new THREE.MeshBasicMaterial({ color: 0xa855f7, wireframe: true, transparent: true, opacity: 0.3 }),
            new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0.3 }),
            new THREE.MeshBasicMaterial({ color: 0xec4899, wireframe: true, transparent: true, opacity: 0.3 }),
        ];

        // Create floating shapes
        const shapes = [];
        const shapeCount = config.shapeCount || 15;
        const geometries = [
            new THREE.IcosahedronGeometry(2, 0),
            new THREE.OctahedronGeometry(2, 0),
            new THREE.TetrahedronGeometry(2, 0),
            new THREE.TorusGeometry(1.5, 0.5, 8, 16),
        ];

        for (let i = 0; i < shapeCount; i++) {
            const geometry = geometries[Math.floor(Math.random() * geometries.length)];
            const material = materials[Math.floor(Math.random() * materials.length)];
            const mesh = new THREE.Mesh(geometry, material);
            
            mesh.position.set(
                (Math.random() - 0.5) * 60,
                (Math.random() - 0.5) * 60,
                (Math.random() - 0.5) * 30
            );
            mesh.rotation.set(
                Math.random() * Math.PI,
                Math.random() * Math.PI,
                Math.random() * Math.PI
            );
            
            mesh.userData = {
                rotationSpeed: {
                    x: (Math.random() - 0.5) * 0.02,
                    y: (Math.random() - 0.5) * 0.02
                },
                floatSpeed: 0.5 + Math.random() * 0.5,
                floatOffset: Math.random() * Math.PI * 2
            };
            
            shapes.push(mesh);
            scene.add(mesh);
        }

        // Particle system
        const particleCount = config.particleCount || 1000;
        const particleGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const particleColors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 100;
            positions[i + 1] = (Math.random() - 0.5) * 100;
            positions[i + 2] = (Math.random() - 0.5) * 50;
            
            const colorChoice = Math.random();
            if (colorChoice < 0.33) {
                // Purple
                particleColors[i] = 0.66;
                particleColors[i + 1] = 0.33;
                particleColors[i + 2] = 0.97;
            } else if (colorChoice < 0.66) {
                // Cyan
                particleColors[i] = 0.02;
                particleColors[i + 1] = 0.71;
                particleColors[i + 2] = 0.83;
            } else {
                // Pink
                particleColors[i] = 0.93;
                particleColors[i + 1] = 0.28;
                particleColors[i + 2] = 0.6;
            }
        }

        particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

        const particleMaterial = new THREE.PointsMaterial({
            size: config.particleSize || 0.1,
            vertexColors: true,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });

        const particles = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(particles);

        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        const sensitivity = config.mouseSensitivity ?? 5;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        // Animation loop
        let time = 0;
        function animate() {
            requestAnimationFrame(animate);
            time += 0.01;

            shapes.forEach((shape) => {
                shape.rotation.x += shape.userData.rotationSpeed.x;
                shape.rotation.y += shape.userData.rotationSpeed.y;
                shape.position.y += Math.sin(time * shape.userData.floatSpeed + shape.userData.floatOffset) * 0.02;
            });

            particles.rotation.y += 0.0005;
            particles.rotation.x += 0.0002;

            if (sensitivity > 0) {
                camera.position.x += (mouseX * sensitivity - camera.position.x) * 0.02;
                camera.position.y += (-mouseY * sensitivity - camera.position.y) * 0.02;
            }
            camera.lookAt(scene.position);

            renderer.render(scene, camera);
        }

        animate();

        // Handle resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    // =========================================================================
    // GSAP ANIMATIONS
    // =========================================================================
    function initAnimations() {
        if (typeof gsap === 'undefined') return;

        gsap.registerPlugin(ScrollTrigger);

        // Reveal animations on scroll
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach((el, i) => {
            gsap.fromTo(el, 
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay: i * 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Hero animations
        gsap.from('.hero-title', {
            opacity: 0,
            scale: 0.5,
            duration: 1.5,
            ease: 'elastic.out(1, 0.5)',
            delay: 0.3
        });

        gsap.from('.hero-subtitle', {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.8
        });

        gsap.from('.hero-cta', {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 1.1
        });

        // Nav animation on scroll
        gsap.to('nav', {
            backgroundColor: 'rgba(10, 10, 15, 0.95)',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
            scrollTrigger: {
                trigger: '#about',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });

        // Smooth scroll for nav links
        if (typeof ScrollToPlugin !== 'undefined' || gsap.plugins.scrollTo) {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        gsap.to(window, {
                            duration: 1,
                            scrollTo: { y: target, offsetY: 80 },
                            ease: 'power3.inOut'
                        });
                    }
                });
            });
        }
    }

    // =========================================================================
    // UI EFFECTS
    // =========================================================================
    function initUIEffects() {
        const config = window.SVNS_CONFIG?.ui || {};

        // Cursor glow
        if (config.cursorGlow !== false) {
            const cursorGlow = document.getElementById('cursor-glow');
            if (cursorGlow) {
                document.addEventListener('mousemove', (e) => {
                    cursorGlow.style.left = e.clientX + 'px';
                    cursorGlow.style.top = e.clientY + 'px';
                });
            }
        }

        // Floating DOM particles
        if (config.floatingParticles !== false) {
            const container = document.getElementById('particles');
            if (container) {
                const count = config.particleCount || 30;
                const colors = ['var(--neon-purple)', 'var(--neon-cyan)', 'var(--neon-pink)'];
                
                for (let i = 0; i < count; i++) {
                    const particle = document.createElement('div');
                    particle.className = 'particle';
                    particle.style.left = Math.random() * 100 + '%';
                    particle.style.animationDuration = 15 + Math.random() * 20 + 's';
                    particle.style.animationDelay = Math.random() * 10 + 's';
                    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                    container.appendChild(particle);
                }
            }
        }
    }

    // =========================================================================
    // FORM HANDLING
    // =========================================================================
    function initForms() {
        const form = document.querySelector('.contact-form');
        if (!form) return;

        const config = window.SVNS_CONFIG?.contact || {};

        form.addEventListener('submit', (e) => {
            // If no action URL configured, handle locally
            if (!config.actionUrl) {
                e.preventDefault();
                
                const btn = form.querySelector('.submit-btn');
                if (btn) {
                    const originalText = btn.textContent;
                    btn.textContent = config.successMessage || 'Sent!';
                    btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
                    
                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.style.background = '';
                        form.reset();
                    }, 3000);
                }
            }
        });
    }

    // =========================================================================
    // INITIALIZATION
    // =========================================================================
    function init() {
        initScene();
        initAnimations();
        initUIEffects();
        initForms();
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
