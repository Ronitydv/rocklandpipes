/* ==========================================================================
   Navigation & Mobile Menu
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const mainNav = document.getElementById('main-nav');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
        
        // Active link highlighting based on section scroll
        highlightNavLink();
    });
    
    // Mobile Drawer Toggle
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
        // Prevent body scroll when menu is open
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking links
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active Section Link Highlight
    const sections = document.querySelectorAll('section');
    const navLinksList = document.querySelectorAll('.nav-links a');
    
    function highlightNavLink() {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Initial highlight run
    highlightNavLink();

    /* ==========================================================================
       WhatsApp Contact Form Submission
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const appType = document.getElementById('form-app').value;
            const message = document.getElementById('form-msg').value.trim();
            
            // Format WhatsApp Message
            const wpText = `Hello Suraj Pipe Udyog,\n\nI want to place an order/inquiry for *Rockland Pipes*:\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Application:* ${appType}\n*Message/Quantity:* ${message}`;
            
            // Encode message for URL
            const encodedText = encodeURIComponent(wpText);
            const whatsappUrl = `https://wa.me/919928713712?text=${encodedText}`;
            
            // Open in new tab
            window.open(whatsappUrl, '_blank');
        });
    }
    /* ==========================================================================
       GSAP Scroll Animations
       ========================================================================== */
    try {
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            // Register ScrollTrigger plugin
            gsap.registerPlugin(ScrollTrigger);
            
            // Add class to body to apply opacity: 0 animation start styles via CSS
            document.body.classList.add('gsap-active');
            
            // Hero Section Entrances (using gsap.to since elements are pre-hidden by .gsap-active class)
            const tlHero = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });
            tlHero.to('.badge', { opacity: 1, y: 0, delay: 0.2 })
                  .to('.hero-title span', { opacity: 1, y: 0, stagger: 0.15 }, '-=0.8')
                  .to('.hero-hindi-slogan', { opacity: 1, x: 0 }, '-=0.8')
                  .to('.hero-desc', { opacity: 1, y: 0 }, '-=0.8')
                  .to('.hero-ctas .btn-primary, .hero-ctas .btn-secondary', { opacity: 1, y: 0, stagger: 0.1 }, '-=0.8')
                  .to('.hero-stats', { opacity: 1 }, '-=0.6')
                  .to('.hero-visual', { opacity: 1, scale: 1, duration: 1.5 }, '-=1.2');

            // Scroll Triggers for individual cards and grids
            
            // About Section
            gsap.to('.about-visual', {
                scrollTrigger: {
                    trigger: '.about-section',
                    start: 'top 75%',
                },
                opacity: 1,
                x: 0,
                y: 0,
                duration: 1.2,
                ease: 'power3.out'
            });
            
            gsap.to('.about-content', {
                scrollTrigger: {
                    trigger: '.about-section',
                    start: 'top 75%',
                },
                opacity: 1,
                x: 0,
                y: 0,
                duration: 1.2,
                ease: 'power3.out'
            });

            // Feature Cards - Staggered entrance
            gsap.to('.features-grid .feature-card', {
                scrollTrigger: {
                    trigger: '.features-section',
                    start: 'top 70%',
                },
                opacity: 1,
                y: 0,
                stagger: 0.15,
                duration: 0.8,
                ease: 'back.out(1.4)'
            });

            // Applications Grid - Staggered entrance
            gsap.to('.apps-grid .app-card', {
                scrollTrigger: {
                    trigger: '.applications-section',
                    start: 'top 70%',
                },
                opacity: 1,
                y: 0,
                stagger: 0.12,
                duration: 1.0,
                ease: 'power3.out'
            });
            
            // Flyer Section Showcase (animating the parent card directly)
            gsap.to('.flyer-card', {
                scrollTrigger: {
                    trigger: '.flyer-section',
                    start: 'top 75%',
                },
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: 'power3.out'
            });

            // Contact Section - Left/Right reveal
            gsap.to('.contact-form-container', {
                scrollTrigger: {
                    trigger: '.contact-section',
                    start: 'top 75%',
                },
                opacity: 1,
                x: 0,
                y: 0,
                duration: 1.0,
                ease: 'power3.out'
            });
            
            gsap.to('.contact-details-container', {
                scrollTrigger: {
                    trigger: '.contact-section',
                    start: 'top 75%',
                },
                opacity: 1,
                x: 0,
                y: 0,
                duration: 1.0,
                ease: 'power3.out'
            });
        }
    } catch (e) {
        console.error("GSAP animations failed to initialize, displaying fallback layout:", e);
        // Fallback: make sure the class is removed if an error happens, showing everything
        document.body.classList.remove('gsap-active');
    }

    /* ==========================================================================
       Three.js 3D Pipe Scene Setup
       ========================================================================== */
    try {
        if (typeof THREE !== 'undefined') {
            initThreeDScene();
        } else {
            console.warn("Three.js not loaded. 3D features disabled.");
        }
    } catch (e) {
        console.error("ThreeDScene error:", e);
    }
});

