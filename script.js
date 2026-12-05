document.addEventListener("DOMContentLoaded", () => {
  // 1. Populate Content from WEDDING_CONFIG
  document.title = `Wedding Invitation | ${WEDDING_CONFIG.groom.shortName} & ${WEDDING_CONFIG.bride.shortName}`;
  document.getElementById("overlay-couple-names").textContent = `${WEDDING_CONFIG.groom.shortName} & ${WEDDING_CONFIG.bride.shortName}`;
  document.getElementById("overlay-date-text").textContent = WEDDING_CONFIG.weddingDate.displayDate;

  document.getElementById("groom-name").textContent = WEDDING_CONFIG.groom.fullName;
  document.getElementById("bride-name").textContent = WEDDING_CONFIG.bride.fullName;
  document.getElementById("wedding-day").textContent = WEDDING_CONFIG.weddingDate.dayOfWeek;
  document.getElementById("wedding-date-display").textContent = WEDDING_CONFIG.weddingDate.displayDate;

  document.getElementById("card-groom-name").textContent = WEDDING_CONFIG.groom.fullName;
  document.getElementById("groom-parents").textContent = WEDDING_CONFIG.groom.parents;
  document.getElementById("groom-address").textContent = WEDDING_CONFIG.groom.address;

  document.getElementById("card-bride-name").textContent = WEDDING_CONFIG.bride.fullName;
  document.getElementById("bride-parents").textContent = WEDDING_CONFIG.bride.parents;
  document.getElementById("bride-address").textContent = WEDDING_CONFIG.bride.address;

  document.getElementById("venue-name").textContent = WEDDING_CONFIG.venue.name;
  document.getElementById("venue-address").textContent = WEDDING_CONFIG.venue.address;
  document.getElementById("map-link").href = WEDDING_CONFIG.venue.googleMapsUrl;
  document.getElementById("map-iframe").src = WEDDING_CONFIG.venue.embedIframeUrl;
  document.getElementById("footer-names").textContent = `${WEDDING_CONFIG.groom.shortName} & ${WEDDING_CONFIG.bride.shortName}`;

  // Render Events
  const eventsContainer = document.getElementById("events-container");
  eventsContainer.innerHTML = WEDDING_CONFIG.events.map(ev => `
    <div class="event-card">
      <div class="event-icon">${ev.icon}</div>
      <h3>${ev.title}</h3>
      <p class="event-date">${ev.date}</p>
      <p class="event-time">${ev.time}</p>
      <p class="event-venue">${ev.venue}</p>
    </div>
  `).join("");

  // 2. Opening Overlay & Background Music
  const overlay = document.getElementById("welcome-overlay");
  const mainContent = document.getElementById("main-content");
  const openBtn = document.getElementById("open-invite-btn");
  const bgMusic = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");
  let isPlaying = false;

  openBtn.addEventListener("click", () => {
    overlay.classList.add("fade-out");
    mainContent.classList.add("visible");
    bgMusic.play().then(() => {
      isPlaying = true;
      musicBtn.classList.add("playing");
    }).catch(() => {});
  });

  musicBtn.addEventListener("click", () => {
    if (isPlaying) {
      bgMusic.pause();
      musicBtn.classList.remove("playing");
    } else {
      bgMusic.play();
      musicBtn.classList.add("playing");
    }
    isPlaying = !isPlaying;
  });

  // 3. Live Countdown Timer
  const targetTime = new Date(WEDDING_CONFIG.weddingDate.isoTarget).getTime();
  function updateCountdown() {
    const now = Date.now();
    const diff = targetTime - now;
    if (diff <= 0) {
      document.getElementById("countdown").innerHTML = "<p style='grid-column:1/-1;font-size:1.4rem;color:#fae39c;'>The Wedding Celebration Has Begun!</p>";
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = String(d).padStart(2, "0");
    document.getElementById("hours").textContent = String(h).padStart(2, "0");
    document.getElementById("minutes").textContent = String(m).padStart(2, "0");
    document.getElementById("seconds").textContent = String(s).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

 // 4. Downloadable Calendar Invite (.ics)
  document.getElementById("add-calendar-btn").addEventListener("click", () => {
    const startDate = new Date("2027-02-24T18:00:00"); // 24 Feb 2027, 6:00 PM
    const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000); // 4-hour event duration

    const formatICSDate = (date) => {
      const pad = (n) => String(n).padStart(2, "0");
      return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
    };

    const dtStart = formatICSDate(startDate);
    const dtEnd = formatICSDate(endDate);
    const dtStamp = formatICSDate(new Date());
    const title = `Wedding of ${WEDDING_CONFIG.groom.shortName} & ${WEDDING_CONFIG.bride.shortName}`;
    const location = `${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.address}`;

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wedding Invitation//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${dtStart}-${Date.now()}@weddinginvite`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${title}`,
      `LOCATION:${location}`,
      `DESCRIPTION:You are warmly invited to the wedding of ${WEDDING_CONFIG.groom.fullName} & ${WEDDING_CONFIG.bride.fullName}!`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${WEDDING_CONFIG.groom.shortName}-${WEDDING_CONFIG.bride.shortName}-Wedding.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

// 5. WhatsApp RSVP Submission
  document.getElementById("rsvp-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guest-name").value.trim();
    const status = document.getElementById("guest-attending").value;
    const count = Number(document.getElementById("guest-count").value);
    const msg = document.getElementById("guest-message").value.trim();

    const guestPhrase = count === 1 ? "I'll be coming solo" : `there will be ${count} of us joining in`;

    const rawText = status === "Joyfully Accepts"
      ? `So thrilled to hear the wonderful news—warmest congratulations to you both, and I’ll definitely be there to celebrate your big day! ` +
        `This is ${name}, and ${guestPhrase} for ${WEDDING_CONFIG.groom.shortName} & ${WEDDING_CONFIG.bride.shortName}'s wedding.` +
        (msg ? ` ${msg}` : "")
      : `Warmest congratulations to ${WEDDING_CONFIG.groom.shortName} & ${WEDDING_CONFIG.bride.shortName} on this wonderful news! ` +
        `This is ${name}—sadly I won't be able to make it in person, though my warmest wishes are with you both.` +
        (msg ? ` ${msg}` : "");

    const encodedText = encodeURIComponent(rawText);
    const cleanPhone = String(WEDDING_CONFIG.rsvpWhatsAppNumber).replace(/\D+/g, "");
    window.open(`https://wa.me/${cleanPhone}?text=${encodedText}`, "_blank");
  });

  // 6. Scroll Reveal Observer
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("active");
    });
  }, { threshold: 0.15 });
  reveals.forEach(el => observer.observe(el));

  // 7. Floating Golden Petals Canvas
  const canvas = document.getElementById("petals-canvas");
  const ctx = canvas.getContext("2d");
  let petals = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  for (let i = 0; i < 32; i++) {
    petals.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 4 + 2,
      speedY: Math.random() * 0.8 + 0.3,
      speedX: Math.random() * 0.6 - 0.3,
      alpha: Math.random() * 0.6 + 0.25
    });
  }

  function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 215, 142, ${p.alpha})`;
      ctx.fill();
      p.y += p.speedY;
      p.x += p.speedX;
      if (p.y > canvas.height) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(animatePetals);
  }
  animatePetals();
});
