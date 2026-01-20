const showBtn = document.getElementById('show-members-btn');
const backBtn = document.getElementById('back-to-main');
const membersPage = document.getElementById('members-page');
const mainPage = document.getElementById('main-page');
const modal = document.getElementById('member-modal');
const closeModal = document.getElementById('close-modal');

// 1. PRELOADER & STARTUP
window.addEventListener('load', () => {
    const tl = gsap.timeline();
    tl.to(".load-bar", { width: "100%", duration: 2, ease: "power2.inOut" })
      .to("#preloader", { opacity: 0, display: "none", duration: 1 })
      .to(".glitch-logo", { opacity: 1, letterSpacing: "5px", duration: 1.2, ease: "expo.out" }, "-=0.2")
      .to(".tagline", { opacity: 1, y: 0, duration: 1 }, "-=0.8")
      .to(".about-section", { opacity: 1, y: 0, duration: 1 }, "-=0.6")
      .to(".native-insta-fab", { opacity: 1, y: -10, duration: 0.8 }, "-=0.5");
});

// 2. ENTER CORE PAGE
showBtn.addEventListener('click', () => {
    const tl = gsap.timeline();
    tl.to(mainPage, { opacity: 0, scale: 0.9, duration: 0.8, ease: "power4.inOut" })
      .set(membersPage, { display: "block", y: "100%" })
      .to(membersPage, { y: 0, duration: 1, ease: "expo.out" }, "-=0.3")
      .to(".member-card", { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" }, "-=0.5");
    document.body.style.overflowY = 'auto';
});

// 3. BACK BUTTON
backBtn.addEventListener('click', () => {
    gsap.to(membersPage, { y: "100%", duration: 0.8, ease: "power4.in" });
    gsap.to(mainPage, { opacity: 1, scale: 1, duration: 1, ease: "expo.out", delay: 0.4 });
    document.body.style.overflowY = 'hidden';
});

// 4. MEMBER MODAL LOGIC
document.querySelectorAll('.member-card').forEach(card => {
    card.addEventListener('click', () => {
        const name = card.querySelector('.name').innerText;
        const role = card.querySelector('.role').innerText;
        const bio = card.getAttribute('data-bio');
        const handle = card.getAttribute('data-insta');
        const imgSrc = card.querySelector('img').src;

        document.querySelector('.modal-name').innerText = name;
        document.querySelector('.modal-role').innerText = role;
        document.querySelector('.modal-description').innerText = bio;
        document.querySelector('.modal-image').style.backgroundImage = `url(${imgSrc})`;
        document.getElementById('modal-insta-link').href = `https://instagram.com/${handle}`;

        gsap.set(modal, { display: "flex" });
        gsap.to(".modal-bg", { opacity: 1, duration: 0.4 });
        gsap.to(".modal-content", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)" });
    });
});

closeModal.addEventListener('click', () => {
    gsap.to(".modal-content", { opacity: 0, scale: 0.8, duration: 0.3 });
    gsap.to(".modal-bg", { opacity: 0, duration: 0.4, onComplete: () => modal.style.display = "none" });
});

// 5. 3D CARD TILT
document.querySelectorAll('.member-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, { rotationY: x * 15, rotationX: -y * 15, transformPerspective: 1000, duration: 0.4 });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.8 });
    });
});