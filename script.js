/* ---------------------------------------------------------------
   FILL THESE IN BEFORE LAUNCH. Anything left empty shows as a
   placeholder on the page.
   --------------------------------------------------------------- */
const CONFIG = {
  joinUrl: "https://forms.gle/YgUAFAQZVSZcLK367",         // sign-up form link, e.g. "https://forms.gle/..."
  whatsapp: "",        // digits with country code, e.g. "919876543210"
  email: "teamremindg@gmail.com",
  instagram: "https://www.instagram.com/teamremindg?gwpx=MWVhdHJ3OWU3bm95Zg==",       // full links
  youtube: "https://youtube.com/@teamremindg?si=k8BxviFyiSFUfqWM",
  facebook: "https://www.facebook.com/share/195xPpUzq7/",
  site: "https://remindg.com"
};

/* Hindi lives in index.html. English and Punjabi live here, under the same keys. */
const TEXT = {
  en: {
    title: "RemindG | Government updates, in plain language, on time",
    skip: "Skip to content",
    nav1: "About us", nav2: "Topics", nav3: "Latest updates",
    h1: "Government updates, in plain language, on time",
    lead: "Reliable information on government schemes and deadlines, straight to your WhatsApp. Completely free.",
    join: "Join on WhatsApp", joinNote: "One short form, takes 1 minute",
    q1: "What is new?", a1: "Scholarship applications are open",
    q2: "Who does it matter to?", a2: "Eligible college students",
    q3: "What should you do?", a3: "Apply online on the NSP portal",
    q4: "What is the deadline?", q5: "Official government link",
    cap: "Every report answers these same five questions.",
    aboutH: "Who we are",
    motto: "Bringing holistic awareness, reliable alerts and timely assistance for citizens across the nation.",
    about1: "RemindG is a citizen initiative. Our aim is simple: nobody should miss a scheme, a new rule, a survey or an application deadline just because they never heard about it.",
    about2: "You choose the topics that matter to you. We follow the official sources, put the news in plain language and tell you while there is still time to act.",
    scope: "We currently cover the Central Government and the Punjab Government, along with announcements from your local area. Other states will follow.",
    doH: "What we do",
    d1t: "Government schemes", d1: "Which schemes suit you, who qualifies and how to apply.",
    d2t: "Deadline alerts", d2: "We remind you before the date passes.",
    d3t: "Plain language", d3: "In हिंदी, ਪੰਜਾਬੀ and English, without the official jargon.",
    topH: "Topics we cover",
    t1: "Government schemes, subsidies and pensions",
    t2: "Aadhaar, PAN, ration card and other documents",
    t3: "Voter lists and election procedures",
    t4: "Census and SIR",
    t5: "Government applications and their deadlines",
    t6: "New government rules and orders",
    t7: "Citizen rights and government services",
    t8: "Local administration announcements",
    t9: "Other important current topics",
    newH: "Latest updates",
    s1t: "PM-USP Scholarship (CSSS)", s1: "₹12,000 a year for eligible students during graduation.",
    s2t: "Punjab voter list 2027: final list", s2: "The final list comes out on this day. Do check your name.",
    s3t: "Aadhaar: free online document update", s3: "Upload identity and address documents on myAadhaar at no charge.",
    last: "Last date", on: "Date",
    shareT: "Found this useful? Pass it on to family and neighbours.",
    share: "Share on WhatsApp",
    trustH: "Why trust us",
    r1: "Information only from official sources, with the link in every report.",
    r2: "Your number is never given to anyone.",
    r3: "Stop any time: just send STOP.",
    footH: "Don't miss the next deadline.",
    waL: "WhatsApp number", mailL: "Email",
    legal: "RemindG is a citizen initiative, not a government website."
  },
  pa: {
    title: "RemindG | ਸਰਕਾਰੀ ਜਾਣਕਾਰੀ, ਸੌਖੀ ਭਾਸ਼ਾ, ਸਹੀ ਸਮੇਂ 'ਤੇ",
    skip: "ਸਿੱਧਾ ਜਾਣਕਾਰੀ 'ਤੇ ਜਾਓ",
    nav1: "ਸਾਡੇ ਬਾਰੇ", nav2: "ਵਿਸ਼ੇ", nav3: "ਤਾਜ਼ਾ ਜਾਣਕਾਰੀ",
    h1: "ਸਰਕਾਰੀ ਜਾਣਕਾਰੀ, ਸੌਖੀ ਭਾਸ਼ਾ, ਸਹੀ ਸਮੇਂ 'ਤੇ",
    lead: "ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਅਤੇ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ਾਂ ਦੀ ਪੱਕੀ ਜਾਣਕਾਰੀ, ਸਿੱਧੀ ਤੁਹਾਡੇ WhatsApp 'ਤੇ। ਬਿਲਕੁਲ ਮੁਫ਼ਤ।",
    join: "WhatsApp 'ਤੇ ਜੁੜੋ", joinNote: "ਇੱਕ ਛੋਟਾ ਫ਼ਾਰਮ, 1 ਮਿੰਟ ਲੱਗੇਗਾ",
    q1: "ਨਵਾਂ ਕੀ ਹੈ?", a1: "ਵਜ਼ੀਫ਼ੇ ਲਈ ਅਰਜ਼ੀਆਂ ਖੁੱਲ੍ਹੀਆਂ ਹਨ",
    q2: "ਕਿਸ ਲਈ ਹੈ?", a2: "ਕਾਲਜ ਵਿੱਚ ਪੜ੍ਹਦੇ ਯੋਗ ਵਿਦਿਆਰਥੀ",
    q3: "ਤੁਸੀਂ ਕੀ ਕਰਨਾ ਹੈ?", a3: "NSP ਪੋਰਟਲ 'ਤੇ ਆਨਲਾਈਨ ਅਰਜ਼ੀ ਦਿਓ",
    q4: "ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਕੀ ਹੈ?", q5: "ਸਰਕਾਰੀ ਲਿੰਕ",
    cap: "ਹਰ ਰਿਪੋਰਟ ਵਿੱਚ ਇਨ੍ਹਾਂ ਪੰਜ ਸਵਾਲਾਂ ਦੇ ਸਿੱਧੇ ਜਵਾਬ।",
    aboutH: "ਅਸੀਂ ਕੌਣ ਹਾਂ",
    motto: "ਦੇਸ਼ ਭਰ ਦੇ ਨਾਗਰਿਕਾਂ ਤੱਕ ਪੂਰੀ ਜਾਗਰੂਕਤਾ, ਭਰੋਸੇਯੋਗ ਅਲਰਟ ਅਤੇ ਸਮੇਂ ਸਿਰ ਸਹਾਇਤਾ ਪਹੁੰਚਾਉਣਾ।",
    about1: "RemindG ਇੱਕ ਨਾਗਰਿਕ ਪਹਿਲ ਹੈ। ਸਾਡਾ ਮਕਸਦ ਸਿੱਧਾ ਹੈ: ਕਿਸੇ ਯੋਜਨਾ, ਨਵੇਂ ਨਿਯਮ, ਸਰਵੇ ਜਾਂ ਅਰਜ਼ੀ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਸਿਰਫ਼ ਇਸ ਲਈ ਨਾ ਖੁੰਝੇ ਕਿ ਤੁਹਾਨੂੰ ਪਤਾ ਨਹੀਂ ਲੱਗਾ।",
    about2: "ਤੁਸੀਂ ਆਪਣੇ ਕੰਮ ਦੇ ਵਿਸ਼ੇ ਚੁਣਦੇ ਹੋ। ਅਸੀਂ ਸਰਕਾਰੀ ਸਰੋਤ ਵੇਖਦੇ ਹਾਂ, ਗੱਲ ਨੂੰ ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖਦੇ ਹਾਂ ਅਤੇ ਸਮਾਂ ਰਹਿੰਦੇ ਤੁਹਾਨੂੰ ਦੱਸਦੇ ਹਾਂ।",
    scope: "ਹਾਲੇ ਕੇਂਦਰ ਸਰਕਾਰ ਅਤੇ ਪੰਜਾਬ ਸਰਕਾਰ ਦੀ ਜਾਣਕਾਰੀ, ਤੁਹਾਡੇ ਇਲਾਕੇ ਦੇ ਐਲਾਨਾਂ ਸਮੇਤ। ਅੱਗੇ ਹੋਰ ਰਾਜ ਵੀ ਜੁੜਨਗੇ।",
    doH: "ਅਸੀਂ ਕੀ ਕਰਦੇ ਹਾਂ",
    d1t: "ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ", d1: "ਕਿਹੜੀ ਯੋਜਨਾ ਤੁਹਾਡੇ ਕੰਮ ਦੀ ਹੈ, ਕਿਸ ਨੂੰ ਮਿਲੇਗੀ ਅਤੇ ਕਿਵੇਂ ਲਈਏ।",
    d2t: "ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਦੀ ਚੇਤਾਵਨੀ", d2: "ਤਾਰੀਖ਼ ਲੰਘਣ ਤੋਂ ਪਹਿਲਾਂ ਅਸੀਂ ਯਾਦ ਕਰਵਾ ਦਿੰਦੇ ਹਾਂ।",
    d3t: "ਸੌਖੀ ਭਾਸ਼ਾ", d3: "हिंदी, ਪੰਜਾਬੀ ਅਤੇ English ਵਿੱਚ, ਬਿਨਾਂ ਸਰਕਾਰੀ ਉਲਝਣ ਦੇ।",
    topH: "ਕਿਹੜੇ ਵਿਸ਼ਿਆਂ 'ਤੇ ਜਾਣਕਾਰੀ ਮਿਲੇਗੀ",
    t1: "ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ, ਸਬਸਿਡੀ ਅਤੇ ਪੈਨਸ਼ਨ",
    t2: "ਆਧਾਰ, PAN, ਰਾਸ਼ਨ ਕਾਰਡ ਅਤੇ ਹੋਰ ਦਸਤਾਵੇਜ਼",
    t3: "ਵੋਟਰ ਸੂਚੀ ਅਤੇ ਚੋਣਾਂ ਨਾਲ ਜੁੜੇ ਕੰਮ",
    t4: "ਜਨਗਣਨਾ ਅਤੇ SIR",
    t5: "ਸਰਕਾਰੀ ਅਰਜ਼ੀਆਂ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼",
    t6: "ਨਵੇਂ ਸਰਕਾਰੀ ਨਿਯਮ ਅਤੇ ਹੁਕਮ",
    t7: "ਨਾਗਰਿਕ ਅਧਿਕਾਰ ਅਤੇ ਸਰਕਾਰੀ ਸੇਵਾਵਾਂ",
    t8: "ਸਥਾਨਕ ਪ੍ਰਸ਼ਾਸਨ ਦੇ ਐਲਾਨ",
    t9: "ਹੋਰ ਜ਼ਰੂਰੀ ਅਤੇ ਤਾਜ਼ਾ ਵਿਸ਼ੇ",
    newH: "ਤਾਜ਼ਾ ਜਾਣਕਾਰੀ",
    s1t: "PM-USP ਵਜ਼ੀਫ਼ਾ (CSSS)", s1: "ਯੋਗ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਗ੍ਰੈਜੂਏਸ਼ਨ ਦੌਰਾਨ ₹12,000 ਹਰ ਸਾਲ।",
    s2t: "ਪੰਜਾਬ ਵੋਟਰ ਸੂਚੀ 2027: ਅੰਤਿਮ ਸੂਚੀ", s2: "ਇਸ ਦਿਨ ਅੰਤਿਮ ਸੂਚੀ ਆਵੇਗੀ। ਆਪਣਾ ਨਾਂ ਜ਼ਰੂਰ ਵੇਖੋ।",
    s3t: "ਆਧਾਰ: ਮੁਫ਼ਤ ਆਨਲਾਈਨ ਦਸਤਾਵੇਜ਼ ਅਪਡੇਟ", s3: "ਪਛਾਣ ਅਤੇ ਪਤੇ ਦੇ ਦਸਤਾਵੇਜ਼ myAadhaar 'ਤੇ ਬਿਨਾਂ ਫ਼ੀਸ ਅਪਲੋਡ ਕਰੋ।",
    last: "ਆਖ਼ਰੀ ਤਾਰੀਖ਼", on: "ਤਾਰੀਖ਼",
    shareT: "ਕੰਮ ਦੀ ਲੱਗੀ? ਪਰਿਵਾਰ ਅਤੇ ਗੁਆਂਢੀਆਂ ਨੂੰ ਅੱਗੇ ਭੇਜੋ।",
    share: "WhatsApp 'ਤੇ ਅੱਗੇ ਭੇਜੋ",
    trustH: "ਭਰੋਸਾ ਕਿਉਂ ਕਰੀਏ",
    r1: "ਸਿਰਫ਼ ਸਰਕਾਰੀ ਸਰੋਤਾਂ ਤੋਂ ਜਾਣਕਾਰੀ, ਹਰ ਰਿਪੋਰਟ ਵਿੱਚ ਲਿੰਕ।",
    r2: "ਤੁਹਾਡਾ ਨੰਬਰ ਕਿਸੇ ਨੂੰ ਨਹੀਂ ਦਿੱਤਾ ਜਾਂਦਾ।",
    r3: "ਕਦੇ ਵੀ ਬੰਦ ਕਰੋ: STOP ਲਿਖ ਕੇ ਭੇਜੋ।",
    footH: "ਅਗਲੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਨਾ ਖੁੰਝੇ।",
    waL: "WhatsApp ਨੰਬਰ", mailL: "ਈਮੇਲ",
    legal: "RemindG ਇੱਕ ਨਾਗਰਿਕ ਪਹਿਲ ਹੈ, ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਨਹੀਂ।"
  }
};

