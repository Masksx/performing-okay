/* =========================================================
   Performing Okay: A Social Media Murmuration
   Shared behavior: nav toggle, progress bar, reveal anims,
   feed reveal, intervention choices.
   No external libraries.
   ========================================================= */

(function () {
  "use strict";

  /* ----- Project flow order (drives progress bar) ----- */
  var FLOW = [
    "index.html",
    "feed.html",
    "analysis.html",
    "joker.html",
    "intervention.html",
    "games.html",
    "murmuration.html",
    "objectives.html",
    "recording.html",
    "collaborative-doc.html",
    "sources.html"
  ];

  function currentPage() {
    var path = window.location.pathname.split("/").pop();
    if (!path) return "index.html";
    return path;
  }

  /* ----- Mobile nav toggle ----- */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var links = document.querySelector(".nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }

  /* ----- Progress bar based on page order ----- */
  function initProgress() {
    var fill = document.querySelector(".progress-fill");
    var label = document.querySelector(".progress-label");
    if (!fill) return;
    var idx = FLOW.indexOf(currentPage());
    if (idx < 0) idx = 0;
    var step = idx + 1;
    var total = FLOW.length;
    var pct = Math.round((step / total) * 100);
    // animate after paint
    window.requestAnimationFrame(function () {
      window.setTimeout(function () { fill.style.width = pct + "%"; }, 60);
    });
    if (label) {
      label.textContent = "Project flow • Step " + step + " of " + total +
        " • " + pct + "% through the experience";
    }
  }

  /* ----- Reveal-on-scroll / on-load ----- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ----- FEED: "Reveal what changed" ----- */
  function initFeed() {
    var btn = document.getElementById("reveal-btn");
    var box = document.getElementById("reveal-box");
    if (!btn || !box) return;
    btn.addEventListener("click", function () {
      box.hidden = false;
      box.classList.add("in");
      btn.disabled = true;
      btn.textContent = "Revealed ✓";
      box.focus();
    });

    // gently animate the like counter on the performed-happy post
    var counter = document.getElementById("happy-likes");
    if (counter) {
      var target = 1284;
      var n = 0;
      var timer = window.setInterval(function () {
        n += Math.ceil((target - n) / 12);
        if (n >= target) { n = target; window.clearInterval(timer); }
        counter.textContent = n.toLocaleString();
      }, 70);
    }
  }

  /* ----- INTERVENTION choices ----- */
  function initIntervention() {
    var choices = document.querySelectorAll(".choice");
    var result = document.getElementById("result-card");
    if (!choices.length || !result) return;

    var DATA = {
      scroll: {
        type: "harm",
        verdict: "Spectator — reinforces harm",
        title: "Keep scrolling",
        text: "This keeps the bystander comfortable, but it leaves the main character alone. The spectator remains passive."
      },
      delete: {
        type: "harm",
        verdict: "Reinforces harm",
        title: "Tell them to delete it",
        text: "This may seem protective, but it reinforces the pressure to hide vulnerability."
      },
      joke: {
        type: "harm",
        verdict: "Reinforces harm",
        title: "Publicly make a joke",
        text: "This shifts discomfort away from the audience, but it can minimize the person’s pain."
      },
      private: {
        type: "care",
        verdict: "Spect-actor — interrupts harm",
        title: "Privately check in with care",
        text: "This is a stronger intervention. The bystander becomes a spect-actor by choosing care instead of silence."
      },
      support: {
        type: "care",
        verdict: "Spect-actor — interrupts harm",
        title: "Comment supportively and invite conversation",
        text: "This interrupts the public pattern. It shows others that vulnerability can be met with care rather than judgment."
      }
    };

    choices.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-choice");
        var d = DATA[key];
        if (!d) return;

        choices.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");

        result.className = "result-card " + d.type;
        result.innerHTML =
          '<span class="verdict">' + d.verdict + "</span>" +
          "<h3>" + d.title + "</h3>" +
          "<p>" + d.text + "</p>";
      });
    });
  }

  /* ----- init ----- */
  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initProgress();
    initReveal();
    initFeed();
    initIntervention();
  });
})();