function initThreeDScene() {
    const canvas = document.getElementById('three-canvas');
    if (!canvas) return;
    
    const container = canvas.parentElement;
    
    // Scene
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7);
    
    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Orbit Controls
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.minDistance = 3;
    controls.maxDistance = 15;
    controls.enablePan = false;
    
    // Disable manual control on mobile devices so scrolling works smoothly without hijack
    controls.enabled = window.innerWidth >= 768;
    
    // ----------------------------------------------------
    // Lighting
    // ----------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);
    
    const dirLight2 = new THREE.DirectionalLight(0x00d2ff, 0.5); // Blue tint light from other side
    dirLight2.position.set(-5, -3, 3);
    scene.add(dirLight2);
    
    // Interactive mouse pointer light (shimmering effect)
    const pointLight = new THREE.PointLight(0x00f5a0, 1.2, 10);
    pointLight.position.set(0, 0, 3);
    scene.add(pointLight);
    
    // ----------------------------------------------------
    // Create Pipe Texture Programmatically (HDPE Blue Stripes)
    // ----------------------------------------------------
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 512;
    textureCanvas.height = 512;
    const ctx = textureCanvas.getContext('2d');
    
    // Solid matte black body
    ctx.fillStyle = '#0f131a';
    ctx.fillRect(0, 0, 512, 512);
    
    // Draw 3 bright co-extruded blue stripes
    ctx.fillStyle = '#00c3ff';
    const stripeWidth = 12;
    
    // Space out stripes around the cylinder (X-coordinate represents angle mapping in cylindrical projection)
    ctx.fillRect(80 - stripeWidth / 2, 0, stripeWidth, 512);
    ctx.fillRect(256 - stripeWidth / 2, 0, stripeWidth, 512);
    ctx.fillRect(432 - stripeWidth / 2, 0, stripeWidth, 512);
    
    const outerTexture = new THREE.CanvasTexture(textureCanvas);
    outerTexture.wrapS = THREE.RepeatWrapping;
    outerTexture.wrapT = THREE.RepeatWrapping;
    
    // ----------------------------------------------------
    // Construct Pipe Geometries (Hollow & Realistic Thickness)
    // ----------------------------------------------------
    const pipeGroup = new THREE.Group();
    
    const height = 4.0;
    const rOuter = 1.0;
    const rInner = 0.93;
    const segments = 64;
    
    // Outer Shell
    const outerGeom = new THREE.CylinderGeometry(rOuter, rOuter, height, segments, 1, true);
    const outerMat = new THREE.MeshStandardMaterial({
        map: outerTexture,
        roughness: 0.22,
        metalness: 0.12,
        side: THREE.FrontSide
    });
    const outerMesh = new THREE.Mesh(outerGeom, outerMat);
    pipeGroup.add(outerMesh);
    
    // Inner Shell (usually smooth dark grey/light grey interior for HDPE)
    const innerGeom = new THREE.CylinderGeometry(rInner, rInner, height, segments, 1, true);
    const innerMat = new THREE.MeshStandardMaterial({
        color: 0x1f2633, // Smooth slate grey interior
        roughness: 0.35,
        metalness: 0.05,
        side: THREE.BackSide // Renders back faces (inside)
    });
    const innerMesh = new THREE.Mesh(innerGeom, innerMat);
    pipeGroup.add(innerMesh);
    
    // Rim caps (solid rings representing wall thickness)
    const rimGeom = new THREE.RingGeometry(rInner, rOuter, segments);
    const rimMat = new THREE.MeshStandardMaterial({
        color: 0x111622,
        roughness: 0.4,
        metalness: 0.1,
        side: THREE.DoubleSide
    });
    
    // Top Rim
    const topRim = new THREE.Mesh(rimGeom, rimMat);
    topRim.position.y = height / 2;
    topRim.rotation.x = Math.PI / 2;
    pipeGroup.add(topRim);
    
    // Bottom Rim
    const bottomRim = new THREE.Mesh(rimGeom, rimMat);
    bottomRim.position.y = -height / 2;
    bottomRim.rotation.x = Math.PI / 2;
    pipeGroup.add(bottomRim);
    
    // Initial Tilt for perspective
    pipeGroup.rotation.x = 0.55;
    pipeGroup.rotation.z = -0.3;
    
    scene.add(pipeGroup);
    
    // ----------------------------------------------------
    // Interactive Event Handlers
    // ----------------------------------------------------
    let mouseX = 0;
    let mouseY = 0;
    
    // Mouse hover tracking
    window.addEventListener('mousemove', (e) => {
        // Normalize mouse positions between -1 and 1
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        
        // Move interactive point light based on cursor position
        pointLight.position.x = mouseX * 4;
        pointLight.position.y = mouseY * 4;
    });
    
    // Scroll-based rotation using GSAP ScrollTrigger if available, fallback to manual scroll listener
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.to(pipeGroup.rotation, {
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1.2
            },
            y: Math.PI * 2, // Rotate 360 degrees as we scroll down the hero section
            x: 1.2, // Lay down flat slightly
            z: 0.1
        });
    } else {
        // Fallback manual scroll listener
        window.addEventListener('scroll', () => {
            const scrollPercent = window.scrollY / window.innerHeight;
            if (scrollPercent <= 1.0) {
                pipeGroup.rotation.y = scrollPercent * Math.PI * 1.5;
                pipeGroup.rotation.x = 0.55 + scrollPercent * 0.6;
            }
        });
    }
    
    // Resize Handler
    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        
        renderer.setSize(width, height);
        
        // Disable controls on mobile viewport widths
        controls.enabled = window.innerWidth >= 768;
    });
    
    // ----------------------------------------------------
    // Animation Rendering Loop
    // ----------------------------------------------------
    const clock = new THREE.Clock();
    
    function animate() {
        requestAnimationFrame(animate);
        
        const delta = clock.getDelta();
        
        // Gently rotate pipe continuously in addition to scroll movements
        pipeGroup.rotation.y += delta * 0.15;
        
        // Apply slight tilt depending on mouse position
        // Damping/Interpolation for smooth tilt transition
        const targetRotX = 0.55 + (mouseY * 0.25);
        const targetRotZ = -0.3 + (mouseX * 0.25);
        
        // If user is actively dragging/controlling via OrbitControls, let controls handle camera, otherwise float pipe
        if (!controls.state == -1) {
            pipeGroup.rotation.x += (targetRotX - pipeGroup.rotation.x) * 0.05;
            pipeGroup.rotation.z += (targetRotZ - pipeGroup.rotation.z) * 0.05;
        }
        
        controls.update();
        renderer.render(scene, camera);
    }
    
    animate();
}