const MONTHS = {
  hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
  pa: ["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ", "ਜੂਨ", "ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ", "ਦਸੰਬਰ"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
};
const DAYS = {
  hi: { left: () => "दिन बाकी", today: "आज", over: "तारीख़ निकल गई" },
  pa: { left: () => "ਦਿਨ ਬਾਕੀ", today: "ਅੱਜ", over: "ਤਾਰੀਖ਼ ਲੰਘ ਗਈ" },
  en: { left: n => (n === 1 ? "day left" : "days left"), today: "Today", over: "Date passed" }
};

const $$ = s => [...document.querySelectorAll(s)];

/* Hindi is read from the page itself, so it is only written once. */
TEXT.hi = { title: document.title };
$$("[data-i]").forEach(el => { TEXT.hi[el.dataset.i] ??= el.textContent; });

/* Whole days from today (Indian time) to a YYYY-MM-DD date. */
function daysTo(date) {
  const today = new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);
  return Math.round((Date.parse(date) - Date.parse(today)) / 864e5);
}

function setLang(lang) {
  const t = TEXT[lang], d = DAYS[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  $$("[data-i]").forEach(el => { el.textContent = t[el.dataset.i]; });
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));

  $$("[data-date]").forEach(el => {
    const [y, m, day] = el.dateTime.split("-").map(Number);
    el.textContent = `${day} ${MONTHS[lang][m - 1]} ${y}`;
  });
  $$("[data-left]").forEach(el => {
    const n = daysTo(el.dataset.left);
    el.textContent = n > 0 ? `${n} ${d.left(n)}` : n === 0 ? d.today : d.over;
  });
  $$("[data-count]").forEach(el => {
    const n = daysTo(el.dataset.count), big = document.createElement("b");
    big.textContent = n > 0 ? n : n === 0 ? d.today : d.over;
    el.replaceChildren(big, n > 0 ? d.left(n) : "");
    el.className = "count" + (n < 0 ? " over" : n <= 15 ? " soon" : "");
  });

  document.getElementById("share").href =
    "https://wa.me/?text=" + encodeURIComponent(`${t.h1}\n${CONFIG.site}/?lang=${lang}`);
}

