(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = document.querySelector(".scroll-progress");
  const backToTop = document.querySelector(".back-top-float");
  const year = document.querySelector("#year");
  const quoteCarousel = document.querySelector(".quote-carousel");
  const bootScreen = document.querySelector(".boot-screen");
  const introSequence = document.querySelector(".intro-sequence");
  const header = document.querySelector(".site-header");
  let setQuoteSlide = () => {};

  const certificates = [
    { image: "html.jpg", title: "HTML / Web Foundations", meta: "WEB DEVELOPMENT · LEARNING MILESTONE" },
    { image: "css.jpg", title: "CSS / Visual Systems", meta: "WEB DEVELOPMENT · LEARNING MILESTONE" },
    { image: "js.jpg", title: "JavaScript / Interactive Web", meta: "WEB DEVELOPMENT · LEARNING MILESTONE" },
    { image: "jquery.jpg", title: "jQuery / DOM & Interaction", meta: "WEB DEVELOPMENT · LEARNING MILESTONE" },
    { image: "cplus.jpg", title: "C++ / Programming Foundations", meta: "PROGRAMMING · LEARNING MILESTONE" },
    { image: "crocodic-basic.jpeg", title: "Crocodic / Basic Development", meta: "DEVELOPMENT · TRAINING" },
    { image: "crocodic-middle.jpeg", title: "Crocodic / Intermediate Development", meta: "DEVELOPMENT · TRAINING" },
    { image: "qwords.jpg", title: "Qwords / Digital Skills", meta: "WEB TECHNOLOGY · LEARNING MILESTONE" }
  ];

  // Populate certificates
  const certificateSequence = document.querySelector(".certificate-sequence");
  if (certificateSequence) {
    certificateSequence.innerHTML = certificates
      .map(
        (certificate, index) =>
          `<article class="certificate-card timeline-card" data-certificate-index="${index}"><span class="certificate-number">ARCHIVE / ${String(index + 1).padStart(2, "0")}</span><div class="certificate-object"><img src="./assets/certive/${certificate.image}" alt="${certificate.title} certificate" loading="lazy" decoding="async" /><span class="certificate-corner certificate-corner-one"></span><span class="certificate-corner certificate-corner-two"></span></div><div class="certificate-caption"><span>${certificate.meta}</span><h3>${certificate.title}</h3><p>One more signal in an ongoing story of practice, curiosity, and becoming.</p></div></article>`
      )
      .join("");
  }

  // Timeline progress tracks
  document.querySelectorAll(".timeline-wrap").forEach((wrap) => {
    const fill = wrap.querySelector(".timeline-fill");
    const lane = wrap.querySelector(".timeline");
    if (!fill || !lane) return;
    const updateProgress = () => {
      const max = lane.scrollWidth - wrap.clientWidth;
      fill.style.width = `${max > 0 ? (wrap.scrollLeft / max) * 100 : 100}%`;
    };
    wrap.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
  });

  // Sideways background typography
  [
    [".story-cinema", "STUDENT"],
    [".journey", "THE JOURNEY"],
    [".skills", "CREATOR"],
    [".work", "DEVELOPER"],
    [".certificate-archive", "DREAMER"],
    [".numbers", "INNOVATOR"],
    [".photo-universe", "BRIELLA"],
    [".contact", "FREELANCER"]
  ].forEach(([selector, label], index) => {
    const section = document.querySelector(selector);
    if (!section) return;
    const word = document.createElement("span");
    word.className = `sideways-type sideways-type-${index % 2 ? "right" : "left"}`;
    word.textContent = label;
    word.setAttribute("aria-hidden", "true");
    section.prepend(word);
  });

  if (year) year.textContent = new Date().getFullYear();

  // Boot & Intro Sequence (starts on DOMContentLoaded for faster initial load)
  let bootComplete = false;
  let bootValue = 0;
  const bootPercent = document.querySelector(".boot-percent");
  const bootMeter = document.querySelector(".boot-meter span");
  const bootProgress = () => {
    if (bootComplete) return;
    bootValue = Math.min(93, bootValue + Math.max(0.45, (93 - bootValue) * 0.06));
    if (bootPercent) bootPercent.textContent = `${String(Math.floor(bootValue)).padStart(2, "0")}%`;
    if (bootMeter) bootMeter.style.width = `${bootValue}%`;
    requestAnimationFrame(bootProgress);
  };
  const playIntro = () => {
    if (bootComplete) return;
    bootComplete = true;
    if (bootPercent) bootPercent.textContent = "100%";
    if (bootMeter) bootMeter.style.width = "100%";
    document.body.classList.remove("is-loading");
    bootScreen?.classList.add("is-done");

    if (reducedMotion || !window.gsap) {
      document.body.classList.remove("is-intro");
      window.setTimeout(() => introSequence?.classList.remove("is-playing"), reducedMotion ? 0 : 400);
      return;
    }

    const roles = gsap.utils.toArray(".intro-role");
    const intro = gsap.timeline({
      onStart: () => {
        document.body.classList.add("is-intro");
        introSequence?.classList.add("is-playing");
      },
      onComplete: () => {
        document.body.classList.remove("is-intro");
        introSequence?.classList.remove("is-playing");
      }
    });
    intro
      .to(".boot-screen", { opacity: 0, duration: 0.3, onComplete: () => bootScreen?.classList.add("is-done") })
      .fromTo(".intro-kicker", { opacity: 0, y: 9 }, { opacity: 1, y: 0, duration: 0.25 }, "<")
      .fromTo(".intro-hello", { opacity: 0, y: 26, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: "power3.out" }, 0.1)
      .to(".intro-hello", { opacity: 0, y: -14, filter: "blur(6px)", duration: 0.26, delay: 0.25 })
      .fromTo(".intro-silence", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.32 }, "-=.04")
      .to(".intro-silence", { opacity: 0, scale: 0.98, duration: 0.24, delay: 0.22 })
      .fromTo(".intro-brie", { opacity: 0, y: 22, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.48, ease: "power3.out" }, "-=.02")
      .fromTo(".intro-caption", { opacity: 0, y: 7 }, { opacity: 1, y: 0, duration: 0.22 }, "<+.1")
      .fromTo(roles[0], { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.14 }, "<");
    roles.forEach((role, index) => {
      if (index < roles.length - 1) {
        intro
          .to(role, { opacity: 0, y: -4, duration: 0.1, delay: 0.1 })
          .fromTo(roles[index + 1], { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.14 }, "<");
      }
    });
    intro
      .to(".intro-brie", { opacity: 0, y: -18, scale: 1.02, filter: "blur(6px)", duration: 0.32, delay: 0.2 })
      .to(".intro-caption", { opacity: 0, duration: 0.16 }, "<")
      .to(".intro-sequence", { opacity: 0, duration: 0.35, ease: "power2.inOut" }, "-=.08");
  };
  requestAnimationFrame(bootProgress);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", playIntro, { once: true });
  } else {
    playIntro();
  }
  window.setTimeout(playIntro, 1600);

  // Three.js Hero Starfield (with CSS fallback)
  const canvas = document.querySelector(".cosmos-canvas");
  if (reducedMotion || !window.THREE) {
    document.querySelector(".hero-universe")?.classList.add("css-galaxy");
  } else if (canvas) {
    try {
      const renderer = new window.THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight, false);
      renderer.setClearColor(0x000000, 0);
      const scene = new window.THREE.Scene();
      const camera = new window.THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 120);
      camera.position.z = 33;

      const starCount = window.innerWidth < 640 ? 750 : 1500;
      const positions = new Float32Array(starCount * 3);
      const colors = new Float32Array(starCount * 3);
      const palette = [new window.THREE.Color("#a855f7"), new window.THREE.Color("#67dded"), new window.THREE.Color("#e7e1ff")];
      for (let i = 0; i < starCount; i += 1) {
        const offset = i * 3;
        positions[offset] = (Math.random() - 0.5) * 78;
        positions[offset + 1] = (Math.random() - 0.5) * 48;
        positions[offset + 2] = -Math.random() * 65;
        const color = palette[i % 3];
        colors[offset] = color.r;
        colors[offset + 1] = color.g;
        colors[offset + 2] = color.b;
      }
      const geometry = new window.THREE.BufferGeometry();
      geometry.setAttribute("position", new window.THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new window.THREE.BufferAttribute(colors, 3));
      const stars = new window.THREE.Points(
        geometry,
        new window.THREE.PointsMaterial({ size: 0.095, vertexColors: true, transparent: true, opacity: 0.8, sizeAttenuation: true, depthWrite: false })
      );
      scene.add(stars);

      let pointerX = 0;
      let pointerY = 0;
      let visible = true;
      let animationFrame = 0;
      const animate = () => {
        if (!visible || document.hidden) return;
        stars.rotation.y += 0.00013;
        stars.rotation.x += 0.000035;
        camera.rotation.y += (-pointerX * 0.035 - camera.rotation.y) * 0.025;
        camera.rotation.x += (pointerY * 0.025 - camera.rotation.x) * 0.025;
        renderer.render(scene, camera);
        animationFrame = requestAnimationFrame(animate);
      };
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(animationFrame);
        if (visible && !document.hidden) animate();
      }, { threshold: 0.01 }).observe(document.querySelector(".hero"));
      window.addEventListener("pointermove", (e) => {
        pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });
      window.addEventListener("resize", () => {
        const width = canvas.clientWidth || window.innerWidth;
        const height = canvas.clientHeight || window.innerHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      }, { passive: true });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) cancelAnimationFrame(animationFrame);
        else if (visible) animate();
      });
      animate();
    } catch {
      canvas.remove();
      document.querySelector(".hero-universe")?.classList.add("css-galaxy");
    }
  }

  // Ambient Particle Field
  const ambientCanvas = document.querySelector(".ambient-canvas");
  if (ambientCanvas && !reducedMotion) {
    const context = ambientCanvas.getContext("2d", { alpha: true });
    if (context) {
      let ambientWidth = 0;
      let ambientHeight = 0;
      let ambientFrame = 0;
      let ambientScroll = window.scrollY;
      let ambientPointerX = 0;
      const dust = [];
      const resizeAmbient = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        ambientWidth = window.innerWidth;
        ambientHeight = window.innerHeight;
        ambientCanvas.width = Math.round(ambientWidth * ratio);
        ambientCanvas.height = Math.round(ambientHeight * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        const count = ambientWidth < 640 ? 40 : 72;
        dust.length = 0;
        for (let i = 0; i < count; i += 1) {
          dust.push({
            x: Math.random() * ambientWidth,
            y: Math.random() * ambientHeight,
            radius: 0.35 + Math.random() * 1.25,
            speed: 0.12 + Math.random() * 0.52,
            phase: Math.random() * Math.PI * 2,
            parallax: 0.008 + Math.random() * 0.045,
            hue: Math.random() > 0.76 ? 188 : 264
          });
        }
      };
      const drawAmbient = (time) => {
        if (document.hidden) return;
        context.clearRect(0, 0, ambientWidth, ambientHeight);
        dust.forEach((p) => {
          p.y -= p.speed;
          if (p.y < -4) {
            p.y = ambientHeight + 4;
            p.x = Math.random() * ambientWidth;
          }
          const x = p.x + ambientPointerX * p.parallax * 130;
          const y = ((p.y - ambientScroll * p.parallax) % (ambientHeight + 10) + ambientHeight + 10) % (ambientHeight + 10);
          const alpha = 0.12 + (Math.sin(time * 0.00065 + p.phase) + 1) * 0.19;
          context.beginPath();
          context.fillStyle = `hsla(${p.hue}, 92%, 82%, ${alpha})`;
          context.arc(x, y, p.radius, 0, Math.PI * 2);
          context.fill();
        });
        ambientFrame = requestAnimationFrame(drawAmbient);
      };
      window.addEventListener("scroll", () => { ambientScroll = window.scrollY; }, { passive: true });
      window.addEventListener("pointermove", (e) => { ambientPointerX = e.clientX / window.innerWidth - 0.5; }, { passive: true });
      window.addEventListener("resize", resizeAmbient, { passive: true });
      document.addEventListener("visibilitychange", () => {
        cancelAnimationFrame(ambientFrame);
        if (!document.hidden) ambientFrame = requestAnimationFrame(drawAmbient);
      });
      resizeAmbient();
      ambientFrame = requestAnimationFrame(drawAmbient);
    }
  }

  // Scroll progress & Back-to-top
  const updateScrollProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
    const showBackToTop = window.scrollY > 400;
    if (backToTop) {
      if (!showBackToTop && document.activeElement === backToTop) backToTop.blur();
      backToTop.classList.toggle("is-visible", showBackToTop);
      backToTop.setAttribute("aria-hidden", String(!showBackToTop));
      backToTop.tabIndex = showBackToTop ? 0 : -1;
    }
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();
  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

  // Quote Carousel
  if (quoteCarousel) {
    const track = quoteCarousel.querySelector(".quote-track");
    const slides = Array.from(quoteCarousel.querySelectorAll(".quote-card"));
    const dots = quoteCarousel.querySelectorAll(".quote-dot");
    let activeSlide = 0;
    setQuoteSlide = (index) => {
      activeSlide = (index + slides.length) % slides.length;
      if (track) track.style.transform = `translateX(-${activeSlide * 100}%)`;
      slides.forEach((slide, i) => slide.setAttribute("aria-hidden", String(i !== activeSlide)));
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === activeSlide));
    };
    quoteCarousel.classList.add("is-scroll-driven");
  }

  // Counters
  const counters = document.querySelectorAll(".counter");
  const animateCounter = (element) => {
    const target = Number(element.dataset.count);
    if (reducedMotion) {
      element.textContent = String(target);
      return;
    }
    const start = performance.now();
    const tick = (now) => {
      const amount = Math.min((now - start) / 1500, 1);
      element.textContent = String(Math.round(target * (1 - Math.pow(1 - amount, 4))));
      if (amount < 1) requestAnimationFrame(tick);
      else {
        const host = element.closest(".stat-item");
        if (!host) return;
        const fragment = document.createDocumentFragment();
        for (let i = 0; i < 16; i += 1) {
          const particle = document.createElement("span");
          particle.className = "stat-particle";
          particle.setAttribute("aria-hidden", "true");
          particle.style.setProperty("--particle-angle", `${(i / 16) * 360 + Math.random() * 12}deg`);
          particle.style.setProperty("--particle-distance", `${28 + Math.random() * 54}px`);
          fragment.append(particle);
        }
        host.append(fragment);
        window.setTimeout(() => host.querySelectorAll(".stat-particle").forEach((p) => p.remove()), 1500);
      }
    };
    requestAnimationFrame(tick);
  };

  // Lenis Smooth Scroll
  let lenis;
  if (!reducedMotion && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    let lenisFrame = 0;
    const raf = (time) => {
      if (document.hidden) return;
      lenis.raf(time);
      lenisFrame = requestAnimationFrame(raf);
    };
    lenisFrame = requestAnimationFrame(raf);
    document.addEventListener("visibilitychange", () => {
      cancelAnimationFrame(lenisFrame);
      if (!document.hidden) lenisFrame = requestAnimationFrame(raf);
    });
  }

  // SplitType Text Reveals
  const textSplits = [];
  if (!reducedMotion && window.SplitType) {
    const textTargets = document.querySelectorAll([
      ".cinema-scene h2", ".cinema-scene p", ".about-copy h2", ".about-lede", ".about-copy .body-copy",
      ".journey-heading h2", ".journey-heading > p", ".skills-copy h2", ".skills-copy > .body-copy",
      ".work-heading h2", ".work-heading > p", ".project-info h3", ".project-desc",
      ".vault-heading h2", ".vault-heading > p", ".certificate-caption h3", ".certificate-caption p",
      ".numbers-heading h2", ".stat-item > span", ".photo-universe-copy h2", ".photo-universe-copy .body-copy",
      ".words-heading h2", ".words-heading .body-copy", ".quote-card blockquote", ".contact-content h2",
      ".contact-content > p:not(.eyebrow)"
    ].join(","));
    textTargets.forEach((element) => {
      try {
        textSplits.push(new window.SplitType(element, { types: "lines", lineClass: "split-line" }));
      } catch {
        // Ignore split failure on hidden/fallback blocks
      }
    });
  }

  // GSAP ScrollTrigger & Parallax
  const hasGsap = !reducedMotion && window.gsap && window.ScrollTrigger;
  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on("scroll", ScrollTrigger.update);

    gsap.from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.8, delay: 0.15, ease: "power3.out" });
    gsap.from(".title-small", { y: 30, opacity: 0, duration: 0.9, delay: 0.25, ease: "power3.out" });
    gsap.from(".title-name", { y: 54, opacity: 0, scale: 0.96, duration: 1.15, delay: 0.3, ease: "power3.out" });
    gsap.from(".hero-bottom > *", { y: 22, opacity: 0, duration: 0.75, delay: 0.65, stagger: 0.12, ease: "power3.out" });

    document.querySelectorAll("[data-depth]").forEach((layer) => {
      const depth = Number(layer.dataset.depth);
      gsap.to(layer, {
        yPercent: -depth * 100,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
      });
    });
    gsap.to(".hero-content", {
      yPercent: -12, opacity: 0.2, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".hero-universe", {
      scale: 1.36, rotationX: 7, yPercent: 12, transformOrigin: "50% 50%", ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
    });

    const storySection = document.querySelector(".story-cinema");
    const storyScenes = gsap.utils.toArray(".cinema-scene");
    const storyCounter = document.querySelector(".cinema-counter");
    const storyFill = document.querySelector(".cinema-progress-fill");
    if (storySection && storyScenes.length) {
      gsap.fromTo(storyScenes[0].querySelectorAll(".split-line"), {
        yPercent: 110, opacity: 0, filter: "blur(8px)"
      }, {
        yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.55, stagger: 0.07, ease: "power3.out",
        scrollTrigger: { trigger: storySection, start: "top 65%", once: true }
      });
      const storyTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: storySection, start: "top top", end: "bottom bottom", scrub: 0.8,
          onUpdate: (trigger) => {
            const chapter = Math.min(storyScenes.length - 1, Math.floor(trigger.progress * storyScenes.length));
            storySection.dataset.chapter = chapter + 1;
            if (storyCounter) storyCounter.innerHTML = `${String(chapter + 1).padStart(2, "0")} <i>/ ${String(storyScenes.length).padStart(2, "0")}</i>`;
            if (storyFill) storyFill.style.width = `${trigger.progress * 100}%`;
            storyScenes.forEach((scene, index) => scene.classList.toggle("is-active", index === chapter));
          },
          onLeaveBack: () => {
            storySection.dataset.chapter = "1";
            if (storyCounter) storyCounter.innerHTML = `01 <i>/ ${String(storyScenes.length).padStart(2, "0")}</i>`;
            if (storyFill) storyFill.style.width = "0%";
            storyScenes.forEach((scene, index) => scene.classList.toggle("is-active", index === 0));
          }
        }
      });
      storyScenes.forEach((scene, index) => {
        if (index === 0) return;
        const transitionAt = (index - 1) * 1.1 + 0.78;
        storyTimeline
          .to(storyScenes[index - 1], { opacity: 0, y: -22, filter: "blur(10px)", duration: 0.2 }, transitionAt)
          .fromTo(scene, { opacity: 0, y: 25, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.28, ease: "power2.out" }, transitionAt + 0.15)
          .fromTo(scene.querySelectorAll(".split-line"), { yPercent: 110, opacity: 0, filter: "blur(8px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.32, stagger: 0.045, ease: "power3.out" }, transitionAt + 0.19);
      });
      storyTimeline.to({}, { duration: 0.55 });
    }

    if (quoteCarousel) {
      const slideCount = quoteCarousel.querySelectorAll(".quote-card").length;
      ScrollTrigger.create({
        trigger: ".kind-words", start: "top 75%", end: "bottom 65%",
        onUpdate: (trigger) => setQuoteSlide(Math.min(slideCount - 1, Math.floor(trigger.progress * slideCount)))
      });
    }

    document.querySelectorAll(".reveal").forEach((element) => {
      gsap.to(element, {
        y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });

    textSplits.forEach((split) => {
      if (split.elements.some((el) => el.closest(".cinema-scene"))) return;
      gsap.fromTo(split.lines, { yPercent: 110, opacity: 0, filter: "blur(7px)" }, {
        yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.7, stagger: 0.075, ease: "power3.out",
        scrollTrigger: { trigger: split.elements[0], start: "top 88%", once: true }
      });
    });

    gsap.utils.toArray(".section-pad, .photo-universe").forEach((section) => {
      const topline = section.querySelector(".section-topline");
      if (topline) {
        gsap.fromTo(topline, { x: -18, opacity: 0.45 }, {
          x: 0, opacity: 1, ease: "none",
          scrollTrigger: { trigger: section, start: "top 90%", end: "top 50%", scrub: 0.6 }
        });
      }
    });

    document.querySelectorAll(".timeline-wrap").forEach((wrap) => {
      const lane = wrap.querySelector(".timeline");
      const fill = wrap.querySelector(".timeline-fill");
      const distance = () => Math.max(0, lane.scrollWidth - wrap.clientWidth);
      if (distance() > 0) {
        gsap.to(lane, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top center",
            end: () => `+=${distance() * 1.2}`,
            pin: wrap,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (trigger) => { if (fill) fill.style.width = `${trigger.progress * 100}%`; }
          }
        });
      }
    });

    document.querySelectorAll(".sideways-type").forEach((word, index) => {
      gsap.to(word, {
        y: index % 2 ? 85 : -85, x: index % 2 ? -18 : 18, ease: "none",
        scrollTrigger: { trigger: word.parentElement, start: "top bottom", end: "bottom top", scrub: 0.8 }
      });
    });

    document.querySelectorAll("[data-photo-depth]").forEach((layer) => {
      const depth = Number(layer.dataset.photoDepth);
      gsap.to(layer, {
        yPercent: -depth * 20, ease: "none",
        scrollTrigger: { trigger: ".photo-universe", start: "top bottom", end: "bottom top", scrub: 0.8 }
      });
    });

    counters.forEach((counter) => {
      ScrollTrigger.create({ trigger: counter, start: "top 88%", once: true, onEnter: () => animateCounter(counter) });
    });

    gsap.to(".wave-one", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to(".wave-two", { yPercent: -35, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to(".wave-three", { yPercent: -52, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom top", scrub: true } });
    if ("fonts" in document) document.fonts.ready.then(() => ScrollTrigger.refresh());
  } else {
    document.querySelectorAll(".reveal").forEach((el) => { el.style.opacity = "1"; el.style.transform = "none"; });
    counters.forEach(animateCounter);
    document.querySelector(".story-cinema")?.classList.add("story-static");
    document.querySelector(".journey")?.classList.add("journey-static");
    document.querySelector(".work")?.classList.add("work-static");
    if (quoteCarousel) {
      quoteCarousel.classList.remove("is-scroll-driven");
      quoteCarousel.querySelectorAll(".quote-card").forEach((slide) => slide.setAttribute("aria-hidden", "false"));
    }
  }

  // Fine Pointer Effects (Cursor Glow, Hero Pointer Parallax, Cosmic Pointer)
  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    const glow = document.querySelector(".cursor-glow");
    const cosmicPointer = document.querySelector(".cosmic-pointer");
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let glowX = pointerX;
    let glowY = pointerY;

    window.addEventListener("pointermove", (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (cosmicPointer) {
        cosmicPointer.style.left = `${e.clientX}px`;
        cosmicPointer.style.top = `${e.clientY}px`;
        cosmicPointer.classList.add("is-visible");
      }
    }, { passive: true });

    if (glow) {
      const moveGlow = () => {
        glowX += (pointerX - glowX) * 0.08;
        glowY += (pointerY - glowY) * 0.08;
        glow.style.left = `${glowX}px`;
        glow.style.top = `${glowY}px`;
        requestAnimationFrame(moveGlow);
      };
      requestAnimationFrame(moveGlow);
    }

    const hero = document.querySelector(".hero");
    const heroLayers = hero?.querySelectorAll("[data-depth]") || [];
    hero?.addEventListener("pointermove", (e) => {
      const bounds = hero.getBoundingClientRect();
      const x = (e.clientX - bounds.left) / bounds.width - 0.5;
      const y = (e.clientY - bounds.top) / bounds.height - 0.5;
      heroLayers.forEach((layer) => {
        const depth = Number(layer.dataset.depth);
        layer.style.setProperty("--mouse-x", `${x * depth * 25}px`);
        layer.style.setProperty("--mouse-y", `${y * depth * 20}px`);
      });
    }, { passive: true });
    hero?.addEventListener("pointerleave", () => {
      heroLayers.forEach((layer) => {
        layer.style.removeProperty("--mouse-x");
        layer.style.removeProperty("--mouse-y");
      });
    });

    if (cosmicPointer) {
      document.querySelectorAll("a, button, .skill-chip").forEach((target) => {
        target.addEventListener("pointerenter", () => cosmicPointer.classList.add("is-hovering"));
        target.addEventListener("pointerleave", () => cosmicPointer.classList.remove("is-hovering"));
      });
    }
  }

  // Holographic Portrait 3D Tilt
  if (!reducedMotion) {
    document.querySelectorAll("[data-photo-tilt]").forEach((stage) => {
      const photo = stage.querySelector(".photo-hologram");
      const depthLayers = stage.querySelectorAll("[data-photo-depth]");
      stage.addEventListener("pointermove", (e) => {
        const bounds = stage.getBoundingClientRect();
        const x = (e.clientX - bounds.left) / bounds.width - 0.5;
        const y = (e.clientY - bounds.top) / bounds.height - 0.5;
        if (photo) photo.style.transform = `rotateX(${-y * 22}deg) rotateY(${x * 26}deg) translateZ(42px)`;
        depthLayers.forEach((layer) => {
          const depth = Number(layer.dataset.photoDepth);
          layer.style.translate = `${x * depth * 25}px ${y * depth * 23}px`;
        });
      }, { passive: true });
      stage.addEventListener("pointerleave", () => {
        if (photo) photo.style.transform = "";
        depthLayers.forEach((layer) => { layer.style.translate = ""; });
      });
    });
  }

  // Orbiting Skills Planetarium
  const skillOrbit = document.querySelector(".skills-orbit");
  const orbitalSkills = skillOrbit ? Array.from(skillOrbit.querySelectorAll("[data-orbit]")) : [];
  if (skillOrbit && orbitalSkills.length) {
    let active = false;
    let orbitFrame = 0;
    let scrollOrbitShift = 0;
    const orbitSpeeds = { inner: 5, middle: -3.4, outer: 2.3 };
    const orbitRadius = { inner: 0.24, middle: 0.34, outer: 0.44 };
    const orbitDepth = { inner: 65, middle: 115, outer: 175 };
    const positionOrbits = (time) => {
      const bounds = skillOrbit.getBoundingClientRect();
      const baseRadius = Math.min(bounds.width, bounds.height);
      orbitalSkills.forEach((skill) => {
        const orbit = skill.dataset.orbit;
        const angle = (Number(skill.dataset.angle) + time * 0.001 * orbitSpeeds[orbit] + scrollOrbitShift) * Math.PI / 180;
        const x = Math.cos(angle) * baseRadius * orbitRadius[orbit];
        const y = Math.sin(angle) * baseRadius * orbitRadius[orbit] * 0.72;
        const depth = Math.cos(angle) * orbitDepth[orbit];
        skill.style.transform = `translate3d(${x}px,${y}px,${depth}px) translate(-50%,-50%)`;
      });
    };
    const renderOrbits = (time) => {
      if (!active || document.hidden) return;
      positionOrbits(time);
      orbitFrame = requestAnimationFrame(renderOrbits);
    };
    positionOrbits(0);
    new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting && !reducedMotion;
      cancelAnimationFrame(orbitFrame);
      if (active) orbitFrame = requestAnimationFrame(renderOrbits);
    }, { threshold: 0.05 }).observe(skillOrbit);
    if (hasGsap) {
      ScrollTrigger.create({
        trigger: ".skills", start: "top bottom", end: "bottom top",
        onUpdate: (trigger) => { scrollOrbitShift = (trigger.progress - 0.5) * Math.PI * 0.72; }
      });
    }
  }

  window.addEventListener("load", () => {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }, { once: true });
})();
