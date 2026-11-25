(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = document.querySelector(".scroll-progress");
  const backToTop = document.querySelector(".back-top-float");
  const year = document.querySelector("#year");
  const timelineWrap = document.querySelector(".timeline-wrap");
  const timeline = document.querySelector(".timeline");
  const timelineFill = document.querySelector(".timeline-fill");
  const quoteCarousel = document.querySelector(".quote-carousel");
  let setQuoteSlide = () => {};
  const projectWorlds = [
    { image: "web-porto2.png", alt: "BrieLLa personal portfolio website" },
    { image: "web-dindukcapil.png", alt: "Dukcapil information portal website" },
    { image: "web-startup.png", alt: "BriellaDev learning platform website" },
    { image: "StarupBriellaDev.png", alt: "BriellaDev startup brand and concept" },
    { image: "web-greengarden.png", alt: "Green View landscaping service website" },
    { image: "devillustrate.png", alt: "DevIllustrate creative developer website" },
    { image: "greengarden.png", alt: "Green Garden visual identity project" }
  ];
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

  document.querySelectorAll(".project-card").forEach((card, index) => {
    card.classList.add("timeline-card");
    card.classList.remove("reveal");
    card.removeAttribute("data-tilt");
    const world = projectWorlds[index];
    if (!world) return;
    const art = card.querySelector(".project-art");
    art.replaceChildren();
    const image = document.createElement("img");
    image.className = "project-world-image";
    image.src = `./assets/example/${world.image}`;
    image.alt = world.alt;
    image.loading = "lazy";
    image.decoding = "async";
    art.append(image);
  });

  const certificateSequence = document.querySelector(".certificate-sequence");
  certificates.forEach((certificate, index) => {
    const card = document.createElement("article");
    card.className = "certificate-card timeline-card";
    card.dataset.certificateIndex = String(index);
    card.innerHTML = `<span class="certificate-number">ARCHIVE / ${String(index + 1).padStart(2, "0")}</span><div class="certificate-object"><img src="./assets/certive/${certificate.image}" alt="${certificate.title} certificate" loading="lazy" decoding="async" /><span class="certificate-corner certificate-corner-one"></span><span class="certificate-corner certificate-corner-two"></span><span class="certificate-light-scan"></span></div><div class="certificate-caption"><span>${certificate.meta}</span><h3>${certificate.title}</h3><p>One more signal in an ongoing story of practice, curiosity, and becoming.</p></div><span class="certificate-orbit-mark" aria-hidden="true">✳</span>`;
    certificateSequence.append(card);
  });
  document.querySelectorAll(".timeline-wrap").forEach((wrap) => {
    const fill = wrap.querySelector(".timeline-fill");
    const lane = wrap.querySelector(".timeline");
    const updateProgress = () => {
      const max = lane.scrollWidth - wrap.clientWidth;
      fill.style.width = `${max > 0 ? (wrap.scrollLeft / max) * 100 : 100}%`;
    };
    wrap.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
  });

  const sidewords = [
    [".story-cinema", "STUDENT"],
    [".journey", "THE JOURNEY"],
    [".skills", "CREATOR"],
    [".work", "DEVELOPER"],
    [".certificate-archive", "DREAMER"],
    [".numbers", "INNOVATOR"],
    [".photo-universe", "BRIELLA"],
    [".contact", "FREELANCER"]
  ];
  sidewords.forEach(([selector, label], index) => {
    const section = document.querySelector(selector);
    if (!section) return;
    const word = document.createElement("span");
    word.className = `sideways-type sideways-type-${index % 2 ? "right" : "left"}`;
    word.textContent = label;
    word.setAttribute("aria-hidden", "true");
    section.prepend(word);
  });
  const bootScreen = document.querySelector(".boot-screen");
  const introSequence = document.querySelector(".intro-sequence");
  const header = document.querySelector(".site-header");

  year.textContent = new Date().getFullYear();

  let bootComplete = false;
  let bootValue = 0;
  const bootPercent = document.querySelector(".boot-percent");
  const bootMeter = document.querySelector(".boot-meter span");
  const bootProgress = () => {
    if (bootComplete) return;
    bootValue = Math.min(93, bootValue + Math.max(.12, (93 - bootValue) * .025));
    bootPercent.textContent = `${String(Math.floor(bootValue)).padStart(2, "0")}%`;
    bootMeter.style.width = `${bootValue}%`;
    requestAnimationFrame(bootProgress);
  };
  const playIntro = () => {
    if (bootComplete) return;
    bootComplete = true;
    bootValue = 100;
    bootPercent.textContent = "100%";
    bootMeter.style.width = "100%";
    document.body.classList.remove("is-loading");
    bootScreen.classList.add("is-done");

    if (reducedMotion || !window.gsap) {
      document.body.classList.remove("is-intro");
      window.setTimeout(() => introSequence.classList.remove("is-playing"), reducedMotion ? 0 : 800);
      return;
    }

    const roles = gsap.utils.toArray(".intro-role");
    const intro = gsap.timeline({
      onStart: () => {
        document.body.classList.add("is-intro");
        introSequence.classList.add("is-playing");
      },
      onComplete: () => {
        document.body.classList.remove("is-intro");
        introSequence.classList.remove("is-playing");
      }
    });
    intro
      .to(".boot-screen", { opacity: 0, duration: .45, onComplete: () => bootScreen.classList.add("is-done") })
      .fromTo(".intro-kicker", { opacity: 0, y: 9 }, { opacity: 1, y: 0, duration: .35 }, "<")
      .fromTo(".intro-hello", { opacity: 0, y: 30, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .62, ease: "power3.out" }, .2)
      .to(".intro-hello", { opacity: 0, y: -16, filter: "blur(8px)", duration: .36, delay: .48 })
      .fromTo(".intro-silence", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .48 }, "-=.04")
      .to(".intro-silence", { opacity: 0, scale: .98, duration: .32, delay: .42 })
      .fromTo(".intro-brie", { opacity: 0, y: 25, scale: .94 }, { opacity: 1, y: 0, scale: 1, duration: .7, ease: "power3.out" }, "-=.02")
      .fromTo(".intro-caption", { opacity: 0, y: 7 }, { opacity: 1, y: 0, duration: .28 }, "<+.14")
      .fromTo(roles[0], { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: .18 }, "<");
    roles.forEach((role, index) => {
      if (index < roles.length - 1) {
        intro.to(role, { opacity: 0, y: -4, duration: .12, delay: .15 })
          .fromTo(roles[index + 1], { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: .18 }, "<");
      }
    });
    intro
      .to(".intro-brie", { opacity: 0, y: -20, scale: 1.02, filter: "blur(8px)", duration: .42, delay: .32 })
      .to(".intro-caption", { opacity: 0, duration: .2 }, "<")
      .to(".intro-sequence", { opacity: 0, duration: .48, ease: "power2.inOut" }, "-=.1");
  };
  requestAnimationFrame(bootProgress);
  window.addEventListener("load", playIntro, { once: true });
  window.setTimeout(playIntro, 3200);

  const canvas = document.querySelector(".cosmos-canvas");
  if (reducedMotion || !window.THREE) {
    document.querySelector(".hero-universe").classList.add("css-galaxy");
  }
  if (!reducedMotion && canvas && window.THREE) {
    try {
      const renderer = new window.THREE.WebGLRenderer({
        canvas, alpha: true, antialias: false, powerPreference: "low-power"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight, false);
      renderer.setClearColor(0x000000, 0);
      const scene = new window.THREE.Scene();
      const camera = new window.THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, .1, 120);
      camera.position.z = 33;

      const starCount = window.innerWidth < 640 ? 850 : 1800;
      const positions = new Float32Array(starCount * 3);
      const colors = new Float32Array(starCount * 3);
      const colorViolet = new window.THREE.Color("#a855f7");
      const colorCyan = new window.THREE.Color("#67dded");
      const colorWhite = new window.THREE.Color("#e7e1ff");
      for (let index = 0; index < starCount; index += 1) {
        const offset = index * 3;
        positions[offset] = (Math.random() - .5) * 78;
        positions[offset + 1] = (Math.random() - .5) * 48;
        positions[offset + 2] = -Math.random() * 65;
        const color = [colorViolet, colorCyan, colorWhite][Math.floor(Math.random() * 3)];
        colors[offset] = color.r;
        colors[offset + 1] = color.g;
        colors[offset + 2] = color.b;
      }
      const geometry = new window.THREE.BufferGeometry();
      geometry.setAttribute("position", new window.THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new window.THREE.BufferAttribute(colors, 3));
      const material = new window.THREE.PointsMaterial({
        size: .095, vertexColors: true, transparent: true, opacity: .8,
        sizeAttenuation: true, depthWrite: false
      });
      const stars = new window.THREE.Points(geometry, material);
      scene.add(stars);
      let pointerX = 0;
      let pointerY = 0;
      let visible = true;
      let animationFrame;
      const onMove = (event) => {
        pointerX = (event.clientX / window.innerWidth - .5) * 2;
        pointerY = (event.clientY / window.innerHeight - .5) * 2;
      };
      const animate = () => {
        if (!visible || document.hidden) return;
        stars.rotation.y += .00013;
        stars.rotation.x += .000035;
        camera.rotation.y += (-pointerX * .035 - camera.rotation.y) * .025;
        camera.rotation.x += (pointerY * .025 - camera.rotation.x) * .025;
        renderer.render(scene, camera);
        animationFrame = requestAnimationFrame(animate);
      };
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(animationFrame);
        if (visible && !document.hidden) animate();
      }, { threshold: .01 });
      observer.observe(document.querySelector(".hero"));
      window.addEventListener("pointermove", onMove, { passive: true });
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
    } catch (error) {
      console.warn("The 3D starfield is unavailable; using the CSS galaxy fallback.", error);
      canvas.remove();
      document.querySelector(".hero-universe").classList.add("css-galaxy");
    }
  }

  const ambientCanvas = document.querySelector(".ambient-canvas");
  if (ambientCanvas && !reducedMotion) {
    const context = ambientCanvas.getContext("2d", { alpha: true });
    if (context) {
      let ambientWidth = 0;
      let ambientHeight = 0;
      let ambientFrame = 0;
      let ambientVisible = true;
      let ambientScroll = window.scrollY;
      let ambientPointerX = 0;
      let ambientPointerY = 0;
      const dust = [];
      const resizeAmbient = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        ambientWidth = window.innerWidth;
        ambientHeight = window.innerHeight;
        ambientCanvas.width = Math.round(ambientWidth * ratio);
        ambientCanvas.height = Math.round(ambientHeight * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        const count = ambientWidth < 640 ? 46 : 84;
        dust.length = 0;
        for (let index = 0; index < count; index += 1) {
          dust.push({
            x: Math.random() * ambientWidth,
            y: Math.random() * ambientHeight,
            radius: .35 + Math.random() * 1.25,
            speed: .12 + Math.random() * .52,
            phase: Math.random() * Math.PI * 2,
            parallax: .008 + Math.random() * .045,
            hue: Math.random() > .76 ? 188 : 264
          });
        }
      };
      const drawAmbient = (time) => {
        if (document.hidden || !ambientVisible) return;
        context.clearRect(0, 0, ambientWidth, ambientHeight);
        dust.forEach((particle) => {
          particle.y -= particle.speed;
          if (particle.y < -4) {
            particle.y = ambientHeight + 4;
            particle.x = Math.random() * ambientWidth;
          }
          const x = particle.x + ambientPointerX * particle.parallax * 130;
          const y = ((particle.y - ambientScroll * particle.parallax) % (ambientHeight + 10) + ambientHeight + 10) % (ambientHeight + 10);
          const alpha = .12 + (Math.sin(time * .00065 + particle.phase) + 1) * .19;
          context.beginPath();
          context.fillStyle = `hsla(${particle.hue}, 92%, 82%, ${alpha})`;
          context.shadowBlur = particle.radius > 1.1 ? 9 : 0;
          context.shadowColor = particle.hue === 188 ? "#22d3ee" : "#a855f7";
          context.arc(x, y, particle.radius, 0, Math.PI * 2);
          context.fill();
        });
        context.shadowBlur = 0;
        ambientFrame = requestAnimationFrame(drawAmbient);
      };
      const ambientObserver = new IntersectionObserver(([entry]) => {
        ambientVisible = entry.isIntersecting;
        cancelAnimationFrame(ambientFrame);
        if (ambientVisible && !document.hidden) ambientFrame = requestAnimationFrame(drawAmbient);
      }, { threshold: 0 });
      ambientObserver.observe(document.body);
      window.addEventListener("scroll", () => { ambientScroll = window.scrollY; }, { passive: true });
      window.addEventListener("pointermove", (event) => {
        ambientPointerX = event.clientX / window.innerWidth - .5;
        ambientPointerY = event.clientY / window.innerHeight - .5;
      }, { passive: true });
      window.addEventListener("resize", resizeAmbient, { passive: true });
      document.addEventListener("visibilitychange", () => {
        cancelAnimationFrame(ambientFrame);
        if (!document.hidden && ambientVisible) ambientFrame = requestAnimationFrame(drawAmbient);
      });
      resizeAmbient();
      ambientFrame = requestAnimationFrame(drawAmbient);
    }
  }

  const updateScrollProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${amount}%`;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    const showBackToTop = window.scrollY > 400;
    if (!showBackToTop && document.activeElement === backToTop) backToTop.blur();
    backToTop.classList.toggle("is-visible", showBackToTop);
    backToTop.setAttribute("aria-hidden", String(!showBackToTop));
    backToTop.tabIndex = showBackToTop ? 0 : -1;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  if (timelineWrap && timeline && timelineFill) {
    const updateTimeline = () => {
      const max = timelineWrap.scrollWidth - timelineWrap.clientWidth;
      const amount = max > 0 ? timelineWrap.scrollLeft / max : 1;
      timelineFill.style.width = `${amount * 100}%`;
    };
    timelineWrap.addEventListener("scroll", updateTimeline, { passive: true });
    window.addEventListener("resize", updateTimeline);
    updateTimeline();
  }

  if (quoteCarousel) {
    const track = quoteCarousel.querySelector(".quote-track");
    const slides = Array.from(quoteCarousel.querySelectorAll(".quote-card"));
    let activeSlide = 0;
    const showSlide = (index) => {
      activeSlide = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${activeSlide * 100}%)`;
      slides.forEach((slide, slideIndex) => {
        slide.setAttribute("aria-hidden", String(slideIndex !== activeSlide));
      });
      quoteCarousel.querySelectorAll(".quote-dot").forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === activeSlide);
      });
    };
    setQuoteSlide = showSlide;
    quoteCarousel.classList.add("is-scroll-driven");
  }

  const counters = document.querySelectorAll(".counter");
  const burstParticles = (element) => {
    const host = element.closest(".stat-item");
    if (!host) return;
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < 18; index += 1) {
      const particle = document.createElement("span");
      particle.className = "stat-particle";
      particle.setAttribute("aria-hidden", "true");
      particle.style.setProperty("--particle-angle", `${(index / 18) * 360 + Math.random() * 12}deg`);
      particle.style.setProperty("--particle-distance", `${28 + Math.random() * 54}px`);
      fragment.append(particle);
    }
    host.append(fragment);
    window.setTimeout(() => host.querySelectorAll(".stat-particle").forEach((particle) => particle.remove()), 1500);
  };
  const animateCounter = (element) => {
    const target = Number(element.dataset.count);
    if (reducedMotion) {
      element.textContent = String(target);
      return;
    }
    const duration = 1500;
    const start = performance.now();
    const tick = (now) => {
      const amount = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - amount, 4);
      element.textContent = String(Math.round(target * eased));
      if (amount < 1) requestAnimationFrame(tick);
      else burstParticles(element);
    };
    requestAnimationFrame(tick);
  };

  let lenis;
  if (!reducedMotion && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    let lenisFrame;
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
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  let textSplits = [];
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
      } catch (error) {
        console.warn("Line reveal was skipped for a text block.", error);
      }
    });
  }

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
        yPercent: 0, opacity: 1, filter: "blur(0px)", duration: .55, stagger: .07, ease: "power3.out",
        scrollTrigger: { trigger: storySection, start: "top 65%", once: true }
      });
      const storyTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: storySection, start: "top top", end: "bottom bottom", scrub: .8,
          onUpdate: (trigger) => {
            const chapter = Math.min(storyScenes.length - 1, Math.floor(trigger.progress * storyScenes.length));
            const chapterNumber = String(chapter + 1).padStart(2, "0");
            storySection.dataset.chapter = chapter + 1;
            storyCounter.innerHTML = `${chapterNumber} <i>/ ${String(storyScenes.length).padStart(2, "0")}</i>`;
            storyFill.style.width = `${trigger.progress * 100}%`;
            storyScenes.forEach((scene, index) => scene.classList.toggle("is-active", index === chapter));
          },
          onLeaveBack: () => {
            storySection.dataset.chapter = "1";
            storyCounter.innerHTML = `01 <i>/ ${String(storyScenes.length).padStart(2, "0")}</i>`;
            storyFill.style.width = "0%";
            storyScenes.forEach((scene, index) => scene.classList.toggle("is-active", index === 0));
          }
        }
      });
      storyScenes.forEach((scene, index) => {
        if (index === 0) return;
        const transitionAt = (index - 1) * 1.1 + .78;
        const sceneLines = scene.querySelectorAll(".split-line");
        storyTimeline
          .to(storyScenes[index - 1], { opacity: 0, y: -22, filter: "blur(10px)", duration: .2 }, transitionAt)
          .fromTo(scene, { opacity: 0, y: 25, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: .28, ease: "power2.out" }, transitionAt + .15)
          .fromTo(sceneLines, { yPercent: 110, opacity: 0, filter: "blur(8px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: .32, stagger: .045, ease: "power3.out" }, transitionAt + .19);
      });
      storyTimeline.to({}, { duration: .55 });
    }
    if (quoteCarousel) {
      ScrollTrigger.create({
        trigger: ".kind-words",
        start: "top 75%",
        end: "bottom 65%",
        onUpdate: (trigger) => setQuoteSlide(Math.min(
          quoteCarousel.querySelectorAll(".quote-card").length - 1,
          Math.floor(trigger.progress * quoteCarousel.querySelectorAll(".quote-card").length)
        ))
      });
    }
    document.querySelectorAll(".reveal").forEach((element) => {
      gsap.to(element, {
        y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });
    textSplits.forEach((split) => {
      if (split.elements.some((element) => element.closest(".cinema-scene"))) return;
      gsap.fromTo(split.lines, { yPercent: 110, opacity: 0, filter: "blur(7px)" }, {
        yPercent: 0, opacity: 1, filter: "blur(0px)", duration: .7, stagger: .075, ease: "power3.out",
        scrollTrigger: { trigger: split.elements[0], start: "top 88%", once: true }
      });
    });
    gsap.utils.toArray(".section-pad, .photo-universe").forEach((section) => {
      const sectionTopline = section.querySelector(".section-topline");
      if (sectionTopline) {
        gsap.fromTo(sectionTopline, { x: -18, opacity: .45 }, {
          x: 0, opacity: 1, ease: "none",
          scrollTrigger: { trigger: section, start: "top 90%", end: "top 50%", scrub: .6 }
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
            onUpdate: (trigger) => { fill.style.width = `${trigger.progress * 100}%`; }
          }
        });
      }
    });
    document.querySelectorAll(".sideways-type").forEach((word, index) => {
      gsap.to(word, {
        y: index % 2 ? 85 : -85,
        x: index % 2 ? -18 : 18,
        ease: "none",
        scrollTrigger: { trigger: word.parentElement, start: "top bottom", end: "bottom top", scrub: .8 }
      });
    });
    document.querySelectorAll("[data-photo-depth]").forEach((layer) => {
      const depth = Number(layer.dataset.photoDepth);
      gsap.to(layer, {
        yPercent: -depth * 20,
        ease: "none",
        scrollTrigger: { trigger: ".photo-universe", start: "top bottom", end: "bottom top", scrub: .8 }
      });
    });
    counters.forEach((counter) => {
      ScrollTrigger.create({
        trigger: counter, start: "top 88%", once: true,
        onEnter: () => animateCounter(counter)
      });
    });
    if ("fonts" in document) document.fonts.ready.then(() => ScrollTrigger.refresh());
    gsap.to(".wave-one", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to(".wave-two", { yPercent: -35, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to(".wave-three", { yPercent: -52, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom top", scrub: true } });
  } else {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
    counters.forEach(animateCounter);
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "none";
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => {
      element.style.transition = "opacity .7s ease, transform .7s ease";
      revealObserver.observe(element);
    });
    document.querySelector(".story-cinema").classList.add("story-static");
    document.querySelector(".journey").classList.add("journey-static");
    document.querySelector(".work").classList.add("work-static");
    if (quoteCarousel) {
      quoteCarousel.classList.remove("is-scroll-driven");
      quoteCarousel.querySelectorAll(".quote-card").forEach((slide) => slide.setAttribute("aria-hidden", "false"));
    }
  }

  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    const glow = document.querySelector(".cursor-glow");
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let glowX = pointerX;
    let glowY = pointerY;
    window.addEventListener("pointermove", (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
    }, { passive: true });
    const moveGlow = () => {
      glowX += (pointerX - glowX) * 0.08;
      glowY += (pointerY - glowY) * 0.08;
      glow.style.left = `${glowX}px`;
      glow.style.top = `${glowY}px`;
      requestAnimationFrame(moveGlow);
    };
    requestAnimationFrame(moveGlow);

    const hero = document.querySelector(".hero");
    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      hero.querySelectorAll("[data-depth]").forEach((layer) => {
        const depth = Number(layer.dataset.depth);
        layer.style.setProperty("--mouse-x", `${x * depth * 25}px`);
        layer.style.setProperty("--mouse-y", `${y * depth * 20}px`);
      });
    }, { passive: true });
    hero.addEventListener("pointerleave", () => {
      hero.querySelectorAll("[data-depth]").forEach((layer) => {
        layer.style.removeProperty("--mouse-x");
        layer.style.removeProperty("--mouse-y");
      });
    });

    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        const art = card.querySelector(".project-art");
        art.style.transform = `rotateX(${(0.5 - y) * 4}deg) rotateY(${(x - 0.5) * 5}deg)`;
      });
      card.addEventListener("pointerleave", () => {
        card.querySelector(".project-art").style.transform = "";
      });
    });
    const cosmicPointer = document.querySelector(".cosmic-pointer");
    window.addEventListener("pointermove", (event) => {
      cosmicPointer.style.left = `${event.clientX}px`;
      cosmicPointer.style.top = `${event.clientY}px`;
      cosmicPointer.classList.add("is-visible");
    }, { passive: true });
    document.querySelectorAll("a, button, .skill-chip").forEach((target) => {
      target.addEventListener("pointerenter", () => cosmicPointer.classList.add("is-hovering"));
      target.addEventListener("pointerleave", () => cosmicPointer.classList.remove("is-hovering"));
    });
  }

  if (!reducedMotion) {
    document.querySelectorAll("[data-photo-tilt]").forEach((stage) => {
      const photo = stage.querySelector(".photo-hologram");
      const depthLayers = stage.querySelectorAll("[data-photo-depth]");
      stage.addEventListener("pointermove", (event) => {
        const bounds = stage.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        photo.style.transform = `rotateX(${-y * 22}deg) rotateY(${x * 26}deg) translateZ(42px)`;
        depthLayers.forEach((layer) => {
          const depth = Number(layer.dataset.photoDepth);
          layer.style.translate = `${x * depth * 25}px ${y * depth * 23}px`;
        });
      }, { passive: true });
      stage.addEventListener("pointerleave", () => {
        photo.style.transform = "";
        depthLayers.forEach((layer) => { layer.style.translate = ""; });
      });
    });
  }

  const skillOrbit = document.querySelector(".skills-orbit");
  const orbitalSkills = skillOrbit ? Array.from(skillOrbit.querySelectorAll("[data-orbit]")) : [];
  if (skillOrbit && orbitalSkills.length) {
    let active = false;
    let orbitFrame;
    let scrollOrbitShift = 0;
    const orbitSpeeds = { inner: 5, middle: -3.4, outer: 2.3 };
    const positionOrbits = (time) => {
      const bounds = skillOrbit.getBoundingClientRect();
      const baseRadius = Math.min(bounds.width, bounds.height);
      orbitalSkills.forEach((skill) => {
        const orbit = skill.dataset.orbit;
        const radiusFactor = orbit === "inner" ? .15 : orbit === "middle" ? .23 : .3;
        const angle = (Number(skill.dataset.angle) + time * .001 * orbitSpeeds[orbit] + scrollOrbitShift) * Math.PI / 180;
        const x = bounds.width / 2 + Math.cos(angle) * baseRadius * radiusFactor;
        const y = bounds.height / 2 + Math.sin(angle) * baseRadius * radiusFactor * .72;
        const depth = Math.cos(angle) * (orbit === "inner" ? 65 : orbit === "middle" ? 115 : 175);
        skill.style.left = "0";
        skill.style.top = "0";
        skill.style.right = "auto";
        skill.style.bottom = "auto";
        skill.style.transform = `translate3d(${x}px,${y}px,${depth}px) translate(-50%,-50%)`;
      });
    };
    const renderOrbits = (time) => {
      if (!active || document.hidden) return;
      positionOrbits(time);
      orbitFrame = requestAnimationFrame(renderOrbits);
    };
    positionOrbits(0);
    const orbitObserver = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting && !reducedMotion;
      cancelAnimationFrame(orbitFrame);
      if (active) orbitFrame = requestAnimationFrame(renderOrbits);
    }, { threshold: .05 });
    orbitObserver.observe(skillOrbit);
    if (hasGsap) {
      ScrollTrigger.create({
        trigger: ".skills",
        start: "top bottom",
        end: "bottom top",
        onUpdate: (trigger) => { scrollOrbitShift = (trigger.progress - .5) * Math.PI * .72; }
      });
    }
  }

  window.addEventListener("load", () => {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }, { once: true });
})();