/* Contact details and links from CONFIG */
const waLink = CONFIG.whatsapp && `https://wa.me/${CONFIG.whatsapp}`;
const join = CONFIG.joinUrl || waLink;
if (join) $$("[data-join]").forEach(a => { a.href = join; a.hidden = false; });

function linkInto(id, href, text) {
  const a = document.createElement("a");
  a.href = href; a.textContent = text;
  document.getElementById(id).replaceChildren(a);
}
if (waLink) linkInto("wa", waLink, "+" + CONFIG.whatsapp.replace(/^91(\d{5})(\d{5})$/, "91 $1 $2"));
if (CONFIG.email) linkInto("mail", "mailto:" + CONFIG.email, CONFIG.email);
$$("[data-social]").forEach(a => { if (CONFIG[a.dataset.social]) a.href = CONFIG[a.dataset.social]; });

/* Language: link (?lang=pa) first, then last choice, then Hindi */
let saved = null;
try { saved = localStorage.getItem("lang"); } catch {}
const asked = new URLSearchParams(location.search).get("lang");
setLang([asked, saved].find(l => Object.hasOwn(TEXT, l ?? "")) || "hi");
$$("[data-lang]").forEach(b => b.addEventListener("click", () => {
  setLang(b.dataset.lang);
  try { localStorage.setItem("lang", b.dataset.lang); } catch {}
}));
