// ===== Scroll Spy Active Navbar =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".links");

/* ===== Set HOME active on first load ===== */
document.addEventListener("DOMContentLoaded", () => {
    navLinks.forEach(link => link.classList.remove("active"));
    document.querySelector('a[href="#home"]').classList.add("active");
});

/*==== Change the active link based on scroll position ====*/
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 200;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  /*==== Update the active class ====*/
  /*Removes active from all*/
  /*Adds active to the one matching the current section*/
  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

/*==== Navbar Click — manually add active ====*/
/*When user clicks a navbar link, it will be highlight immediately even before scroll spy changes it*/
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// ===== Hamburger Menu =====
/*Select hamburger icon + menu*/
const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('.menu');

// Initial state: menu visible, hamburger X active
function setupMenu() {
    if (window.innerWidth <= 992) {
        // Show hamburger
        hamburger.style.display = "block";

        // Hide menu initially
        menu.style.display = "none";
        hamburger.classList.remove("change");
        hamburger.setAttribute('aria-expanded', 'false');

        // Enable toggle
        hamburger.onclick = toggleMenu;
    } else {
        
        // Desktop behavior
        hamburger.style.display = "none";
        // Always show menu
        menu.style.display = "flex";
        // Remove animation classes
        hamburger.classList.remove("change");
        hamburger.setAttribute('aria-expanded', 'false');
    }
}

// Toggle (open/close) on mobile menu
function toggleMenu() {
    const isVisible = menu.style.display === "block";
    menu.style.display = isVisible ? "none" : "block";
    hamburger.classList.toggle("change");
    
    // Set aria-expanded correctly as string
    hamburger.setAttribute('aria-expanded', isVisible ? 'false' : 'true');
}
hamburger.addEventListener('click', toggleMenu);

// Keyboard accessibility: Enter or Space
hamburger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleMenu();
    }
});

// Project Modal
/*Get modal elements*/
const projectCards = document.querySelectorAll('.project-card');
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalImgContainer = document.getElementById('modalImgContainer');
const closeModal = document.querySelector('.close-modal');
const prevBtn = document.getElementById('prevImg');
const nextBtn = document.getElementById('nextImg');

let currentImages = [];
let currentIndex = 0;

//Open modal when clicking project
/*Reads data-* attributes in the card*/
/*Loads project title, description, images*/
/*Shows modal*/
projectCards.forEach(card => {
    card.addEventListener('click', () => {
        currentImages = card.dataset.img.split(',');
        currentIndex = 0;
        modalTitle.textContent = card.dataset.title;
        modalDesc.textContent = card.dataset.desc;
        updateModalImage();
        modal.style.display = "flex";
        modal.focus();
    });
});

//Update modal image
/*Displays more image*/
/*Adds alt text for accessibility*/
function updateModalImage() {
    modalImgContainer.src = currentImages[currentIndex];
    modalImgContainer.alt = `${modalTitle.textContent} image ${currentIndex + 1} of ${currentImages.length}`;
}

//Previous & Next buttons
/*Moves backward / forward through images*/
prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    updateModalImage();
});
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % currentImages.length;
    updateModalImage();
});

//Close modal
/*Clicking X or outside modal to close the modal*/
function closeProjectModal() {
    modal.style.display = "none";
}
closeModal.addEventListener('click', closeProjectModal);
window.addEventListener('click', e => { if (e.target === modal) closeProjectModal(); });

//Keyboard accessibility for modal
/*ESC → close, ← → switch images*/
window.addEventListener('keydown', (e) => {
    if (modal.style.display === "flex") {
        if (e.key === "Escape") closeProjectModal();
        if (e.key === "ArrowLeft") prevBtn.click();
        if (e.key === "ArrowRight") nextBtn.click();
    }
});

//Make close button keyboard accessible
closeModal.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        closeProjectModal();
    }
});

//Contact form
/*Shows success message*/
/*Clears input fields*/
/*Removes message after 3 seconds*/
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    formStatus.textContent = "Message sent successfully!";
    formStatus.style.color = "green";
    formStatus.style.marginTop = "10px";
    contactForm.reset();
    setTimeout(()=>{ formStatus.textContent = ""; },3000);
});

//Auto-update Footer year
/*No need to manually update every year*/
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();