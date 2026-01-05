/* Basic UI interactions: typed heading, reveal on scroll, nav toggle, project modal, contact form validation */

document.addEventListener("DOMContentLoaded", () => {
  // Year in footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // NAV toggle (mobile)
  const navToggle = document.getElementById("nav-toggle");
  navToggle?.addEventListener("click", () => {
    document.querySelector(".nav")?.classList.toggle("open");
  });

  // Simple typed effect for the hero subheading (cycles through phrases)
  const typedRoot = document.querySelector(".typed");
  if (typedRoot) {
    const phrases = [
      "Hi — I'm <span class='accent'>Nikita Yadav</span>",
      "Full Stack Developer • Python Developer",
      "Django · MERN · Data Analysis"
    ];
    let idx = 0;
    let char = 0;
    let forward = true;
    function type() {
      const p = phrases[idx];
      typedRoot.innerHTML = p.slice(0, char);
      if (forward) {
        char++;
        if (char > p.length) {
          forward = false;
          setTimeout(type, 1200);
          return;
        }
      } else {
        char--;
        if (char < 0) {
          forward = true;
          idx = (idx + 1) % phrases.length;
        }
      }
      setTimeout(type, forward ? 40 : 25);
    }
    type();
  }

  // Reveal on scroll using IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  }, {threshold: 0.15});
  document.querySelectorAll("section, .project-card, .cert, .skill-col, .hero-card").forEach(el => {
    el.setAttribute("data-reveal", "");
    observer.observe(el);
  });

  // Animate skill bars when revealed
  observer.observe(document.querySelector("#skills"));
  document.querySelectorAll(".bar").forEach(bar => {
    // when visible, fill width
    const p = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const target = bar.getAttribute("data-level") || "70";
          bar.style.width = target + "%";
          bar.textContent = target + "%";
          p.disconnect();
        }
      });
    }, {threshold: 0.25});
    p.observe(bar);
  });

  // Projects modal content
  const projectData = {
    p1: {
      title: "Event Management System",
      tech: "Django · SQLite · Bootstrap · Authentication · Admin",
      body: `<ul>
               <li>Full-stack app with role-based access and admin dashboard.</li>
               <li>Server-side validation & duplicate registration prevention.</li>
               <li>Optimized DB design using Django ORM for high concurrency.</li>
             </ul>`,
      github: "https://github.com/Nikitayadav12/Django-Projects/tree/main/Basic-Django-Projects/Event_management" 
    },
    p2: {
      title: "Zomato Restaurant Data Analysis",
      tech: "Python · Pandas · Matplotlib · Seaborn",
      body: `<ul>
               <li>EDA on 10,000+ records; extracted actionable insights.</li>
               <li>15+ visualizations (heatmaps, scatter plots).</li>
               <li>Data cleaning & imputation improved data quality by ~40%.</li>
             </ul>`,
      github: "https://github.com/Nikitayadav12/Data-Analysis-Python"
    },
    p3: {
      title: "Car & Wholesaler Management DB",
      tech: "MySQL · SQL · Database Design",
      body: `<ul>
               <li>Normalized relational schema for owner–vehicle & wholesaler mapping.</li>
               <li>Complex SQL reporting queries & indexing for performance.</li>
             </ul>`,
      github: "https://github.com/Nikitayadav12/SQL-casestudy"
    },
    p4: {
      title: "Interactive Resume (Web)",
      tech: "HTML · CSS · JavaScript",
      body: `<ul>
               <li>Resume converted to a responsive website.</li>
               <li>Downloadable PDF & accessible layout for recruiters.</li>
             </ul>`,
      github: "https://github.com/Nikitayadav12/Web-Development/tree/main/Interactive-Resume"
    }
  };

  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalTech = document.getElementById("modal-tech");
  const modalBody = document.getElementById("modal-body");
  const modalGithub = document.getElementById("modal-github");
  const modalClose = document.getElementById("modal-close");

  document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => openProject(card.dataset.project));
    card.addEventListener("keypress", (e) => { if (e.key === "Enter") openProject(card.dataset.project); });
  });

  function openProject(id) {
    const data = projectData[id];
    if (!data) return;
    modalTitle.textContent = data.title;
    modalTech.textContent = data.tech;
    modalBody.innerHTML = data.body;
    modalGithub.href = data.github || "#";
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  function closeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  }

  // Contact form: client-side validation & simulated send
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "";
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill all fields.";
      formStatus.style.color = "#ffb4b4";
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      formStatus.textContent = "Please enter a valid email.";
      formStatus.style.color = "#ffb4b4";
      return;
    }

    // Simulate sending (no backend). Offer mailto fallback:
    formStatus.style.color = "";
    formStatus.textContent = "Preparing message...";

    // Create mailto link for convenience
    const subject = encodeURIComponent("Portfolio inquiry from " + name);
    const body = encodeURIComponent(message + "\n\n---\n" + name + "\n" + email);
    const mailto = `mailto:ynikita987@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      formStatus.textContent = "Ready — opening email client. If it doesn't open, please email directly.";
      window.location.href = mailto;
    }, 700);
  });

  // Accessibility: focus trap for modal (basic)
  document.addEventListener('focus', function(e){
    if (modal.classList.contains('active') && !modal.contains(e.target)){
      e.stopPropagation();
      modal.querySelector('.modal-close')?.focus();
    }
  }, true);
});
