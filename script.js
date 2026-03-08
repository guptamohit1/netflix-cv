/* ====================================================
   MOHITFLIX — Netflix-themed CV Website — Script
   ==================================================== */

// ===== MODAL DATA =====
const modalData = {
    about: {
        heroType: 'gradient',
        gradientClass: 'about-grad',
        title: 'Mohit Gupta',
        subtitle: 'Analyst — KPMG (KGS)',
        match: '99% Match',
        year: '2024',
        tags: ['AI/ML', 'PowerPlatform'],
        description: "I'm Mohit Gupta, a Computer Science graduate from SRMIST, specializing in AI and ML. I've gained diverse experience through internships, founding a startup, and working as an Analyst at KPMG, developing SharePoint and PowerPlatform solutions while managing UK stakeholder requirements.",
        highlights: [
            'Computer Science graduate from SRMIST (8.61 CGPA)',
            'Specialization in Artificial Intelligence & Machine Learning',
            'Diverse experience across corporate, startup, and internship environments',
            'Proficient in SAP, PowerPlatform, SharePoint, Python, and more',
            'Founder of SEOLO — an AI-driven marketing agency',
            'Based in Gurgaon, India'
        ]
    },
    kpmg: {
        heroType: 'image',
        image: 'assets/kpmg_poster.png',
        title: 'KPMG',
        subtitle: 'Analyst — PowerPlatform',
        match: '98% Match',
        year: 'Jul 2024 – Present',
        tags: ['SharePoint', 'PowerApps', 'UK Stakeholders'],
        description: 'Designed and developed efficient SharePoint sites and PowerPlatform solutions, including PowerApps, to enhance business workflows and address key stakeholder requirements.',
        highlights: [
            'Designed and developed efficient SharePoint sites and PowerPlatform solutions, including PowerApps, to enhance business workflows and address key stakeholder requirements.',
            'Collaborated with UK stakeholders to gather requirements, manage expectations, and deliver customized solutions, ensuring alignment with business goals.',
            'Optimized team productivity, saving over 200 hours in the first six months by effectively managing stakeholder demands and project budgets.',
            'Consistently resolved the highest number of Business As Usual (BAU) tasks, showcasing strong problem-solving skills and a commitment to operational excellence.'
        ]
    },
    haleon: {
        heroType: 'image',
        image: 'assets/haleon_poster.png',
        title: 'Haleon',
        subtitle: 'SAP Integration Development Intern',
        match: '95% Match',
        year: 'Jan 2024 – Jun 2024',
        tags: ['SAP', 'API', 'CPI', 'Automation'],
        description: 'Developed innovative SAP monitoring and automation solutions leveraging APIs and Cloud Platform Integration at Haleon, Bangalore.',
        highlights: [
            'Developed a SAP Monitoring system leveraging APIs to track data on hourly and daily bases, enabling monitoring of IDOCs, Message IDs, and Business Attributes.',
            'Implemented automation on CPI for receiving summary emails of flowing messages, incorporating customized filters via Pagination and data filtering using REGEX for enhanced efficiency.'
        ]
    },
    seolo: {
        heroType: 'image',
        image: 'assets/seolo_poster.png',
        title: 'SEOLO',
        subtitle: 'CEO & Founder',
        match: '92% Match',
        year: 'Apr 2023 – Dec 2023',
        tags: ['Startup', 'AI', 'SEO', 'Marketing'],
        description: 'Co-founded and led a thriving marketing agency leveraging AI-driven videos for enhanced client engagement and organic growth strategies.',
        highlights: [
            'Collaborated to establish a thriving marketing agency, leveraging AI-driven videos for enhanced client engagement.',
            'Strategically deployed SEO tactics and innovative marketing strategies, facilitating organic growth for small businesses and expanding clientele.'
        ]
    },
    sap_project: {
        heroType: 'image',
        image: 'assets/sap_project_poster.png',
        title: 'SAP E2E Monitoring',
        subtitle: 'End-to-End Monitoring System',
        match: '97% Match',
        year: 'Project',
        tags: ['SAP', 'API', 'REGEX', 'CPI'],
        description: 'A robust SAP monitoring system for real-time data tracking with custom filtering and cloud platform integration for automated workflows.',
        highlights: [
            'Developed a robust SAP monitoring system leveraging APIs for real-time data tracking and custom filtering using REGEX.',
            'Integrated CPI (Cloud Platform Integration) to automate processes, streamlining operations and enhancing efficiency.',
            'Focus on end-to-end monitoring and automation optimized workflow and ensured seamless performance across modules.'
        ]
    },
    service_desk: {
        heroType: 'image',
        image: 'assets/servicedesk_poster.png',
        title: 'Service Desk App',
        subtitle: 'PowerApps Ticket Management',
        match: '94% Match',
        year: 'Project',
        tags: ['PowerApps', 'SharePoint', 'Automation'],
        description: 'A PowerApps-based Service Desk for efficient ticket management with SharePoint integration and automated email notifications.',
        highlights: [
            'Developed a Service Desk app on PowerApps for efficient ticket management.',
            'Integrated with SharePoint to collect and store ticket data, generating unique Ticket IDs for easy tracking.',
            'Implemented automation to send email updates, providing users with a streamlined process for raising and tracking tickets locally.'
        ]
    },
    hotel: {
        heroType: 'gradient',
        gradientClass: 'hotel-grad',
        title: 'Hotel Management',
        subtitle: 'PowerApps Room Allocation',
        match: '91% Match',
        year: 'Project',
        tags: ['PowerApps', 'SharePoint', 'Automation'],
        description: 'A PowerApp integrated with SharePoint for intelligent hotel room allocation based on customer preferences and availability.',
        highlights: [
            'Developed a PowerApp integrated with SharePoint to manage hotel room allocation based on customer preferences and availability.',
            'Implemented filters for room type, bed configuration, check-in/out dates, and stored customer card details securely.',
            'Automated email notifications to both the room manager and customer upon successful booking, ensuring seamless communication and confirmation of reservations.'
        ]
    },
    srmist: {
        heroType: 'gradient',
        gradientClass: 'srmist-grad',
        title: 'SRMIST',
        subtitle: 'B.Tech in Computer Science & Engineering',
        match: '96% Match',
        year: '2020 – 2024',
        tags: ['AI/ML', 'CGPA: 8.61'],
        description: 'Completed Bachelor of Technology in Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning.',
        highlights: [
            'Bachelor of Technology in Computer Science & Engineering',
            'Specialization in Artificial Intelligence & Machine Learning',
            'Overall CGPA: 8.61',
            'Graduated in 2024'
        ]
    },
    presidium: {
        heroType: 'gradient',
        gradientClass: 'presidium-grad',
        title: 'Presidium, Gurgaon',
        subtitle: 'PCM in 10+2',
        match: '93% Match',
        year: '2019 – 2020',
        tags: ['Science Stream'],
        description: 'Completed higher secondary education in Physics, Chemistry, and Mathematics from Presidium, Gurgaon.',
        highlights: [
            'Higher Secondary Education (10+2)',
            'Physics, Chemistry, and Mathematics (PCM)',
            'Science Stream'
        ]
    }
};

