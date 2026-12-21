(function () {
  function cleanAddress() {
    var path = window.location.pathname.replace(/\/index\.html$/i, "");
    window.history.replaceState(null, "", path + window.location.search);
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (!link) return;
    var href = link.getAttribute("href");
    if (!href || href.charAt(0) !== "#") return;
    var target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    cleanAddress();
  });

  window.addEventListener("load", function () {
    var id = window.location.hash.slice(1);
    var target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView();
    if (window.location.hash || /\/index\.html$/i.test(window.location.pathname)) cleanAddress();
  });
})();

(function () {
  var roles = ["UI/UX Designer", "Product Designer", "AI Designer", "Graphic Designer"];
  var roleEl = document.getElementById("role-text");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function typeRoles() {
    if (!roleEl) return;
    if (reduceMotion) {
      roleEl.textContent = roles[0];
      return;
    }

    var roleIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function tick() {
      var word = roles[roleIndex];
      if (!deleting) {
        charIndex += 1;
        roleEl.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) {
          deleting = true;
          window.setTimeout(tick, 1400);
          return;
        }
        window.setTimeout(tick, 78);
        return;
      }

      charIndex -= 1;
      roleEl.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(tick, 280);
        return;
      }
      window.setTimeout(tick, 42);
    }

    tick();
  }

  function revealOnScroll() {
    document.querySelectorAll(".project").forEach(function (project) {
      project.classList.remove("reveal");
    });

    var selectors = [
      ".hero-inner > *",
      ".eyebrow-row",
      ".section-head",
      ".project-media",
      ".project-copy",
      ".experience-intro",
      ".timeline > li",
      ".approach-intro > *",
      ".about-copy > *",
      ".portrait",
      ".contact-grid > *",
      ".footer-bar",
      ".case-side",
      ".case-hero > *",
      ".case article > section > *",
      ".case .contact-grid > *"
    ];

    document.querySelectorAll(selectors.join(",")).forEach(function (el) {
      if (el.closest(".site-header")) return;
      if (el.parentElement && el.parentElement.closest(".reveal")) return;
      el.classList.add("reveal");
    });

    document.querySelectorAll("main img").forEach(function (img) {
      if (img.closest(".reveal") || img.closest(".site-header") || img.closest(".hero-portrait")) return;
      var frame = img.closest("figure, .project-media, .device, .hero-board, .product-photo") || img;
      if (frame.closest(".reveal")) return;
      frame.classList.add("reveal");
    });

    document.querySelectorAll(".reveal").forEach(function (el) {
      var items = el.parentElement.querySelectorAll(":scope > .reveal");
      var index = Array.prototype.indexOf.call(items, el);
      if (index > 0) el.style.transitionDelay = Math.min(index, 5) * 90 + "ms";
    });

    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) {
        node.classList.add("is-in");
        node.style.transitionDelay = "0ms";
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  function navSpy() {
    var links = document.querySelectorAll("[data-nav]");
    var sections = [];
    links.forEach(function (link) {
      var id = link.getAttribute("href").replace("#", "");
      var section = document.getElementById(id);
      if (section) sections.push(section);
    });
    if (!sections.length) return;

    function setCurrent(id) {
      links.forEach(function (link) {
        var active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }

    function update() {
      var marker = Math.min(window.innerHeight * 0.35, 280);
      var ordered = Array.prototype.slice.call(sections).sort(function (a, b) {
        return a.getBoundingClientRect().top - b.getBoundingClientRect().top;
      });
      var current = ordered[0];
      ordered.forEach(function (section) {
        if (section.getBoundingClientRect().top <= marker) current = section;
      });
      setCurrent(current.id);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  function workTabs() {
    var tabs = document.querySelectorAll(".work-tab");
    var panels = document.querySelectorAll("[data-work-panel]");
    if (!tabs.length || !panels.length) return;

    function show(tab) {
      var id = tab.getAttribute("aria-controls");
      tabs.forEach(function (item) {
        var on = item === tab;
        item.classList.toggle("is-active", on);
        item.setAttribute("aria-selected", on ? "true" : "false");
        item.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (panel) {
        var on = panel.id === id;
        panel.hidden = !on;
        panel.classList.toggle("is-active", on);
        if (!on) return;
        panel.querySelectorAll(".reveal").forEach(function (el) {
          el.classList.remove("is-in");
        });
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            panel.querySelectorAll(".reveal").forEach(function (el, index) {
              el.style.transitionDelay = Math.min(index, 5) * 80 + "ms";
              el.classList.add("is-in");
            });
          });
        });
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        show(tab);
      });
      tab.addEventListener("keydown", function (event) {
        var next = index;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else return;
        event.preventDefault();
        tabs[next].focus();
        show(tabs[next]);
      });
    });
  }

  function graphicLightbox() {
    var dialog = document.getElementById("graphic-lightbox");
    if (!dialog) return;
    var image = dialog.querySelector("img");
    var caption = dialog.querySelector("figcaption");
    var close = dialog.querySelector(".lightbox-close");

    document.querySelectorAll(".graphic-open").forEach(function (button) {
      button.addEventListener("click", function () {
        var source = button.querySelector("img");
        var frame = button.querySelector(".graphic-frame");
        var title = button.getAttribute("data-title") || "";
        if (source && source.getAttribute("src")) {
          image.hidden = false;
          image.src = source.currentSrc || source.src;
          image.alt = source.alt || title;
          image.style.background = "";
        } else {
          image.hidden = true;
          image.removeAttribute("src");
          image.alt = "";
        }
        if (frame) {
          dialog.querySelector("figure").style.background = getComputedStyle(frame).backgroundColor;
        }
        caption.textContent = title;
        dialog.showModal();
      });
    });

    close.addEventListener("click", function () {
      dialog.close();
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  function portraitReveal() {
    var portrait = document.querySelector(".hero-portrait");
    if (!portrait) return;

    var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    var phone = window.matchMedia("(max-width: 767px)");
    var frame = 0;
    var point = null;

    function canReveal() {
      return finePointer.matches && !phone.matches && !reduceMotion;
    }

    function paint() {
      frame = 0;
      if (!point) return;
      portrait.style.setProperty("--reveal-x", point.x + "px");
      portrait.style.setProperty("--reveal-y", point.y + "px");
    }

    portrait.addEventListener("pointermove", function (event) {
      if (!canReveal() || event.pointerType === "touch") return;
      var rect = portrait.getBoundingClientRect();
      point = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      };
      portrait.style.setProperty("--reveal-x", point.x + "px");
      portrait.style.setProperty("--reveal-y", point.y + "px");
      portrait.classList.add("is-revealing");
      if (!frame) frame = window.requestAnimationFrame(paint);
    });

    portrait.addEventListener("pointerleave", function () {
      portrait.classList.remove("is-revealing");
      point = null;
    });

    function stop() {
      portrait.classList.remove("is-revealing");
      point = null;
    }

    finePointer.addEventListener("change", stop);
    phone.addEventListener("change", stop);
  }

  function aboutStack() {
    var stack = document.querySelector(".card-stack");
    if (!stack) return;

    stack.querySelectorAll("img").forEach(function (img) {
      function hideBroken() {
        if (img.complete && img.naturalWidth === 0) img.hidden = true;
      }
      img.addEventListener("error", function () {
        img.hidden = true;
      });
      hideBroken();
    });

    var busy = false;
    var pointerId = null;
    var active = null;
    var startX = 0;
    var startY = 0;

    function placeCards(skip) {
      var spot = 0;
      var cards = stack.querySelectorAll(".stack-card");
      for (var i = 0; i < cards.length; i++) {
        if (cards[i] === skip) continue;
        cards[i].dataset.place = String(spot);
        spot += 1;
      }
    }

    placeCards(null);

    function advance(card) {
      if (busy || !card) return;
      busy = true;
      var done = false;
      card.classList.remove("is-dragging");
      card.style.transform = "";
      card.classList.add("is-leaving");
      placeCards(card);

      function finish() {
        if (done) return;
        done = true;
        card.style.transition = "none";
        stack.appendChild(card);
        card.classList.remove("is-leaving");
        card.classList.remove("is-dragging");
        card.style.transform = "";
        placeCards(null);
        card.offsetWidth;
        card.style.transition = "";
        busy = false;
      }

      if (reduceMotion) {
        finish();
        return;
      }

      card.addEventListener("transitionend", function onEnd(event) {
        if (event.target !== card || event.propertyName !== "transform") return;
        card.removeEventListener("transitionend", onEnd);
        finish();
      });
      window.setTimeout(finish, 700);
    }

    stack.addEventListener("pointerdown", function (event) {
      if (busy || pointerId !== null) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      active = stack.querySelector(".stack-card");
      if (!active) return;
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      active.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", function (event) {
      if (pointerId === null || event.pointerId !== pointerId || !active) return;
      var dx = event.clientX - startX;
      if (Math.abs(dx) < 8) return;
      event.preventDefault();
      active.style.transform = "translateX(" + dx + "px) rotate(" + (-5 + dx / 30) + "deg)";
    }, { passive: false });

    window.addEventListener("pointerup", function (event) {
      if (pointerId === null || event.pointerId !== pointerId) return;
      var card = active;
      var dx = event.clientX - startX;
      var dy = event.clientY - startY;
      pointerId = null;
      active = null;
      if (!card) return;
      if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 0.6) {
        advance(card);
        return;
      }
      card.classList.remove("is-dragging");
      card.style.transform = "";
    });

    window.addEventListener("pointercancel", function (event) {
      if (pointerId === null || event.pointerId !== pointerId) return;
      if (active) {
        active.classList.remove("is-dragging");
        active.style.transform = "";
      }
      pointerId = null;
      active = null;
    });
  }

  function mobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var bar = document.querySelector(".header-bar");
    var nav = document.getElementById("site-nav");
    if (!toggle || !bar || !nav) return;

    function setOpen(open) {
      bar.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", function () {
      setOpen(!bar.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });
  }

  function hangThenDrop() {
    var section = document.querySelector(".approach--notes");
    if (!section) return;

    var shells = section.querySelectorAll(".note-shell");
    var feels = [
      { gravity: 5600, restitution: 0.42, spin: 22, tilt: -6, settle: 70, delay: 0, angle: -14, x: -10 },
      { gravity: 3000, restitution: 0.62, spin: -36, tilt: 10, settle: 46, delay: 120, angle: 11, x: 14 },
      { gravity: 5000, restitution: 0.28, spin: 12, tilt: -3, settle: 110, delay: 200, angle: -8, x: -6 },
      { gravity: 2400, restitution: 0.7, spin: -48, tilt: 12, settle: 38, delay: 70, angle: 15, x: 10 }
    ];

    function landingSpots() {
      var floor = section.getBoundingClientRect().bottom - 72;
      return Array.prototype.map.call(shells, function (shell) {
        var rect = shell.getBoundingClientRect();
        return Math.max(28, floor - rect.bottom);
      });
    }

    function parkCards(spots) {
      shells.forEach(function (shell, index) {
        var feel = feels[index];
        shell.style.translate = feel.x + "px " + Math.round(spots[index]) + "px";
        shell.style.rotate = feel.angle + "deg";
      });
    }

    function bounceCard(shell, distance, feel) {
      window.setTimeout(function () {
        var y = 0;
        var speed = 40;
        var angle = 0;
        var spin = feel.spin;
        var hits = 0;
        var settling = false;
        var last = performance.now();

        function frame(now) {
          var dt = Math.min(0.02, (now - last) / 1000);
          last = now;

          if (!settling) {
            speed += feel.gravity * dt;
            y += speed * dt;
            angle += spin * dt;
            if (y >= distance) {
              y = distance;
              hits += 1;
              speed = -Math.abs(speed) * feel.restitution;
              spin = -spin * 0.35 + feel.tilt;
              if (hits >= 5 || Math.abs(speed) < 90) settling = true;
            }
          } else {
            spin += (feel.angle - angle) * feel.settle * dt;
            spin *= Math.pow(0.04, dt);
            angle += spin * dt;
            speed += (distance - y) * 420 * dt;
            speed *= Math.pow(0.05, dt);
            y += speed * dt;
            if (Math.abs(feel.angle - angle) < 0.25 && Math.abs(spin) < 0.4 && Math.abs(distance - y) < 0.6 && Math.abs(speed) < 8) {
              shell.style.translate = feel.x + "px " + distance.toFixed(1) + "px";
              shell.style.rotate = feel.angle + "deg";
              return;
            }
          }

          var slide = feel.x * Math.min(1, y / Math.max(distance, 1));
          shell.style.translate = slide.toFixed(1) + "px " + y.toFixed(1) + "px";
          shell.style.rotate = angle.toFixed(2) + "deg";
          requestAnimationFrame(frame);
        }

        requestAnimationFrame(frame);
      }, feel.delay);
    }

    var phone = window.matchMedia("(max-width: 899px)");

    function clearDrop() {
      section.classList.remove("is-dropped");
      shells.forEach(function (shell) {
        shell.style.translate = "";
        shell.style.rotate = "";
      });
    }

    if (reduceMotion) {
      section.classList.add("is-hanging");
      if (!phone.matches) {
        section.classList.add("is-dropped");
        parkCards(landingSpots());
      }
      return;
    }

    var hanging = false;
    var dropped = false;

    function drop() {
      if (phone.matches || dropped) return;
      dropped = true;
      var spots = landingSpots();
      section.classList.add("is-dropped");
      shells.forEach(function (shell, index) {
        bounceCard(shell, spots[index], feels[index]);
      });
    }

    function update() {
      var rect = section.getBoundingClientRect();
      var vh = window.innerHeight;
      var visible = rect.top < vh * 0.82 && rect.bottom > 80;
      if (!visible) return;

      if (!hanging) {
        hanging = true;
        section.classList.add("is-hanging");
        if (!phone.matches && rect.top < vh * 0.55) window.setTimeout(drop, 700);
        return;
      }

      if (!phone.matches && rect.top < vh * 0.55) drop();
    }

    phone.addEventListener("change", function () {
      if (!phone.matches) return;
      dropped = false;
      clearDrop();
    });

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  typeRoles();
  revealOnScroll();
  hangThenDrop();
  navSpy();
  workTabs();
  graphicLightbox();
  portraitReveal();
  aboutStack();
  mobileNav();
})();
