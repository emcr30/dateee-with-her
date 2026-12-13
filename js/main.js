(function () {
  "use strict";

  var C = window.INVITACION || {};
  var $ = function (sel) { return document.querySelector(sel); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── 1. Rellenar los textos desde config.js ── */
  document.querySelectorAll("[data-field]").forEach(function (el) {
    var value = C[el.getAttribute("data-field")];
    if (typeof value === "string") el.textContent = value;
  });

  /* ── 2. Cambiar de pantalla ── */
  var current = $(".screen.is-active");

  function go(id) {
    var next = document.getElementById(id);
    if (!next || next === current) return;
    var prev = current;
    prev.classList.add("is-leaving");
    setTimeout(function () {
      prev.hidden = true;
      prev.classList.remove("is-active", "is-leaving");
      next.hidden = false;
      window.scrollTo(0, 0);
      // doble frame para que la transición arranque
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { next.classList.add("is-active"); });
      });
      current = next;
      onEnter(id);
    }, reduceMotion ? 0 : 380);
  }

  function onEnter(id) {
    if (id === "s-carta") {
      // el gatito curioso se asoma después de un ratito
      var hide = $(".cat-hide");
      hide.classList.remove("is-in");
      setTimeout(function () { hide.classList.add("is-in"); }, 3500);
      $("#t-pregunta").setAttribute("tabindex", "-1");
      $("#t-pregunta").focus({ preventScroll: true });
    }
    if (id === "s-si") confetti();
  }

  /* ── 3. Abrir el sobre ── */
  var envelope = $("#envelope");
  $("#open-btn").addEventListener("click", function () {
    if (envelope.classList.contains("is-open")) return;
    envelope.classList.add("is-open");
    $("#s-sobre").classList.add("is-opening");
    setTimeout(function () { go("s-carta"); }, reduceMotion ? 0 : 1300);
  });

  /* ── 4. Respuestas ── */
  $("#yes-btn").addEventListener("click", function () { go("s-si"); });
  $("#no-btn").addEventListener("click", function () { go("s-otro"); });
  $("#back-btn").addEventListener("click", function () { go("s-carta"); });

  /* ── 5. WhatsApp (solo si hay número) ── */
  var phone = String(C.whatsapp || "").replace(/\D/g, "");

  function waLink(text) {
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
  }

  if (phone) {
    var waYes = $("#wa-yes");
    waYes.href = waLink("¡Sí! Nos vemos el " + C.fecha + " 🐈💗");
    waYes.hidden = false;
    $("#wa-other").hidden = false;
  } else {
    $("#no-wa-note").hidden = false;
  }

  // "Ese día no puedo": le llega a Evelyn cuándo sí puede
  $("#other-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!phone) return;
    var date = $("#other-date").value;
    var note = $("#other-note").value.trim();
    var when = "";
    if (date) {
      var d = new Date(date + "T12:00:00");
      when = d.toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" }).replace(",", "");
    }
    var msg = "Ese día no puedo 😿";
    if (when && note) msg += " pero sí puedo el " + when + " (" + note + ") 🐾";
    else if (when) msg += " pero sí puedo el " + when + " 🐾";
    else if (note) msg += " pero sí puedo: " + note + " 🐾";
    else msg += " ¿lo conversamos?";
    window.location.href = waLink(msg); // en el celular abre la app de WhatsApp
  });

  /* ── 6. Guardar en el calendario (.ics) ── */
  if (C.calendarioInicio) {
    var toICS = function (s) { return s.replace(/[-:]/g, "") + (s.length === 16 ? "00" : ""); };
    var start = toICS(C.calendarioInicio);
    var end = toICS(C.calendarioFin || C.calendarioInicio);
    var ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//invitacion//ES",
      "BEGIN:VEVENT",
      "UID:" + start + "-cita@invitacion",
      "DTSTAMP:" + start,
      "DTSTART:" + start,
      "DTEND:" + end,
      "SUMMARY:" + (C.calendarioTitulo || "Nuestra cita"),
      "LOCATION:" + (C.plan || ""),
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    var ics_btn = $("#ics-btn");
    ics_btn.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
    ics_btn.hidden = false;
  }

  /* ── 7. Gatitos que responden al tocarlos ── */
  document.addEventListener("click", function (e) {
    var cat = e.target.closest(".cat[data-say]");
    if (!cat) return;
    cat.classList.remove("wiggle");
    void cat.offsetWidth; // reinicia la animación
    cat.classList.add("wiggle");

    var r = cat.getBoundingClientRect();
    var x = Math.min(Math.max(r.left + r.width / 2, 70), window.innerWidth - 70);

    var say = document.createElement("span");
    say.className = "say";
    say.textContent = cat.getAttribute("data-say");
    say.style.left = x + "px";
    say.style.top = Math.max(r.top - 34, 8) + "px";
    document.body.appendChild(say);
    setTimeout(function () { say.remove(); }, 1900);

    for (var i = 0; i < 3; i++) {
      var h = document.createElement("span");
      h.className = "pop-heart";
      h.textContent = "♥";
      h.style.left = (r.left + r.width / 2 - 6 + (i - 1) * 14) + "px";
      h.style.top = (r.top + r.height * 0.35) + "px";
      h.style.setProperty("--x", (i - 1) * 18 + "px");
      h.style.animationDelay = i * 0.08 + "s";
      document.body.appendChild(h);
      setTimeout(h.remove.bind(h), 1400);
    }
  });

  /* ── 8. Confeti delicado ── */
  function confetti() {
    if (reduceMotion) return;
    var box = $("#confetti");
    var colors = ["#b4cdeb", "#3c6aa8", "#d3d5f3", "#f3c3d0", "#8fb6e3", "#fff3c4"];
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 70; i++) {
      var p = document.createElement("i");
      if (i % 7 === 0) { p.className = "heart"; p.textContent = "♥"; p.style.color = (i % 2 ? "#cf2a3f" : "#f3a9bd"); }
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--x", (Math.random() * 120 - 60) + "px");
      p.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
      p.style.setProperty("--d", (2.6 + Math.random() * 2) + "s");
      p.style.setProperty("--delay", (Math.random() * 0.8) + "s");
      frag.appendChild(p);
    }
    box.appendChild(frag);
    setTimeout(function () { box.innerHTML = ""; }, 5600);
  }
})();
