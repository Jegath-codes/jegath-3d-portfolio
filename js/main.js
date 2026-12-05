// Register GSAP ScrollTrigger
if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// Page Loader
window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    if (loader) {
        setTimeout(() => {
            loader.style.display = "none";
        }, 2500);
    }
});

// Hero Animation
if (typeof gsap !== "undefined") {
    gsap.from(".hero h1", {
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power3.out"
    });

    gsap.from(".hero-visual", {
        opacity: 0,
        scale: 0.5,
        rotation: 30,
        duration: 1.5,
        delay: 0.3,
        ease: "back.out(1.7)"
    });

    // Scroll Animations
    gsap.utils.toArray(".section").forEach((section) => {
        gsap.from(section.querySelectorAll(
            ".section-title, .about-card, .skill-card, .tool-card, .project-card, .education-card"
        ), {
            scrollTrigger: {
                trigger: section,
                start: "top 80%"
            },
            opacity: 0,
            y: 45,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out"
        });
    });
}

// Toolkit 3D Mouse Movement
document.querySelectorAll(".tool-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = (y - rect.height / 2) / 8;
        const rotateY = (rect.width / 2 - x) / 8;

        card.style.transform =
            `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.06)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});

// Three.js Background
if (typeof THREE !== "undefined") {
    const container = document.getElementById("three-bg");

    if (container) {
        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true
        });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        container.appendChild(renderer.domElement);

        const particlesGeometry = new THREE.BufferGeometry();
        const particleCount = 180;
        const positions = [];

        for (let i = 0; i < particleCount; i++) {
            positions.push(
                (Math.random() - 0.5) * 18,
                (Math.random() - 0.5) * 12,
                (Math.random() - 0.5) * 10
            );
        }

        particlesGeometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(positions, 3)
        );

        const particlesMaterial = new THREE.PointsMaterial({
            color: 0xa88762,
            size: 0.035,
            transparent: true,
            opacity: 0.7
        });

        const particles = new THREE.Points(
            particlesGeometry,
            particlesMaterial
        );

        scene.add(particles);

        camera.position.z = 6;

        function animate() {
            requestAnimationFrame(animate);

            particles.rotation.y += 0.0008;
            particles.rotation.x += 0.0003;

            renderer.render(scene, camera);
        }

        animate();

        window.addEventListener("resize", () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();

            renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );
        });
    }
}

// Smooth Navigation
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Footer Year
const footer = document.querySelector("footer");

if (footer) {
    footer.setAttribute("data-year", "2026");
}

console.log("JEGATH M Portfolio Loaded Successfully!");
