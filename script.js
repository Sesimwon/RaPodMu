(function () {
  const shots = [
    { src: "assets/screen_1.png", ko: "싱크 가사 — 노래에 맞춰 흐르는 가사", en: "Synced Lyrics — Real-time scrolling lyrics" },
    { src: "assets/screen_2.png", ko: "음악 플레이어 — 내 음악과 재생목록", en: "Music Player — Your library & playlists" },
    { src: "assets/screen_3.png", ko: "라디오 — 국내외 라디오 지역별 청취", en: "Radio — Local & global radio stations" },
    { src: "assets/screen_4.png", ko: "팟캐스트 — 구독 및 이어 듣기", en: "Podcasts — Subscribe & resume playback" },
    { src: "assets/screen_5.png", ko: "음향 — 18밴드 그래픽 이퀄라이저", en: "Sound — 18-Band Graphic Equalizer" }
  ];

  const i18n = {
    en: {
      nav_features: "Features",
      nav_screens: "Screenshots",
      nav_sound: "Sound & Pricing",
      nav_faq: "FAQ",
      nav_privacy: "Privacy Policy",
      hero_badge: "Android · Android Auto Ready",
      hero_title: 'Radio, Podcasts & Your Music<br /><span class="gradient-text">All in One App.</span>',
      hero_desc: "Switch seamlessly between live radio, subscribed podcasts, and your local hi-res music library—complete with real-time synced lyrics and an 18-band equalizer.",
      cta_play: "View on Google Play",
      cta_more: "Explore Features",
      pill_1: "No Sign-Up Required",
      pill_2: "18-Band Graphic EQ",
      pill_3: "Real-Time Synced Lyrics",
      pill_4: "One-Time Remove Ads",
      tab_lyrics: "Synced Lyrics",
      tab_music: "Music",
      tab_radio: "Radio",
      tab_podcast: "Podcasts",
      tab_eq: "18-Band EQ",
      feat_heading: "Everything You Need to Listen",
      feat_sub: "No more juggling separate apps. Every audio experience lives cleanly under one roof.",
      f_radio_t: "Global & Local Radio + Alarm",
      f_radio_d: "Explore Korean terrestrial & regional stations alongside worldwide music streams via Radio Browser.",
      f_radio_1: "Regional station browsing and instant favorites",
      f_radio_2: "Worldwide search (Radio Browser) & custom stream URLs",
      f_radio_3: "Wake up on schedule with your favorite radio channel",
      f_pod_t: "Podcasts & Smart Resume",
      f_pod_d: "Search, subscribe, and pick up every episode right where you left off.",
      f_pod_1: "Apple Podcasts public search & direct RSS feeds",
      f_pod_2: "Automatic per-episode playback position memory",
      f_pod_3: "0.75x–2.0x speed control · 15s back · 30s forward",
      f_music_t: "Local Music Player",
      f_music_d: "Fast, clean playback for your own audio files stored on your device.",
      f_music_1: "Plays MP3, FLAC, WAV, AAC, OGG, and OPUS",
      f_music_2: "Browse by song, album, artist, genre, folder & drag-to-sort playlists",
      f_music_3: "Gapless playback, smooth crossfade, and A-B loop repeat",
      f_lyrics_t: "Synced Lyrics & Built-In LRC Maker",
      f_lyrics_d: "Follow lyrics line-by-line, fine-tune timing to 0.1s, or tap along to create your own synced .lrc files.",
      f_lyrics_1: "Supports .lrc files, linked lyrics folder & embedded tags",
      f_lyrics_2: "On-demand LRCLIB search saved locally on your phone",
      f_lyrics_3: "Tap-to-sync LRC creator & 0.1s global or per-line timing shift",
      f_lyrics_4: "Live current lyric line on lock screen, notification & Android Auto",
      f_auto_t: "Android Auto & Everyday Comfort",
      f_auto_d: "Designed for smooth listening on the road and before sleep.",
      f_auto_1: "Browse favorites, radio, podcasts & music on Android Auto",
      f_auto_2: "Sleep timer (fixed duration or end of current track)",
      f_auto_3: "Skip silence · pitch-preserving speed · headset resume",
      scr_heading: "Clean, Focused Interface",
      scr_sub: "Click any screenshot to inspect up close. Supports both dark and light themes.",
      snd_heading: "Audiophile Engine, Honest Pricing",
      snd_sub: "Fine-tune your sound from everyday earbuds to external USB DACs while keeping your data on your device.",
      snd_card_t: "32-Bit Audio Pipeline & 18-Band EQ",
      snd_card_d: "Go beyond basic equalizers with a 18-band graphic EQ, preamp, custom presets, and optional effects for radio and podcasts too.",
      spec_bass: "Bass Boost · Stereo Widener · Reverb",
      price_t: "Free to Use · Optional One-Time Ad Removal",
      price_d: "Enjoy every audio feature for free with no account required. Want a completely banner-free screen? Remove ads permanently with a single purchase in Settings.",
      price_unit: "One-time purchase · No subscription · Auto-restores",
      priv_1: "No login, no account, and no developer data server",
      priv_2: "Listening history, playlists, lyrics & settings stay on your device",
      priv_3: "Processed securely via Google Play Billing with easy restore",
      faq_heading: "Frequently Asked Questions",
      q1: "Playback stops when the screen turns off. How do I fix it?",
      a1: "Aggressive battery optimization can pause background audio. Open <strong>Settings &gt; Background Playback</strong> inside RaPodMu and set battery usage to Unrestricted.",
      q2: "Is Remove Ads a monthly subscription?",
      a2: "No — it is a <strong>one-time permanent purchase</strong>. Reinstalling the app or switching phones restores your purchase automatically under the same Google account (or via Restore Purchases in Settings).",
      q3: "How does RaPodMu load song lyrics?",
      a3: "It checks in order: ① custom/imported lyrics, ② matching .lrc file next to the audio file, ③ your linked lyrics folder, and ④ embedded audio tags. Online LRCLIB search only runs when you tap Search Lyrics.",
      q4: "Which Android versions are supported?",
      a4: "RaPodMu runs on Android 8.0 (API 26) and up, including Android 16 and Android Auto. USB DAC bit-perfect output requires Android 14+ and a compatible DAC.",
      cta2_t: "Ready to Listen with RaPodMu?",
      cta2_d: "Radio, podcasts, and your personal music collection—unified in one crisp Android player.",
      cta2_btn: "Open on Google Play",
      footer_contact: "Contact",
      disclaimer: "* Copyright for radio broadcasts, podcasts, and lyrics belongs to their respective broadcasters and rights holders. RaPodMu is an independent player using public stream URLs and search APIs."
    }
  };

  // Save initial Korean strings
  const koStrings = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    koStrings[el.dataset.i18n] = el.innerHTML;
  });

  // Theme handling
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");
  const savedTheme = localStorage.getItem("rapodmu-theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "light" ? "🌙" : "☀️";
    localStorage.setItem("rapodmu-theme", theme);
  }
  applyTheme(savedTheme || (prefersLight ? "light" : "dark"));

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
  });

  // Language toggle
  let lang = localStorage.getItem("rapodmu-lang") || "ko";
  const langBtn = document.getElementById("langBtn");

  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang;
    langBtn.textContent = lang === "ko" ? "EN" : "한국어";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.innerHTML = lang === "en" && i18n.en[key] ? i18n.en[key] : koStrings[key];
    });
    localStorage.setItem("rapodmu-lang", lang);
  }
  if (lang === "en") applyLang("en");

  langBtn.addEventListener("click", () => applyLang(lang === "ko" ? "en" : "ko"));

  // Hero preview switcher
  let currentShot = 0;
  const heroImg = document.getElementById("heroImg");
  const stageTabs = document.querySelectorAll(".stage-tab");

  function selectShot(index) {
    currentShot = (index + shots.length) % shots.length;
    heroImg.style.opacity = "0.25";
    setTimeout(() => {
      heroImg.src = shots[currentShot].src;
      heroImg.alt = shots[currentShot][lang];
      heroImg.style.opacity = "1";
    }, 110);
    stageTabs.forEach((btn, i) => btn.classList.toggle("active", i === currentShot));
  }

  stageTabs.forEach((btn) => {
    btn.addEventListener("click", () => selectShot(Number(btn.dataset.shot)));
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbLabel = document.getElementById("lbLabel");
  let lbIndex = 0;

  function openLightbox(index) {
    lbIndex = (index + shots.length) % shots.length;
    lbImg.src = shots[lbIndex].src;
    lbImg.alt = shots[lbIndex][lang];
    lbLabel.textContent = `${lbIndex + 1} / ${shots.length} · ${shots[lbIndex][lang]}`;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.getElementById("heroStage").addEventListener("click", () => openLightbox(currentShot));
  document.querySelectorAll(".shot-card").forEach((card) => {
    card.addEventListener("click", () => openLightbox(Number(card.dataset.shot)));
  });
  document.getElementById("lbPrev").addEventListener("click", () => openLightbox(lbIndex - 1));
  document.getElementById("lbNext").addEventListener("click", () => openLightbox(lbIndex + 1));
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
  });

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    q.addEventListener("click", () => {
      const opening = !item.classList.contains("open");
      item.classList.toggle("open", opening);
      a.style.maxHeight = opening ? `${a.scrollHeight}px` : "0px";
    });
  });

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();