// ===== MODAL =====
const modalOverlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');
const modalHero = document.getElementById('modalHero');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

function openModal(key) {
    const data = modalData[key];
    if (!data) return;

    // Build hero area
    let heroHTML = '';
    if (data.heroType === 'image') {
        heroHTML = `
            <img src="${data.image}" alt="${data.title}">
            <div class="modal-hero-gradient"></div>
            <div class="modal-hero-title">
                <h2>${data.title}</h2>
                <p>${data.subtitle}</p>
            </div>
        `;
    } else {
        heroHTML = `
            <div class="modal-hero-fallback ${data.gradientClass}"></div>
            <div class="modal-hero-gradient"></div>
            <div class="modal-hero-title">
                <h2>${data.title}</h2>
                <p>${data.subtitle}</p>
            </div>
        `;
    }
    modalHero.innerHTML = heroHTML;

    // Build body
    const tagsHTML = data.tags.map(t => `<span class="tag">${t}</span>`).join('');
    const highlightsHTML = data.highlights.map(h => `<li>${h}</li>`).join('');

    modalBody.innerHTML = `
        <div class="modal-meta">
            <span class="match">${data.match}</span>
            <span class="year">${data.year}</span>
            ${tagsHTML}
        </div>
        <p class="modal-description">${data.description}</p>
        <div class="modal-highlights">
            <h4>Key Highlights</h4>
            <ul>${highlightsHTML}</ul>
        </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section, footer');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.id;
        if (scrollY >= top && scrollY < top + height) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('data-section') === id);
            });
        }
    });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

// ===== ROW SCROLL ARROWS =====
document.querySelectorAll('.row-container').forEach(container => {
    const row = container.querySelector('.row-content');
    const leftBtn = container.querySelector('.row-arrow-left');
    const rightBtn = container.querySelector('.row-arrow-right');
    const scrollAmount = 300;

    if (leftBtn && row) {
        leftBtn.addEventListener('click', () => {
            row.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }
    if (rightBtn && row) {
        rightBtn.addEventListener('click', () => {
            row.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }
});

// ===== INTERSECTION OBSERVER — Fade-in Sections =====
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.content-section').forEach(section => {
    sectionObserver.observe(section);
});

// ===== INTERSECTION OBSERVER — Skill Rings =====
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => {
    skillObserver.observe(card);
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== NETFLIX "TA-DUM" INTRO SOUND EFFECT (visual) =====
// Add a subtle red pulse animation when page loads
window.addEventListener('load', () => {
    const logo = document.getElementById('logo');
    logo.style.animation = 'logoPulse 2s ease-out';
    setTimeout(() => { logo.style.animation = ''; }, 2500);
});

// Add logo pulse keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes logoPulse {
        0%   { text-shadow: 0 0 0 rgba(229,9,20,0); transform: scale(1); }
        30%  { text-shadow: 0 0 40px rgba(229,9,20,.8); transform: scale(1.05); }
        60%  { text-shadow: 0 0 20px rgba(229,9,20,.4); transform: scale(1); }
        100% { text-shadow: 0 0 20px rgba(229,9,20,.3); transform: scale(1); }
    }
`;
document.head.appendChild(style);
