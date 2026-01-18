  // Intro Animation
    window.addEventListener("load", () => {
      setTimeout(() => {
        const intro = document.getElementById("intro");
        intro.style.opacity = "0";
        setTimeout(() => (intro.style.display = "none"), 800);
      }, 2000);
    });

    // Custom Cursor
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorRing = document.querySelector(".cursor-ring");
    let mouseX = 0,
      mouseY = 0;
    let ringX = 0,
      ringY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Cursor hover effects
    document
      .querySelectorAll(
        "a, button, .project-card, .theme-toggle, .skill-tag, .cta-button, .qualification-card, .achievement-card"
      )
      .forEach((el) => {
        el.addEventListener("mouseenter", () =>
          cursorRing.classList.add("expand")
        );
        el.addEventListener("mouseleave", () =>
          cursorRing.classList.remove("expand")
        );
      });

    // Header scroll effect
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });

    // Mobile Menu
    const mobileToggle = document.getElementById("mobileToggle");
    const nav = document.getElementById("nav");
    mobileToggle.addEventListener("click", () => {
      nav.classList.toggle("active");
      mobileToggle.classList.toggle("active");
    });

    // Close mobile menu on link click
    document.querySelectorAll("nav a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        mobileToggle.classList.remove("active");
      });
    });

    // Scroll Reveal
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));

    // Theme Toggle
    const themeToggle = document.getElementById("themeToggle");
    let isDark = true;

    themeToggle.addEventListener("click", () => {
      isDark = !isDark;
      document.body.classList.toggle("light");
      themeToggle.textContent = isDark ? "◯" : "●";
    });

    // Resume Download
    const downloadResume = document.getElementById("downloadResume");
    downloadResume.addEventListener("click", (e) => {
      e.preventDefault();
      // Create a dummy PDF download (replace with your actual resume URL)
      const link = document.createElement("a");
      link.href = "./Images/Yogesh Rajput Resume.pdf"; // Replace with actual resume path
      link.download = "Yogesh_Rajput_Resume.pdf";
      link.click();

      // Show feedback
      const originalText = downloadResume.innerHTML;
      downloadResume.innerHTML = "Downloaded! <span>✓</span>";
      setTimeout(() => {
        downloadResume.innerHTML = originalText;
      }, 2000);
    });

    // // Projects
    // const projects = [
    //   {
    //     number: "01",
    //     title: <a href="https://weather-by-yogi.netlify.app/">Weather App</a>,
    //     desc: "Full-stack e-commerce solution built with Spring Boot and React. Includes payment integration, inventory management, and real-time notifications.",
    //     tags: ["Spring Boot", "React", "MongoDB", "Stripe API"],
    //   },
    //   {
    //     number: "02",
    //     title: "Task Management System",
    //     desc: "Collaborative project management tool with real-time updates, team collaboration features, and advanced analytics dashboard.",
    //     tags: ["Java", "WebSocket", "PostgreSQL", "REST API"],
    //   },
    //   {
    //     number: "03",
    //     title: "Analytics Dashboard",
    //     desc: "High-performance data visualization platform processing millions of records with interactive charts and real-time data streaming.",
    //     tags: ["Spring Boot", "Chart.js", "Redis", "Microservices"],
    //   },
    //   {
    //     number: "04",
    //     title: "Social Media API",
    //     desc: "RESTful API service handling 10K+ requests per minute with JWT authentication, rate limiting, and comprehensive documentation.",
    //     tags: ["Spring Security", "JWT", "Swagger", "Docker"],
    //   },
    // ];

    // const projectsContainer = document.getElementById("projects");
    // projects.forEach((project) => {
    //   const card = document.createElement("div");
    //   card.className = "project-card";
    //   card.innerHTML = `
    //     <div class="project-number">${project.number}</div>
    //     <h3 class="project-title">${project.title}</h3>
    //     <p class="project-desc">${project.desc}</p>
    //     <div class="project-tags">
    //       ${project.tags
    //       .map((tag) => `<span class="tag">${tag}</span>`)
    //       .join("")}
    //     </div>
    //   `;
    //   projectsContainer.appendChild(card);
    // });


      // Projects
