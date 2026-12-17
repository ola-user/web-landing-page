document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("active"));
    });
  }

  // 3. Staggered Scroll-Reveal Observer
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute("data-delay") || 0;
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, Number(delay));
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((el) => observer.observe(el));

  // 4. Interactive 3D Card Tilt (Desktop Pointer Only)
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  if (!prefersReducedMotion && !isTouchDevice) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y / rect.height) - 0.5) * -6;
        const rotateY = ((x / rect.width) - 0.5) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
      });
    });
  }

  // 5. Terminal Command Typing Animation
  const terminalTasks = [
    {
      cmd: "flutter build apk --release",
      out: "[OK] Offline bundles compiled with zero telemetry."
    },
    {
      cmd: "nmap -sV --script vuln localhost",
      out: "[OK] Security posture audited. Hardened local storage."
    },
    {
      cmd: "git push origin main",
      out: "[OK] Portfolio deployed live to GitHub Pages."
    }
  ];

  const typedCommand = document.getElementById("typedCommand");
  const typedOutput = document.getElementById("typedOutput");
  let taskIndex = 0;
  let charIndex = 0;

  function typeLoop() {
    if (!typedCommand || !typedOutput) return;
    const current = terminalTasks[taskIndex];

    if (charIndex < current.cmd.length) {
      typedCommand.textContent += current.cmd.charAt(charIndex);
      charIndex++;
      setTimeout(typeLoop, 55);
    } else {
      typedOutput.textContent = current.out;
      setTimeout(() => {
        typedCommand.textContent = "";
        charIndex = 0;
        taskIndex = (taskIndex + 1) % terminalTasks.length;
        typeLoop();
      }, 2800);
    }
  }
  typeLoop();

  // 6. Video Demo Lightbox Modal
  const modal = document.getElementById("demoModal");
  const videoPlayer = document.getElementById("demoVideoPlayer");
  const modalTitle = document.getElementById("modalTitle");
  const modalRepoLink = document.getElementById("modalRepoLink");
  const closeModal = document.getElementById("closeModal");

  document.querySelectorAll(".watch-demo-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const videoSrc = btn.getAttribute("data-video");
      const title = btn.getAttribute("data-title");
      const repo = btn.getAttribute("data-repo");

      modalTitle.textContent = title;
      modalRepoLink.href = repo;
      videoPlayer.src = videoSrc;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      videoPlayer.play().catch(() => {});
    });
  });

  function hideModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    videoPlayer.pause();
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
  }

  if (closeModal) closeModal.addEventListener("click", hideModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) hideModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) hideModal();
  });

  // 7. One-Click Email Copy
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = `Copied to clipboard: ${email}`;
      } catch {
        copyFeedback.textContent = `Email: ${email}`;
      }
    });
  }
});