const projects = [
  {
    number: "01",
    title: "Weather App",
    link: "https://weather-by-yogi.netlify.app/",
    desc: "This is a simple and responsive weather web app that shows real-time weather data for any location using a public weather API. Built with HTML, CSS, and JavaScript, it demonstrates API integration, async data handling, and dynamic UI updates..",
    tags: ["JS", "CSS", "HTML", "API"],
  },
  {
    number: "02",
    title: "Random Quote Generator",
    link: "https://otd-yogi.netlify.app/",
    desc: "A modern, responsive web application that brings daily inspiration to your screen with X/Twitter's signature aesthetic. This project showcases clean UI/UX design principles and robust API integration..",
    tags: ["JS", "CSS", "HTML", "REST API"],
  },
  // {
  //   number: "03",
  //   title: "Analytics Dashboard",
  //   link: "https://your-analytics-link.com",
  //   desc: "High-performance data visualization platform processing millions of records with interactive charts and real-time data streaming.",
  //   tags: ["Spring Boot", "Chart.js", "Redis", "Microservices"],
  // },
  // {
  //   number: "04",
  //   title: "Social Media API",
  //   link: "https://your-api-docs-link.com",
  //   desc: "RESTful API service handling 10K+ requests per minute with JWT authentication, rate limiting, and comprehensive documentation.",
  //   tags: ["Spring Security", "JWT", "Swagger", "Docker"],
  // },
];

const projectsContainer = document.getElementById("projects");

projects.forEach((project) => {
  const card = document.createElement("div");
  card.className = "project-card";

  card.innerHTML = `
    <div class="project-number">${project.number}</div>

    <h3 class="project-title">
      <a href="${project.link}" target="_blank" rel="noopener noreferrer">
        ${project.title}
      </a>
    </h3>

    <p class="project-desc">${project.desc}</p>

    <div class="project-tags">
      ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
    </div>
  `;

  projectsContainer.appendChild(card);
});




    // Command Palette
    const palette = document.getElementById("palette");
    const paletteInput = document.getElementById("paletteInput");
    const paletteList = document.getElementById("paletteList");

    const commands = [
      { name: "Go to Home", action: () => (location.hash = "#hero") },
      { name: "Go to About", action: () => (location.hash = "#about") },
      {
        name: "Go to Experience",
        action: () => (location.hash = "#experience"),
      },
      {
        name: "Go to Education",
        action: () => (location.hash = "#qualifications"),
      },
      {
        name: "Go to Achievements",
        action: () => (location.hash = "#achievements"),
      },
      { name: "Go to Work", action: () => (location.hash = "#work") },
      { name: "Go to Contact", action: () => (location.hash = "#contact") },
      { name: "Toggle Theme", action: () => themeToggle.click() },
      { name: "Download Resume", action: () => downloadResume.click() },
      {
        name: "Scroll to Top",
        action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
      },
    ];

    function renderCommands(list) {
      paletteList.innerHTML = "";
      list.forEach((cmd) => {
        const item = document.createElement("div");
        item.className = "palette-item";
        item.innerHTML = `<div class="palette-icon"></div><span>${cmd.name}</span>`;
        item.onclick = () => {
          cmd.action();
          closePalette();
        };
        paletteList.appendChild(item);
      });
    }

    function openPalette() {
      palette.classList.add("active");
      paletteInput.value = "";
      paletteInput.focus();
      renderCommands(commands);
    }

    function closePalette() {
      palette.classList.remove("active");
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openPalette();
      }
      if (e.key === "Escape") closePalette();
    });

    paletteInput.addEventListener("input", (e) => {
      const value = e.target.value.toLowerCase();
      renderCommands(
        commands.filter((c) => c.name.toLowerCase().includes(value))
      );
    });

    // Click outside to close palette
    palette.addEventListener("click", (e) => {
      if (e.target === palette) closePalette();
    });

    // Scroll to Top Button
    const scrollTop = document.getElementById("scrollTop");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 500) {
        scrollTop.classList.add("visible");
      } else {
        scrollTop.classList.remove("visible");
      }
    });

    scrollTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Performance optimization - reduce animations on low-end devices
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("*").forEach((el) => {
        el.style.animation = "none";
        el.style.transition = "none";
      });
    }