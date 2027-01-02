/* ---------------------------------------------------------------
   FILL THESE IN BEFORE LAUNCH. Anything left empty shows as a
   placeholder on the page.
   --------------------------------------------------------------- */
const CONFIG = {
  whatsapp: "917087807796",   // RemindG WhatsApp Business number, digits with country code
  formUrl: "https://forms.gle/YgUAFAQZVSZcLK367",   // Google Form the on-site form sends to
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
    nav1: "About us", nav2: "Topics", nav3: "All alerts", navS: "Services", navHome: "Home",
    svH: "Our services", svLive: "Live", svSoon: "Coming soon", svMore: "See all services →", aboutMore: "Read more about us →",
    sv1: "Government dates and schemes on the topics you choose, on WhatsApp.", sv2: "Have a question? Send MADAD on WhatsApp.",
    sv3: "Human help with eligibility, documents and applications.", sv4: "Your application status and a reminder of the next step.",
    h1: "Govt schemes & last dates,|alerts & reminders in plain language,|on your WhatsApp, before it's too late",
    lead: "Free for a full year for the first 500 people. Only the topics you choose.",
    join: "Get free alerts on WhatsApp", joinNote: "WhatsApp opens with the message already typed. Just press Send.",
    langL: "Language:", formLink: "Rather not open WhatsApp? Fill the form here ↓",
    urgH: "Urgent alerts", latH: "Latest alerts", allA: "See all alerts", updL: "Last updated:",
    stepsH: "What happens after you join",
    st1t: "Send the message", st1: "Press the WhatsApp button. The message is already typed, just press Send. Or fill the form alongside.",
    st2t: "Save our number", st2: "Save 70878 07796 as “RemindG”, otherwise our messages will not reach you.",
    st3t: "Get the information", st3: "Updates on your topics and important notices, with a warning before the last date. Send STOP any time to end.",
    chT: "Only want general news?", chA: "Follow our WhatsApp Channel",
    fH: "Join with the form", fName: "Your name", fNum: "WhatsApp number (10 digits)", fLang: "Language",
    fArea: "Where do you live?", fSrc: "How did you hear about us? (optional)", fErr: "Please choose at least one topic.", fFail: "Could not send. Please press the WhatsApp button instead.",
    fTop: "Which topics do you want?", fT1: "Schemes and pensions", fT2: "Documents (Aadhaar, PAN, ration card)", fT3: "Voter list and SIR", fT4: "All important notices",
    fOk: "I agree to receive updates from RemindG on WhatsApp. My number will not be shared with anyone. I can reply STOP anytime to unsubscribe.", fSend: "Join", fDone: "Thank you! We will contact you on WhatsApp soon.", fSave: "Meanwhile, save our number 70878 07796 as “RemindG”.", fAgain: "Add someone else too",
    d4t: "Five questions, straight answers", d4: "What is new, who it is for, what to do, the last date and the official link.",
    back: "← RemindG home", allH: "All alerts", allLead: "Every report we have sent, newest first. Ones whose date has passed are shown faded at the bottom.",
    joinCta: "Get alerts like these on WhatsApp. Free for a year for the first 500 people.", closed: "Closed", details: "Official link",
    waMsg: "Hello RemindG, I want to join. Language: English",
    q1: "What is new?", a1: "Scholarship applications are open",
    q2: "Who does it matter to?", a2: "Eligible college students",
    q3: "What should you do?", a3: "Apply online on the NSP portal",
    q4: "What is the deadline?", q5: "Official government link",
    cap: "Every report answers these same five questions.",
    aboutH: "Who we are",
    motto: "Bringing holistic awareness, reliable alerts and timely assistance for citizens across the nation.",
    about1: "RemindG is a citizen initiative. Our aim is simple: nobody should miss a scheme, a new rule, a survey or an application deadline just because they never heard about it.",
    about2: "You choose the topics that matter to you. We follow the official sources, put the news in plain language and tell you while there is still time to act.",
    fq: "“I had a government form to fill. The first time I went, it hadn't opened yet. The second time, it had already closed. That's when I thought: someone should remind people of these dates. So I started RemindG.”",
    frole: "Founder of RemindG",
    fname: "Tejinder Singh",
    fcity: "Mohali",
    scope: "We currently cover the Central Government and the Punjab Government, along with announcements from your local area. Other states will follow.",
    doH: "What you get",
    d1t: "Alerts that matter to you", d1: "Schemes, documents, voter lists and other important government notices.",
    d2t: "A warning before the date", d2: "We remind you with “days left”, so the date is not missed.",
    d3t: "Three languages, plain words", d3: "In हिंदी, ਪੰਜਾਬੀ and English, without the official jargon.",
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
    pickH: "Which dates do you need to keep track of?", pickHint: "Pick a topic above to see its coming dates here.", pickNone: "No open dates right now. We will tell you as soon as one comes.", pickWa: "Get these on WhatsApp", waTopic: "Hello RemindG, I want to join. Topic: {t}. Language: English",
    tp_yojana: "Schemes and farming", tp_padhai: "Children's education", tp_paisa: "Bills, tax, money", tp_sehat: "Health and treatment", tp_kagaz: "Aadhaar and documents", tp_sab: "Everything",
    s1: "When was the last date for the form? Nobody remembers.", s2: "The right information, in time, straight on WhatsApp.", s3: "Remembering dates is no longer your job. It's RemindG's.", sNote: "Pictures are illustrative",
    safe1: "We never ask for an OTP, Aadhaar number or money.", safe2: "A private service, not a government one.",
    l1: "Who has to remember everyone's dates at home? You?", l2: "The government changes something every month. We sort out what matters to you.", l3: "No daily messages. Maybe just one a year, but one that matters to you.",
    shopH: "Our partner shops", shopLead: "You will find the RemindG QR at these shops. They help us bring correct information to people, free of cost.", shopMap: "See on Google Maps",
    trustH: "Why trust us",
    r1: "Information only from official sources, with the link in every report.",
    r2: "Your number is never given to anyone.",
    r3: "Stop any time: just send STOP.",
    footH: "Don't miss the next deadline.",
    waL: "WhatsApp number", mailL: "Email",
    legal: "RemindG is a citizen initiative, not a government website.",
    termsA: "Terms and Privacy Policy", termsH: "Terms and Privacy Policy",
    fTerms: "I also accept RemindG's", fTerms2: ".",
    waTerms: "By sending the message you accept our", waTerms2: "."
  },
  pa: {
    title: "RemindG | ਸਰਕਾਰੀ ਜਾਣਕਾਰੀ, ਸੌਖੀ ਭਾਸ਼ਾ, ਸਹੀ ਸਮੇਂ 'ਤੇ",
    skip: "ਸਿੱਧਾ ਜਾਣਕਾਰੀ 'ਤੇ ਜਾਓ",
    nav1: "ਸਾਡੇ ਬਾਰੇ", nav2: "ਵਿਸ਼ੇ", nav3: "ਸਾਰੇ ਅਲਰਟ", navS: "ਸੇਵਾਵਾਂ", navHome: "ਹੋਮ",
    svH: "ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ", svLive: "ਚਾਲੂ", svSoon: "ਜਲਦੀ", svMore: "ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਵੇਖੋ →", aboutMore: "ਸਾਡੇ ਬਾਰੇ ਪੂਰਾ ਪੜ੍ਹੋ →",
    sv1: "ਤੁਹਾਡੇ ਚੁਣੇ ਹੋਏ ਵਿਸ਼ਿਆਂ ਦੀਆਂ ਸਰਕਾਰੀ ਤਾਰੀਖ਼ਾਂ ਅਤੇ ਯੋਜਨਾਵਾਂ, WhatsApp 'ਤੇ।", sv2: "ਸਵਾਲ ਹੋਵੇ ਤਾਂ WhatsApp 'ਤੇ MADAD ਲਿਖ ਕੇ ਪੁੱਛੋ।",
    sv3: "ਯੋਗਤਾ, ਕਾਗ਼ਜ਼ ਅਤੇ ਅਰਜ਼ੀ ਭਰਨ ਵਿੱਚ ਇਨਸਾਨੀ ਮਦਦ।", sv4: "ਅਰਜ਼ੀ ਦੀ ਸਥਿਤੀ ਅਤੇ ਅਗਲੇ ਕਦਮ ਦੀ ਯਾਦ।",
    h1: "ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਤੇ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ਾਂ,|ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ ਅਲਰਟ ਤੇ ਰਿਮਾਈਂਡਰ,|ਤੁਹਾਡੇ WhatsApp 'ਤੇ, ਦੇਰ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ",
    lead: "ਪਹਿਲੇ 500 ਲੋਕਾਂ ਲਈ ਇੱਕ ਸਾਲ ਬਿਲਕੁਲ ਮੁਫ਼ਤ। ਸਿਰਫ਼ ਤੁਹਾਡੇ ਚੁਣੇ ਹੋਏ ਵਿਸ਼ਿਆਂ ਦੀ ਜਾਣਕਾਰੀ।",
    join: "WhatsApp 'ਤੇ ਮੁਫ਼ਤ ਅਲਰਟ ਪਾਓ", joinNote: "WhatsApp ਖੁੱਲ੍ਹੇਗਾ, ਸੁਨੇਹਾ ਪਹਿਲਾਂ ਤੋਂ ਲਿਖਿਆ ਹੋਵੇਗਾ। ਬੱਸ Send ਦਬਾਓ।",
    langL: "ਭਾਸ਼ਾ:", formLink: "WhatsApp ਨਹੀਂ ਖੋਲ੍ਹਣਾ? ਇੱਥੇ ਹੀ ਫ਼ਾਰਮ ਭਰੋ ↓",
    urgH: "ਜ਼ਰੂਰੀ ਅਲਰਟ", latH: "ਤਾਜ਼ਾ ਅਲਰਟ", allA: "ਸਾਰੇ ਅਲਰਟ ਵੇਖੋ", updL: "ਆਖ਼ਰੀ ਅੱਪਡੇਟ:",
    stepsH: "ਜੁੜਨ ਤੋਂ ਬਾਅਦ ਕੀ ਹੋਵੇਗਾ",
    st1t: "ਸੁਨੇਹਾ ਭੇਜੋ", st1: "WhatsApp ਬਟਨ ਦਬਾਓ। ਸੁਨੇਹਾ ਪਹਿਲਾਂ ਤੋਂ ਲਿਖਿਆ ਹੈ, ਬੱਸ Send ਦਬਾਓ। ਜਾਂ ਨਾਲ ਵਾਲਾ ਫ਼ਾਰਮ ਭਰੋ।",
    st2t: "ਸਾਡਾ ਨੰਬਰ ਸੇਵ ਕਰੋ", st2: "70878 07796 ਨੂੰ “RemindG” ਨਾਂ ਨਾਲ ਸੇਵ ਕਰੋ, ਤਾਂ ਹੀ ਸਾਡੇ ਸੁਨੇਹੇ ਤੁਹਾਡੇ ਤੱਕ ਪਹੁੰਚਣਗੇ।",
    st3t: "ਜਾਣਕਾਰੀ ਪਾਓ", st3: "ਤੁਹਾਡੇ ਵਿਸ਼ਿਆਂ ਅਤੇ ਜ਼ਰੂਰੀ ਸੂਚਨਾਵਾਂ ਦੀ ਜਾਣਕਾਰੀ, ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਤੋਂ ਪਹਿਲਾਂ ਚੇਤਾਵਨੀ ਦੇ ਨਾਲ। STOP ਲਿਖ ਕੇ ਕਦੇ ਵੀ ਬੰਦ ਕਰੋ।",
    chT: "ਸਿਰਫ਼ ਆਮ ਖ਼ਬਰਾਂ ਚਾਹੀਦੀਆਂ ਹਨ?", chA: "ਸਾਡਾ WhatsApp Channel ਫ਼ਾਲੋ ਕਰੋ",
    fH: "ਫ਼ਾਰਮ ਨਾਲ ਜੁੜੋ", fName: "ਤੁਹਾਡਾ ਨਾਂ", fNum: "WhatsApp ਨੰਬਰ (10 ਅੰਕ)", fLang: "ਭਾਸ਼ਾ",
    fArea: "ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ?", fSrc: "ਤੁਹਾਨੂੰ ਸਾਡੇ ਬਾਰੇ ਕਿਵੇਂ ਪਤਾ ਲੱਗਾ? (ਜ਼ਰੂਰੀ ਨਹੀਂ)", fErr: "ਕਿਰਪਾ ਕਰਕੇ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਵਿਸ਼ਾ ਚੁਣੋ।", fFail: "ਭੇਜ ਨਹੀਂ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ WhatsApp ਬਟਨ ਦਬਾਓ।",
    fTop: "ਕਿਹੜੇ ਵਿਸ਼ਿਆਂ ਦੀ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ?", fT1: "ਯੋਜਨਾਵਾਂ ਅਤੇ ਪੈਨਸ਼ਨ", fT2: "ਦਸਤਾਵੇਜ਼ (ਆਧਾਰ, PAN, ਰਾਸ਼ਨ ਕਾਰਡ)", fT3: "ਵੋਟਰ ਸੂਚੀ ਅਤੇ SIR", fT4: "ਸਾਰੀਆਂ ਜ਼ਰੂਰੀ ਸੂਚਨਾਵਾਂ",
    fOk: "ਮੈਂ RemindG ਤੋਂ WhatsApp 'ਤੇ ਸੂਚਨਾ ਲੈਣ ਲਈ ਸਹਿਮਤ ਹਾਂ। ਮੇਰਾ ਨੰਬਰ ਕਿਸੇ ਹੋਰ ਨੂੰ ਨਹੀਂ ਦਿੱਤਾ ਜਾਵੇਗਾ। ਮੈਂ ਕਦੇ ਵੀ STOP ਲਿਖ ਕੇ ਬੰਦ ਕਰ ਸਕਦਾ/ਸਕਦੀ ਹਾਂ।", fSend: "ਜੁੜੋ", fDone: "ਧੰਨਵਾਦ! ਅਸੀਂ ਜਲਦੀ WhatsApp 'ਤੇ ਸੰਪਰਕ ਕਰਾਂਗੇ।", fSave: "ਉਦੋਂ ਤੱਕ ਸਾਡਾ ਨੰਬਰ 70878 07796 “RemindG” ਨਾਂ ਨਾਲ ਸੇਵ ਕਰ ਲਓ।", fAgain: "ਕਿਸੇ ਹੋਰ ਨੂੰ ਵੀ ਜੋੜੋ",
    d4t: "ਪੰਜ ਸਵਾਲ, ਸਿੱਧੇ ਜਵਾਬ", d4: "ਨਵਾਂ ਕੀ ਹੈ, ਕਿਸ ਲਈ, ਕੀ ਕਰਨਾ ਹੈ, ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਅਤੇ ਸਰਕਾਰੀ ਲਿੰਕ।",
    back: "← RemindG ਹੋਮ", allH: "ਸਾਰੇ ਅਲਰਟ", allLead: "ਸਾਡੀ ਭੇਜੀ ਹਰ ਰਿਪੋਰਟ, ਸਭ ਤੋਂ ਨਵੀਂ ਸਭ ਤੋਂ ਉੱਪਰ। ਜਿਨ੍ਹਾਂ ਦੀ ਤਾਰੀਖ਼ ਲੰਘ ਗਈ, ਉਹ ਹੇਠਾਂ ਹਲਕੇ ਰੰਗ ਵਿੱਚ।",
    joinCta: "ਅਜਿਹੇ ਅਲਰਟ ਸਿੱਧੇ WhatsApp 'ਤੇ ਪਾਓ। ਪਹਿਲੇ 500 ਲੋਕਾਂ ਲਈ ਇੱਕ ਸਾਲ ਮੁਫ਼ਤ।", closed: "ਬੰਦ", details: "ਸਰਕਾਰੀ ਲਿੰਕ",
    waMsg: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ RemindG, ਮੈਂ ਜੁੜਨਾ ਹੈ। ਭਾਸ਼ਾ: ਪੰਜਾਬੀ",
    q1: "ਨਵਾਂ ਕੀ ਹੈ?", a1: "ਵਜ਼ੀਫ਼ੇ ਲਈ ਅਰਜ਼ੀਆਂ ਖੁੱਲ੍ਹੀਆਂ ਹਨ",
    q2: "ਕਿਸ ਲਈ ਹੈ?", a2: "ਕਾਲਜ ਵਿੱਚ ਪੜ੍ਹਦੇ ਯੋਗ ਵਿਦਿਆਰਥੀ",
    q3: "ਤੁਸੀਂ ਕੀ ਕਰਨਾ ਹੈ?", a3: "NSP ਪੋਰਟਲ 'ਤੇ ਆਨਲਾਈਨ ਅਰਜ਼ੀ ਦਿਓ",
    q4: "ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਕੀ ਹੈ?", q5: "ਸਰਕਾਰੀ ਲਿੰਕ",
    cap: "ਹਰ ਰਿਪੋਰਟ ਵਿੱਚ ਇਨ੍ਹਾਂ ਪੰਜ ਸਵਾਲਾਂ ਦੇ ਸਿੱਧੇ ਜਵਾਬ।",
    aboutH: "ਅਸੀਂ ਕੌਣ ਹਾਂ",
    motto: "ਦੇਸ਼ ਭਰ ਦੇ ਨਾਗਰਿਕਾਂ ਤੱਕ ਪੂਰੀ ਜਾਗਰੂਕਤਾ, ਭਰੋਸੇਯੋਗ ਅਲਰਟ ਅਤੇ ਸਮੇਂ ਸਿਰ ਸਹਾਇਤਾ ਪਹੁੰਚਾਉਣਾ।",
    about1: "RemindG ਇੱਕ ਨਾਗਰਿਕ ਪਹਿਲ ਹੈ। ਸਾਡਾ ਮਕਸਦ ਸਿੱਧਾ ਹੈ: ਕਿਸੇ ਯੋਜਨਾ, ਨਵੇਂ ਨਿਯਮ, ਸਰਵੇ ਜਾਂ ਅਰਜ਼ੀ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਸਿਰਫ਼ ਇਸ ਲਈ ਨਾ ਖੁੰਝੇ ਕਿ ਤੁਹਾਨੂੰ ਪਤਾ ਨਹੀਂ ਲੱਗਾ।",
    about2: "ਤੁਸੀਂ ਆਪਣੇ ਕੰਮ ਦੇ ਵਿਸ਼ੇ ਚੁਣਦੇ ਹੋ। ਅਸੀਂ ਸਰਕਾਰੀ ਸਰੋਤ ਵੇਖਦੇ ਹਾਂ, ਗੱਲ ਨੂੰ ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖਦੇ ਹਾਂ ਅਤੇ ਸਮਾਂ ਰਹਿੰਦੇ ਤੁਹਾਨੂੰ ਦੱਸਦੇ ਹਾਂ।",
    fq: "“ਇੱਕ ਸਰਕਾਰੀ ਫ਼ਾਰਮ ਭਰਨਾ ਸੀ। ਪਹਿਲੀ ਵਾਰ ਗਿਆ, ਤਾਂ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋਇਆ ਸੀ। ਦੂਜੀ ਵਾਰ ਗਿਆ, ਤਾਂ ਬੰਦ ਹੋ ਚੁੱਕਾ ਸੀ। ਫਿਰ ਸੋਚਿਆ, ਤਾਰੀਖ਼ ਯਾਦ ਕਰਵਾਉਣ ਵਾਲਾ ਕੋਈ ਤਾਂ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ਇਸ ਲਈ RemindG ਬਣਾਇਆ।”",
    frole: "RemindG ਦੀ ਸ਼ੁਰੂਆਤ ਕਰਨ ਵਾਲੇ",
    fname: "ਤੇਜਿੰਦਰ ਸਿੰਘ",
    fcity: "ਮੋਹਾਲੀ",
    scope: "ਹਾਲੇ ਕੇਂਦਰ ਸਰਕਾਰ ਅਤੇ ਪੰਜਾਬ ਸਰਕਾਰ ਦੀ ਜਾਣਕਾਰੀ, ਤੁਹਾਡੇ ਇਲਾਕੇ ਦੇ ਐਲਾਨਾਂ ਸਮੇਤ। ਅੱਗੇ ਹੋਰ ਰਾਜ ਵੀ ਜੁੜਨਗੇ।",
    doH: "ਤੁਹਾਨੂੰ ਕੀ ਮਿਲੇਗਾ",
    d1t: "ਤੁਹਾਡੇ ਕੰਮ ਦੇ ਅਲਰਟ", d1: "ਯੋਜਨਾਵਾਂ, ਦਸਤਾਵੇਜ਼, ਵੋਟਰ ਸੂਚੀ ਅਤੇ ਹੋਰ ਜ਼ਰੂਰੀ ਸਰਕਾਰੀ ਸੂਚਨਾਵਾਂ।",
    d2t: "ਤਾਰੀਖ਼ ਤੋਂ ਪਹਿਲਾਂ ਚੇਤਾਵਨੀ", d2: "“ਇੰਨੇ ਦਿਨ ਬਾਕੀ” ਨਾਲ ਯਾਦ ਕਰਵਾਉਂਦੇ ਹਾਂ, ਤਾਂ ਜੋ ਤਾਰੀਖ਼ ਨਾ ਖੁੰਝੇ।",
    d3t: "ਤਿੰਨ ਭਾਸ਼ਾਵਾਂ, ਸੌਖੇ ਸ਼ਬਦਾਂ ਵਿੱਚ", d3: "हिंदी, ਪੰਜਾਬੀ ਅਤੇ English ਵਿੱਚ, ਬਿਨਾਂ ਸਰਕਾਰੀ ਉਲਝਣ ਦੇ।",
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
    pickH: "ਤੁਹਾਨੂੰ ਕਿਸ ਦੀ ਤਾਰੀਖ਼ ਯਾਦ ਰੱਖਣੀ ਹੈ?", pickHint: "ਉੱਪਰ ਕੋਈ ਵਿਸ਼ਾ ਚੁਣੋ, ਉਸ ਦੀਆਂ ਆਉਣ ਵਾਲੀਆਂ ਤਾਰੀਖ਼ਾਂ ਇੱਥੇ ਦਿਸਣਗੀਆਂ।", pickNone: "ਹਾਲੇ ਕੋਈ ਤਾਰੀਖ਼ ਨਹੀਂ, ਆਉਂਦੇ ਹੀ ਦੱਸਾਂਗੇ।", pickWa: "ਇਹ ਜਾਣਕਾਰੀ WhatsApp 'ਤੇ ਪਾਓ", waTopic: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ RemindG, ਮੈਂ ਜੁੜਨਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ। ਵਿਸ਼ਾ: {t}। ਭਾਸ਼ਾ: ਪੰਜਾਬੀ",
    tp_yojana: "ਯੋਜਨਾਵਾਂ ਅਤੇ ਖੇਤੀ", tp_padhai: "ਬੱਚਿਆਂ ਦੀ ਪੜ੍ਹਾਈ", tp_paisa: "ਬਿੱਲ, ਟੈਕਸ, ਪੈਸਾ", tp_sehat: "ਸਿਹਤ ਅਤੇ ਇਲਾਜ", tp_kagaz: "ਆਧਾਰ ਅਤੇ ਕਾਗ਼ਜ਼ਾਤ", tp_sab: "ਸਭ ਕੁਝ",
    s1: "ਫ਼ਾਰਮ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਕਦੋਂ ਸੀ? ਕਿਸੇ ਨੂੰ ਯਾਦ ਨਹੀਂ।", s2: "ਸਹੀ ਜਾਣਕਾਰੀ, ਸਮੇਂ ਸਿਰ, ਸਿੱਧੀ WhatsApp 'ਤੇ।", s3: "ਹੁਣ ਤਾਰੀਖ਼ ਯਾਦ ਰੱਖਣਾ ਤੁਹਾਡਾ ਨਹੀਂ, RemindG ਦਾ ਕੰਮ ਹੈ।", sNote: "ਤਸਵੀਰਾਂ ਪ੍ਰਤੀਕਾਤਮਕ ਹਨ",
    safe1: "ਅਸੀਂ OTP, ਆਧਾਰ ਨੰਬਰ ਜਾਂ ਪੈਸੇ ਕਦੇ ਨਹੀਂ ਮੰਗਦੇ।", safe2: "ਨਿੱਜੀ ਸੇਵਾ, ਸਰਕਾਰੀ ਨਹੀਂ।",
    l1: "ਘਰ ਵਿੱਚ ਸਭ ਦੀਆਂ ਤਾਰੀਖ਼ਾਂ ਕਿਸ ਨੂੰ ਯਾਦ ਰੱਖਣੀਆਂ ਪੈਂਦੀਆਂ ਹਨ? ਤੁਹਾਨੂੰ?", l2: "ਸਰਕਾਰ ਹਰ ਮਹੀਨੇ ਕੁਝ ਨਾ ਕੁਝ ਬਦਲਦੀ ਹੈ। ਤੁਹਾਡੇ ਕੰਮ ਦਾ ਕੀ ਹੈ, ਅਸੀਂ ਛਾਂਟ ਕੇ ਦੱਸਦੇ ਹਾਂ।", l3: "ਰੋਜ਼ ਸੁਨੇਹੇ ਨਹੀਂ। ਸਾਲ ਵਿੱਚ ਇੱਕ ਹੀ ਆਵੇ, ਪਰ ਤੁਹਾਡੇ ਕੰਮ ਦਾ।",
    shopH: "ਸਾਡੀਆਂ ਸਾਥੀ ਦੁਕਾਨਾਂ", shopLead: "ਇਹਨਾਂ ਦੁਕਾਨਾਂ 'ਤੇ RemindG ਦਾ QR ਮਿਲਦਾ ਹੈ। ਇਹ ਦੁਕਾਨਾਂ ਮੁਫ਼ਤ ਵਿੱਚ ਲੋਕਾਂ ਤੱਕ ਸਹੀ ਜਾਣਕਾਰੀ ਪਹੁੰਚਾਉਣ ਵਿੱਚ ਸਾਡੀ ਮਦਦ ਕਰਦੀਆਂ ਹਨ।", shopMap: "Google Maps 'ਤੇ ਵੇਖੋ",
    trustH: "ਭਰੋਸਾ ਕਿਉਂ ਕਰੀਏ",
    r1: "ਸਿਰਫ਼ ਸਰਕਾਰੀ ਸਰੋਤਾਂ ਤੋਂ ਜਾਣਕਾਰੀ, ਹਰ ਰਿਪੋਰਟ ਵਿੱਚ ਲਿੰਕ।",
    r2: "ਤੁਹਾਡਾ ਨੰਬਰ ਕਿਸੇ ਨੂੰ ਨਹੀਂ ਦਿੱਤਾ ਜਾਂਦਾ।",
    r3: "ਕਦੇ ਵੀ ਬੰਦ ਕਰੋ: STOP ਲਿਖ ਕੇ ਭੇਜੋ।",
    footH: "ਅਗਲੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਨਾ ਖੁੰਝੇ।",
    waL: "WhatsApp ਨੰਬਰ", mailL: "ਈਮੇਲ",
    legal: "RemindG ਇੱਕ ਨਾਗਰਿਕ ਪਹਿਲ ਹੈ, ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਨਹੀਂ।",
    termsA: "ਸ਼ਰਤਾਂ ਅਤੇ ਨਿੱਜਤਾ ਨੀਤੀ", termsH: "ਸ਼ਰਤਾਂ ਅਤੇ ਨਿੱਜਤਾ ਨੀਤੀ",
    fTerms: "ਮੈਂ RemindG ਦੀਆਂ", fTerms2: " ਵੀ ਮੰਨਦਾ/ਮੰਨਦੀ ਹਾਂ।",
    waTerms: "ਸੁਨੇਹਾ ਭੇਜ ਕੇ ਤੁਸੀਂ ਸਾਡੀਆਂ", waTerms2: " ਮੰਨਦੇ ਹੋ।"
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

/* Report tags, same as the WhatsApp template */
const TAGS = {
  hi: { naya: "अलर्ट", update: "अपडेट", badhi: "अपडेट", chetavani: "चेतावनी", last: "आख़िरी मौक़ा" },
  pa: { naya: "ਅਲਰਟ", update: "ਅੱਪਡੇਟ", badhi: "ਅੱਪਡੇਟ", chetavani: "ਚੇਤਾਵਨੀ", last: "ਆਖ਼ਰੀ ਮੌਕਾ" },
  en: { naya: "Alert", update: "Update", badhi: "Update", chetavani: "Warning", last: "Last chance" }
};
/* 3 days or less left = "last chance", whatever the report's tag */
const tagOf = a => { const n = a.date ? daysTo(a.date) : null; return n !== null && n >= 0 && n <= 3 ? "last" : a.tag; };
/* The on-site form sends to the same Google Form (so the Sheet keeps working).
   If a question or option in the Google Form changes, change it here too.
   Option text must match the Google Form exactly. */
const GFORM = {
  url: "https://docs.google.com/forms/d/e/1FAIpQLSe1Vc5352Pih2KsFzTr_OyWWhF6u7nQrOKIC_yrNdBq8YQpGQ/formResponse",
  langQ: "entry.1107520266",
  hi: { pick: "हिंदी", okText: "मैं RemindG से WhatsApp पर सूचना पाने के लिए सहमत हूँ। मेरा नंबर किसी और को नहीं दिया जाएगा। मैं कभी भी STOP लिखकर बंद कर सकता/सकती हूँ।", page: "0,1", name: "entry.1572235835", phone: "entry.1344846803", topics: "entry.326934661", area: "entry.302595441", src: "entry.2015568835", ok: "entry.1903987637",
    opts: { topics: ["सरकारी योजनाएँ, सब्सिडी, पेंशन", "दस्तावेज़ (आधार, पैन, राशन कार्ड, DL)", "वोटर लिस्ट और चुनाव", "सब कुछ"],
      area: ["मोहाली (SAS नगर)", "चंडीगढ़", "पंचकूला", "पंजाब में कहीं और", "अन्य राज्य में"],
      src: ["दोस्त/रिश्तेदार", "WhatsApp ग्रुप", "Instagram", "YouTube", "Facebook", "पर्चा", "अन्य"] } },
  en: { pick: "English", okText: "I agree to receive updates from RemindG on WhatsApp. My number will not be shared with anyone. I can reply STOP anytime to unsubscribe.", page: "0,2", name: "entry.1861931762", phone: "entry.443911386", topics: "entry.816303519", area: "entry.539569480", src: "entry.1112832381", ok: "entry.809892183",
    opts: { topics: ["Government Schemes, Subsidies, Pensions", "Documents (Aadhaar, PAN, Ration Card, DL)", "Voter List and Elections", "Everything"],
      area: ["Mohali (SAS Nagar)", "Chandigarh", "Panchkula", "Elsewhere in Punjab", "Another State"],
      src: ["Friends/Family", "WhatsApp Group", "Instagram", "YouTube", "Facebook", "Pamphlet", "Other"] } },
  pa: { pick: "ਪੰਜਾਬੀ", okText: "ਮੈਂ RemindG ਤੋਂ WhatsApp 'ਤੇ ਸੂਚਨਾ ਲੈਣ ਲਈ ਸਹਿਮਤ ਹਾਂ। ਮੇਰਾ ਨੰਬਰ ਕਿਸੇ ਹੋਰ ਨੂੰ ਨਹੀਂ ਦਿੱਤਾ ਜਾਵੇਗਾ। ਮੈਂ ਕਦੇ ਵੀ STOP ਲਿਖ ਕੇ ਬੰਦ ਕਰ ਸਕਦਾ/ਸਕਦੀ ਹਾਂ।", page: "0,3", name: "entry.33723615", phone: "entry.956946350", topics: "entry.1755608736", area: "entry.200756963", src: "entry.1085303422", ok: "entry.1472901750",
    opts: { topics: ["ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ, ਸਬਸਿਡੀ, ਪੈਨਸ਼ਨ", "ਦਸਤਾਵੇਜ਼ (ਆਧਾਰ, ਪੈਨ, ਰਾਸ਼ਨ ਕਾਰਡ, DL)", "ਵੋਟਰ ਸੂਚੀ ਅਤੇ ਚੋਣਾਂ", "ਸਭ ਕੁਝ"],
      area: ["ਮੋਹਾਲੀ (SAS ਨਗਰ)", "ਚੰਡੀਗੜ੍ਹ", "ਪੰਚਕੂਲਾ", "ਪੰਜਾਬ ਵਿੱਚ ਕਿਤੇ ਹੋਰ", "ਹੋਰ ਰਾਜ ਵਿੱਚ"],
      src: ["ਦੋਸਤ/ਰਿਸ਼ਤੇਦਾਰ", "WhatsApp ਗਰੁੱਪ", "Instagram", "YouTube", "Facebook", "ਪਰਚਾ", "ਹੋਰ"] } }
};
const PICK = { hi: "चुनें", pa: "ਚੁਣੋ", en: "Choose" };

/* Show the form's options in the page language; keeps what was already chosen. */
function renderFormOpts(lang) {
  $$("[data-opts]").forEach(box => {
    const key = box.dataset.opts, list = GFORM[lang].opts[key];
    if (box.tagName === "SELECT") {
      const keep = box.value;
      const first = new Option(PICK[lang], "");
      box.replaceChildren(first, ...list.map((t, i) => new Option(t, String(i))));
      box.value = keep;
    } else {
      const keep = $$(`[name=${key}]:checked`).map(i => i.value);
      box.replaceChildren(...list.map((t, i) => {
        const l = document.createElement("label"), inp = document.createElement("input");
        l.className = "opt"; inp.type = "checkbox"; inp.name = key; inp.value = String(i);
        inp.checked = keep.length ? keep.includes(String(i)) : i === list.length - 1;
        l.append(inp, " " + t); return l;
      }));
    }
  });
}

const LAST = { hi: "आख़िरी तारीख़", pa: "ਆਖ਼ਰੀ ਤਾਰੀਖ਼", en: "Last date" };

/* Hindi is read from the page itself, so it is only written once. */
TEXT.hi = { title: document.title, urgH: "ज़रूरी अलर्ट", latH: "ताज़ा अलर्ट", closed: "बंद", details: "सरकारी लिंक",
  fFail: "भेज नहीं पाए। कृपया WhatsApp बटन दबाएँ।", pickNone: "अभी कोई तारीख़ नहीं, आते ही बताएँगे।", pickWa: "इसकी जानकारी WhatsApp पर पाएँ", waTopic: "नमस्ते RemindG, मुझे जुड़ना है। विषय: {t}। भाषा: हिंदी", shopMap: "Google Maps पर देखें", waMsg: "नमस्ते RemindG, मुझे जुड़ना है। भाषा: हिंदी" };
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
  /* pages written out in each language (terms.html): show the one for this language */
  $$("[data-doc]").forEach(d => { d.hidden = d.dataset.doc !== lang; if (!d.hidden && d.dataset.title) document.title = d.dataset.title; });
  const mainEl = document.querySelector("main[data-title-hi]");
  if (mainEl) document.title = mainEl.dataset["title" + lang[0].toUpperCase() + lang[1]];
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

  const share = document.getElementById("share");
  if (share) share.href = "https://wa.me/?text=" + encodeURIComponent(`${t.h1.replace(/\s*\|\s*/g, " ")}\n${CONFIG.site}/?lang=${lang}`);

  /* WhatsApp join: the message is typed for them, in the page's language */
  const wa = `https://wa.me/${CONFIG.whatsapp}?text=` + encodeURIComponent(t.waMsg);
  $$("[data-join]").forEach(a => { a.href = wa; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; });
  const radio = document.querySelector(`#signup input[name=lang][value=${lang}]`);
  if (radio) radio.checked = true;

  /* buttons that open WhatsApp with their own message (services, topics) */
  $$("[data-wa-text]").forEach(a => { a.href = `https://wa.me/${CONFIG.whatsapp}?text=` + encodeURIComponent(a.dataset.waText); a.target = "_blank"; a.rel = "noopener"; });
  renderAlerts(lang);
  renderDetail(lang);
  renderShops(lang);
  renderSlideAlert(lang);
  renderPick(lang);
  fitTitle();
  fitLines();
  if (document.getElementById("signup")) renderFormOpts(lang);
}

const fmtDate = (iso, lang) => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${MONTHS[lang][m - 1]} ${y}`; };

function alertItem(a, lang, full) {
  const d = DAYS[lang], n = a.date ? daysTo(a.date) : null, over = n !== null && n < 0;
  const li = document.createElement("li");
  li.className = "al" + (over ? " over" : "") + (a.tag === "chetavani" && !over ? " hot" : "");
  li.id = a.id;
  const tag = document.createElement("span");
  tag.className = "tag tag-" + tagOf(a);
  tag.textContent = over ? TEXT[lang].closed : TAGS[lang][tagOf(a)];
  const h = document.createElement(full ? "h2" : "h3");
  const link = document.createElement("a");
  link.href = "alert.html?id=" + a.id;
  link.textContent = a.title[lang];
  h.append(link);
  const meta = document.createElement("p");
  meta.className = "al-meta";
  if (a.date) {
    const b = document.createElement("b");
    b.textContent = fmtDate(a.date, lang);
    meta.append(LAST[lang] + " ", b);
    const left = document.createElement("span");
    left.className = "left";
    left.textContent = n > 0 ? `${n} ${d.left(n)}` : n === 0 ? d.today : d.over;
    meta.append(left);
  }
  if (full && typeof REPORTS !== "undefined" && REPORTS[a.id]) {
    /* strip: tag, title, date + "more" arrow; a tap opens the report card */
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "al-strip"; btn.setAttribute("aria-expanded", "false");
    const more = document.createElement("span");
    more.className = "al-more"; more.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    more.prepend(CARD[lang].more);
    const t = document.createElement("span"); t.className = "al-t"; t.textContent = a.title[lang];
    btn.append(tag, t, meta, more);
    btn.addEventListener("click", () => { openCard(a, lang); track("card-" + a.id); });
    li.append(btn);
    return li;
  }
  li.append(tag, h);
  if (full) {
    const p = document.createElement("p");
    p.className = "al-line"; p.textContent = a.line[lang];
    const src = document.createElement("p");
    src.className = "al-src";
    const s = document.createElement("a");
    s.href = a.url; s.target = "_blank"; s.rel = "noopener"; s.textContent = a.site;
    src.append(TEXT[lang].details + ": ", s);
    li.append(p, meta, src);
  } else li.append(meta);
  return li;
}

/* One card at a time, in a pop-up over the page */
function openCard(a, lang) {
  let dlg = document.getElementById("cardDlg");
  if (!dlg) {
    dlg = document.createElement("dialog"); dlg.id = "cardDlg"; dlg.className = "card-dlg";
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { if (location.hash) history.replaceState(null, "", location.pathname + location.search); });
    document.body.append(dlg);
  }
  const x = document.createElement("button");
  x.type = "button"; x.className = "dlg-x"; x.setAttribute("aria-label", CARD[lang].close); x.textContent = "×";
  x.addEventListener("click", () => dlg.close());
  const top = document.createElement("div"); top.className = "dlg-top";
  const tag = document.createElement("span"); tag.className = "tag tag-" + tagOf(a);
  const n = a.date ? daysTo(a.date) : null;
  tag.textContent = n !== null && n < 0 ? TEXT[lang].closed : TAGS[lang][tagOf(a)];
  top.append(tag, x);
  dlg.replaceChildren(top, reportCard(a, lang));
  dlg.dataset.id = a.id;
  const li = document.getElementById(a.id), cs = li && getComputedStyle(li);
  if (cs && cs.getPropertyValue("--tile")) { dlg.style.setProperty("--tile", cs.getPropertyValue("--tile")); dlg.style.setProperty("--tile-deep", cs.getPropertyValue("--tile-deep")); }
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  history.replaceState(null, "", "#" + a.id);
}

/* The report card: our WhatsApp template, read from the text in reports.js */
const CARD = {
  hi: { close: "बंद करें", more: "और", left: n => n === 0 ? "आज आख़िरी दिन" : `${n} दिन बाक़ी`, over: "यह तारीख़ निकल चुकी है।", how: "हमने कैसे जाँचा", page: "इस अलर्ट का लिंक", wa: "WhatsApp पर भेजें", priv: "यह एक निजी जानकारी सेवा है, सरकारी नहीं।" },
  pa: { close: "ਬੰਦ ਕਰੋ", more: "ਹੋਰ", left: n => n === 0 ? "ਅੱਜ ਆਖ਼ਰੀ ਦਿਨ" : `${n} ਦਿਨ ਬਾਕੀ`, over: "ਇਹ ਤਾਰੀਖ਼ ਲੰਘ ਚੁੱਕੀ ਹੈ।", how: "ਅਸੀਂ ਕਿਵੇਂ ਜਾਂਚਿਆ", page: "ਇਸ ਅਲਰਟ ਦਾ ਲਿੰਕ", wa: "WhatsApp 'ਤੇ ਭੇਜੋ", priv: "ਇਹ ਇੱਕ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਸੇਵਾ ਹੈ, ਸਰਕਾਰੀ ਨਹੀਂ।" },
  en: { close: "Close", more: "More", left: n => n === 0 ? "today is the last day" : `${n} ${n === 1 ? "day" : "days"} left`, over: "This date has passed.", how: "How we checked", page: "Link to this alert", wa: "Send on WhatsApp", priv: "This is a private information service, not a government one." }
};
const plain = t => t.replace(/[*_]/g, "").trim();
function parseReport(text) {
  const L = text.split("\n"), r = { head: plain(L[1] || ""), secs: [], date: "", link: "", src: [] };
  let cur = null;
  for (let i = 2; i < L.length; i++) {
    const ln = L[i].trim();
    if (!ln) { cur = null; continue; }
    if (/^(📌|👥|✅)/u.test(ln)) { cur = { ic: ln.slice(0, 2), h: plain(ln.replace(/^(📌|👥|✅)\s*/u, "")), lines: [] }; r.secs.push(cur); continue; }
    if (ln.startsWith("⏰")) { r.date = plain(ln.replace("⏰", "").replace(/\s*\(\[X\][^)]*\)/, "")); cur = null; continue; }
    if (ln.startsWith("🔗")) { r.link = plain(ln.replace("🔗", "")); cur = null; continue; }
    if (r.link && !cur) { r.src = plain(ln).split("|").map(x => x.trim()); continue; }
    if (cur) cur.lines.push(plain(ln));
  }
  return r;
}
function reportCard(a, lang) {
  const C = CARD[lang], r = parseReport(REPORTS[a.id][lang] || REPORTS[a.id].hi);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
  const card = el("div", "rcard");
  const n = a.date ? daysTo(a.date) : null;
  if (n !== null && n < 0) card.append(el("p", "rc-over", C.over));
  card.append(el("p", "rc-head", r.head));
  r.secs.forEach(sec => {
    const box = el("section", "rc-sec");
    box.append(el("h3", "", sec.ic + " " + sec.h));
    let list = null;
    sec.lines.forEach(t => {
      const m = t.match(/^(•|\d+\.)\s*(.*)$/u);
      if (m) {
        if (!list || list.tagName !== (m[1] === "•" ? "UL" : "OL")) { list = el(m[1] === "•" ? "ul" : "ol"); box.append(list); }
        list.append(el("li", "", m[2]));
      } else {
        list = null;
        box.append(el("p", /^⚠️/u.test(t) ? "rc-warn" : /^📎/u.test(t) ? "rc-need" : "", t));
      }
    });
    card.append(box);
  });
  if (r.date) {
    const p = el("p", "rc-date", "⏰ " + r.date);
    if (n !== null && n >= 0) p.append(" ", el("b", "", "(" + C.left(n) + ")"));
    card.append(p);
  }
  if (a.url) {
    const p = el("p", "rc-link"), l = el("a", "", a.site);
    l.href = a.url; l.target = "_blank"; l.rel = "noopener";
    p.append("🔗 " + (r.link.split(":")[0] || TEXT[lang].details) + ": ", l);
    card.append(p);
  }
  if (r.src.length) {
    const box = el("div", "rc-how");
    box.append(el("h4", "", C.how));
    r.src.forEach(t => box.append(el("p", "", t)));
    card.append(box);
  }
  const foot = el("p", "rc-foot");
  const url = location.origin + "/alerts.html#" + a.id;
  const wa = el("a", "rc-wa", C.wa);
  wa.href = "https://wa.me/?text=" + encodeURIComponent(r.head + "\n" + url);
  wa.target = "_blank"; wa.rel = "noopener";
  wa.addEventListener("click", () => track("card-share-" + a.id));
  foot.append(wa);
  card.append(foot, el("p", "rc-priv", C.priv));
  return card;
}

/* alert.html?id=R-003: one alert with its details. Optional field in alerts.js:
     more: { hi: ["paragraph", ...], pa: [...], en: [...] } */
const DETAIL = {
  hi: { all: "← सभी अलर्ट", sent: "हमने भेजा", src: "सरकारी सूचना", check: "आवेदन करने या पैसे भरने से पहले सरकारी लिंक ज़रूर देखें। तारीख़ बदले तो हम बताने की कोशिश करेंगे।", none: "यह अलर्ट नहीं मिला।" },
  pa: { all: "← ਸਾਰੇ ਅਲਰਟ", sent: "ਅਸੀਂ ਭੇਜਿਆ", src: "ਸਰਕਾਰੀ ਸੂਚਨਾ", check: "ਅਰਜ਼ੀ ਦੇਣ ਜਾਂ ਪੈਸੇ ਭਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸਰਕਾਰੀ ਲਿੰਕ ਜ਼ਰੂਰ ਵੇਖੋ। ਤਾਰੀਖ਼ ਬਦਲੇ ਤਾਂ ਅਸੀਂ ਦੱਸਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰਾਂਗੇ।", none: "ਇਹ ਅਲਰਟ ਨਹੀਂ ਮਿਲਿਆ।" },
  en: { all: "← All alerts", sent: "We sent it on", src: "Official notice", check: "Please check the official link before you apply or pay. If the date changes, we will try to tell you.", none: "This alert was not found." }
};
function renderDetail(lang) {
  const box = document.getElementById("detail");
  if (!box || typeof ALERTS === "undefined") return;
  const D = DETAIL[lang], id = new URLSearchParams(location.search).get("id");
  const a = ALERTS.find(x => x.id === id && !x.hide);
  document.getElementById("dAll").textContent = D.all;
  if (!a) { document.getElementById("dTitle").textContent = D.none; return; }
  const n = a.date ? daysTo(a.date) : null, over = n !== null && n < 0;
  const tag = document.getElementById("dTag");
  tag.className = "tag tag-" + tagOf(a); tag.textContent = over ? TEXT[lang].closed : TAGS[lang][tagOf(a)];
  document.getElementById("dTitle").textContent = a.title[lang];
  document.getElementById("dLine").textContent = a.line[lang];
  document.title = "RemindG | " + a.title[lang];
  const meta = document.getElementById("dMeta"), rows = [];
  if (a.date) {
    const d = DAYS[lang];
    rows.push([LAST[lang], fmtDate(a.date, lang), n > 0 ? `${n} ${d.left(n)}` : n === 0 ? d.today : d.over]);
  }
  rows.push([D.sent, fmtDate(a.sent, lang), ""]);
  meta.replaceChildren(...rows.map(([k, v, x]) => {
    const p = document.createElement("p"), b = document.createElement("b");
    b.textContent = v; p.append(k + ": ", b);
    if (x) { const s = document.createElement("span"); s.className = "left"; s.textContent = x; p.append(" ", s); }
    return p;
  }));
  const body = document.getElementById("dBody");
  if (typeof REPORTS !== "undefined" && REPORTS[a.id]) body.replaceChildren(reportCard(a, lang));
  else body.replaceChildren(...((a.more && a.more[lang]) || []).map(t => { const p = document.createElement("p"); p.textContent = t; return p; }));
  const src = document.getElementById("dSrc"), l = document.createElement("a");
  l.href = a.url; l.target = "_blank"; l.rel = "noopener"; l.textContent = a.site;
  src.replaceChildren(D.src + ": ", l);
  document.getElementById("dCheck").textContent = D.check;
}

function renderAlerts(lang) {
  if (typeof ALERTS === "undefined") return;
  $$("[data-updated]").forEach(el => { el.dateTime = ALERTS_UPDATED; el.textContent = fmtDate(ALERTS_UPDATED, lang); });
  const live = ALERTS.filter(a => !a.hide);
  const open = a => !a.date || daysTo(a.date) >= 0;
  const byNew = (x, y) => (y.pin === true) - (x.pin === true) || y.sent.localeCompare(x.sent);

  /* Home page: up to 4 open alerts. Pinned, then last-chance ones by nearest date, then newest. */
  const urgent = document.getElementById("urgent");
  if (urgent) {
    const hot = a => a.tag === "chetavani";
    const top = live.filter(open).sort((x, y) =>
      (y.pin === true) - (x.pin === true) || hot(y) - hot(x) ||
      (hot(x) ? x.date.localeCompare(y.date) : y.sent.localeCompare(x.sent))).slice(0, 4);
    urgent.replaceChildren(...top.map(a => alertItem(a, lang, false)));
    const h = document.querySelector("[data-i=urgH]");
    if (h) h.textContent = top.some(hot) ? TEXT[lang].urgH : TEXT[lang].latH;
  }
  /* alerts.html: everything, newest first, closed ones at the bottom */
  const all = document.getElementById("all");
  if (all) {
    const list = [...live.filter(open).sort(byNew), ...live.filter(a => !open(a)).sort(byNew)];
    all.replaceChildren(...list.map(a => alertItem(a, lang, true)));
    const dlg = document.getElementById("cardDlg");
    const want = dlg && dlg.open ? dlg.dataset.id : location.hash.slice(1);
    const hit = want && typeof REPORTS !== "undefined" && REPORTS[want] && live.find(a => a.id === want);
    if (hit) openCard(hit, lang);
  }
}

/* Partner shops (shops.js). The section shows only when there is at least one real shop. */
function renderShops(lang) {
  const box = document.getElementById("shops"), list = document.getElementById("shopList");
  if (!box || !list || typeof SHOPS === "undefined") return;
  const live = SHOPS.filter(x => !x.hide && x.name);
  box.hidden = !live.length;
  list.replaceChildren(...live.map(x => {
    const li = document.createElement("li"), h = document.createElement("h3"), p = document.createElement("p");
    h.textContent = x.name;
    p.textContent = [x.trade?.[lang] || x.trade?.hi, x.place].filter(Boolean).join(" · ");
    li.append(h, p);
    if (x.maps) {
      const a = document.createElement("a");
      a.href = x.maps; a.target = "_blank"; a.rel = "noopener";
      a.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-pin"/></svg>';
      a.append(TEXT[lang].shopMap);
      li.append(a);
    }
    return li;
  }));
}

/* Slide 2 shows the most urgent open alert, so it changes by itself when a date passes. */
function renderSlideAlert(lang) {
  const box = document.getElementById("slideAlert");
  if (!box || typeof ALERTS === "undefined") return;
  const open = ALERTS.filter(a => !a.hide && (!a.date || daysTo(a.date) >= 0));
  const hot = open.filter(a => a.tag === "chetavani" && a.date).sort((x, y) => x.date.localeCompare(y.date));
  const a = hot[0] || open.sort((x, y) => y.sent.localeCompare(x.sent))[0];
  box.hidden = !a;
  if (!a) return;
  const [tag, title, when] = box.children;
  tag.className = "tag tag-" + tagOf(a); tag.textContent = TAGS[lang][tagOf(a)];
  title.textContent = a.title[lang] || a.title.hi;
  when.textContent = a.date ? `${LAST[lang]}: ${fmtDate(a.date, lang)}` : "";
}

/* Topic picker: a tap shows that topic's open dates and a WhatsApp button that names the topic. */
let pickTopic = null;
function renderPick(lang) {
  const out = document.getElementById("pickOut");
  if (!out) return;
  $$("[data-topic]").forEach(b => b.setAttribute("aria-pressed", b.dataset.topic === pickTopic));
  if (!pickTopic) { out.replaceChildren(Object.assign(document.createElement("p"), { className: "pick-hint", textContent: TEXT[lang].pickHint })); return; }
  const t = TEXT[lang], list = (typeof ALERTS === "undefined" ? [] : ALERTS)
    .filter(a => !a.hide && (!a.date || daysTo(a.date) >= 0) && (pickTopic === "sab" || a.topic === pickTopic))
    .sort((x, y) => (x.date || "9").localeCompare(y.date || "9"));
  const parts = [];
  /* WhatsApp button and form link always sit in the same place, right under the topic buttons */
  const act = document.createElement("div");
  act.className = "pick-act";
  const wa = document.createElement("a");
  wa.className = "btn btn-orange";
  wa.href = `https://wa.me/${CONFIG.whatsapp}?text=` + encodeURIComponent(t.waTopic.replace("{t}", t["tp_" + pickTopic]));
  wa.target = "_blank"; wa.rel = "noopener";
  wa.innerHTML = '<svg class="ic ic-wa" aria-hidden="true"><use href="#i-wa"/></svg>';
  wa.append(t.pickWa);
  wa.addEventListener("click", () => track("tap-whatsapp-topic-" + pickTopic));
  const fl = Object.assign(document.createElement("a"), { className: "pick-form", href: "#join", textContent: t.formLink });
  fl.addEventListener("click", () => track("tap-formlink-topic-" + pickTopic));
  act.append(wa, fl);
  parts.push(act);
  /* Then at most three dates, and a link to the full list */
  if (list.length) {
    const ul = document.createElement("ul");
    ul.className = "urgent-list pick-list";
    ul.append(...list.slice(0, 3).map(a => alertItem(a, lang, false)));
    parts.push(ul);
    if (list.length > 3) {
      const all = Object.assign(document.createElement("a"), { className: "pick-all", href: "alerts.html", textContent: `${t.allA} (${list.length})` });
      parts.push(all);
    }
  } else parts.push(Object.assign(document.createElement("p"), { className: "pick-none", textContent: t.pickNone }));
  out.replaceChildren(...parts);
}
$$("[data-topic]").forEach(b => b.addEventListener("click", () => {
  pickTopic = b.dataset.topic;
  track("topic-" + pickTopic);
  renderPick(document.documentElement.lang);
}));

/* Main heading: one line per phrase, each sized so all lines end at the same width. */
function fitTitle() {
  const h1 = document.querySelector(".hero h1");
  if (!h1) return;
  /* Lines are split at "|" if the text has it; otherwise phrases end at commas and are joined into 3 lines */
  const raw = h1.dataset.raw && h1.textContent.replace(/\s+/g, "") === h1.dataset.flat ? h1.dataset.raw : h1.textContent;
  let parts;
  if (raw.includes("|")) parts = raw.split("|").map(p => p.trim()).filter(Boolean);
  else {
    const ph = raw.split(/(?<=,)\s*/).filter(Boolean);
    parts = ph.length > 3 ? [ph[0], ph.slice(1, -1).join(" "), ph[ph.length - 1]] : ph;
  }
  h1.dataset.raw = raw;
  h1.dataset.flat = parts.join("").replace(/\s+/g, "");
  h1.replaceChildren(...parts.map(p => Object.assign(document.createElement("span"), { className: "fit", textContent: p })));
  const spans = [...h1.children], max = h1.parentElement.clientWidth;
  /* Every line fills the full width, so the short first line comes out biggest and the long last line smallest */
  const w = spans.map(s => s.getBoundingClientRect().width);
  /* each line as wide as the column, but never bigger than the line above it and never huge */
  let prev = 1.7;
  spans.forEach((s, i) => { const f = Math.min(prev, (max - 2) / w[i]); s.style.fontSize = f + "em"; prev = f; });
}
addEventListener("resize", () => { clearTimeout(fitTitle.t); fitTitle.t = setTimeout(fitTitle, 200); });
document.fonts?.ready.then(fitTitle);
document.fonts?.addEventListener?.("loadingdone", fitTitle);
if ("ResizeObserver" in window && document.querySelector(".hero h1")) {
  let lastW = 0;
  new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w !== lastW) { lastW = w; fitTitle(); } }).observe(document.querySelector(".hero h1"));
}

/* Phones: keep a WhatsApp button at the bottom once the top one has scrolled away. */
const stick = document.getElementById("stick"), heroJoin = document.querySelector(".hero [data-join]");
if (stick && heroJoin && "IntersectionObserver" in window) {
  let heroSeen = true, joinSeen = false, pickSeen = false;
  const upd = () => { stick.hidden = heroSeen || joinSeen || pickSeen; };
  new IntersectionObserver(([e]) => { heroSeen = e.isIntersecting || e.boundingClientRect.top > 0; upd(); }).observe(heroJoin);
  const js = document.getElementById("join");
  if (js) new IntersectionObserver(([e]) => { joinSeen = e.isIntersecting; upd(); }).observe(js);
  const pk = document.getElementById("pickOut");
  if (pk) new IntersectionObserver(([e]) => { pickSeen = e.isIntersecting; upd(); }).observe(pk);
}

/* Contact details and links from CONFIG */
const waLink = CONFIG.whatsapp && `https://wa.me/${CONFIG.whatsapp}`;

/* On-site form: sends to the Google Form in the language the person picked. */
const form = document.getElementById("signup");
if (form) form.addEventListener("submit", async e => {
  e.preventDefault();
  const pageLang = document.documentElement.lang, err = form.querySelector(".ferr");
  const topics = $$("#signup [name=topics]:checked").map(i => +i.value);
  if (!topics.length) { err.textContent = TEXT[pageLang].fErr; err.hidden = false; return; }
  err.hidden = true;
  const L = form.elements.lang.value, g = GFORM[L], f = form.elements;
  const body = new URLSearchParams();
  body.append(GFORM.langQ, g.pick);
  body.append(g.name, f.name.value.trim());
  body.append(g.phone, f.phone.value.replace(/\D/g, "").slice(-10));
  topics.forEach(i => body.append(g.topics, g.opts.topics[i]));
  if (f.area && f.area.value !== "") body.append(g.area, g.opts.area[+f.area.value]);
  if (f.src && f.src.value !== "") body.append(g.src, g.opts.src[+f.src.value]);
  body.append(g.ok, g.okText);
  body.append("pageHistory", g.page);
  const btn = form.querySelector("button[type=submit]");
  btn.disabled = true;
  try {
    await fetch(GFORM.url, { method: "POST", mode: "no-cors", body });
    form.reset();
    renderFormOpts(pageLang);
    const radio = form.querySelector(`input[name=lang][value=${pageLang}]`);
    if (radio) radio.checked = true;
    form.hidden = true;
    track("form-sent");
    const done = document.getElementById("signupDone");
    done.hidden = false;
    done.focus?.();
  } catch {
    err.textContent = TEXT[pageLang].fFail; err.hidden = false;
  }
  btn.disabled = false;
});
const again = document.getElementById("signupAgain");
if (again) again.addEventListener("click", () => {
  document.getElementById("signupDone").hidden = true;
  form.hidden = false;
  form.elements.name.focus();
});

function linkInto(id, href, text) {
  const a = document.createElement("a");
  a.href = href; a.textContent = text;
  document.getElementById(id).replaceChildren(a);
}
if (waLink && document.getElementById("wa")) linkInto("wa", waLink, "+" + CONFIG.whatsapp.replace(/^91(\d{5})(\d{5})$/, "91 $1 $2"));
if (CONFIG.email && document.getElementById("mail")) linkInto("mail", "mailto:" + CONFIG.email, CONFIG.email);
$$("[data-social]").forEach(a => { if (CONFIG[a.dataset.social]) a.href = CONFIG[a.dataset.social]; });

/* Private counter (GoatCounter: no cookies, no names or numbers). Counts visits, taps and sticker scans.
   Sticker QR links look like remindg.com/?lang=hi&s=01 (s = shop number, 00 = sample sticker). */
const gcQueue = [];
let gcViewSent = false, firstLine = 0;
const params = new URLSearchParams(location.search);
let shop = /^\d{2}$/.test(params.get("s") ?? "") ? params.get("s") : null;
try { if (shop) sessionStorage.setItem("shop", shop); else shop = sessionStorage.getItem("shop"); } catch {}
function track(name) {
  gcQueue.push(name);
  if (shop && /^(tap|form)-/.test(name)) gcQueue.push(`qr-${shop}-${name}`);
  gcFlush();
}
function gcFlush() {
  const gc = window.goatcounter;
  if (!gc || typeof gc.count !== "function") return;
  try {
    if (!gcViewSent) { gcViewSent = true; gc.count({ path: location.pathname }); }
    while (gcQueue.length) gc.count({ path: gcQueue.shift(), event: true });
  } catch {}
}
document.getElementById("gcjs")?.addEventListener("load", gcFlush);

/* Three lines at the top of the home page: random order, the middle one is big,
   it moves on every 5 seconds, and tapping a faded line brings it to the middle. */
const lineBox = document.getElementById("lines");
let lineEls = [], lineDots = [], lineMid = 1, lineTimer = null;
function placeLines() {
  lineEls.forEach((el, i) => {
    const mid = i === lineMid;
    el.classList.toggle("mid", mid);
    el.style.order = (i - lineMid + 4) % 3;
    el.setAttribute("aria-current", mid ? "true" : "false");
    if (lineDots[i]) lineDots[i].classList.toggle("on", mid);
  });
}
function fitLines() {
  if (!lineBox || !lineEls.length) return;
  const keep = lineMid;
  lineBox.style.minHeight = "";
  let h = 0;
  for (let m = 0; m < 3; m++) { lineMid = m; placeLines(); h = Math.max(h, lineBox.offsetHeight); }
  lineMid = keep; placeLines();
  lineBox.style.minHeight = h + "px";
}
function showLine(i) {
  lineMid = i; placeLines();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    lineBox.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
}
function startLines() {
  clearInterval(lineTimer);
  lineTimer = setInterval(() => { if (!document.hidden) showLine((lineMid + 1) % 3); }, 5000);
}
if (lineBox) {
  lineEls = [...lineBox.children];
  for (let i = lineEls.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [lineEls[i], lineEls[j]] = [lineEls[j], lineEls[i]]; }
  firstLine = lineEls[1].dataset.n;
  const dots = document.createElement("div");
  dots.className = "line-dots"; dots.setAttribute("aria-hidden", "true");
  lineDots = lineEls.map(() => dots.appendChild(document.createElement("span")));
  lineBox.after(dots);
  lineEls.forEach((el, i) => el.addEventListener("click", () => {
    if (i === lineMid) return;
    track("line-tap-" + el.dataset.n);
    showLine(i); startLines();
  }));
  placeLines(); startLines();
  let rs; addEventListener("resize", () => { clearTimeout(rs); rs = setTimeout(fitLines, 200); });
  document.fonts?.ready.then(fitLines);
}

/* Picture slides at the top: 4 seconds each, dots to jump. */
const slideBox = document.getElementById("slides");
if (slideBox) {
  const sl = [...slideBox.querySelectorAll(".slide")], sd = [...slideBox.querySelectorAll(".slide-dots button")];
  let cur = 0, st;
  const go = n => { cur = n; sl.forEach((f, i) => f.classList.toggle("on", i === n)); sd.forEach((b, i) => b.classList.toggle("on", i === n)); };
  const run = () => { clearInterval(st); st = setInterval(() => { if (!document.hidden) go((cur + 1) % sl.length); }, 4000); };
  sd.forEach((b, i) => b.addEventListener("click", () => { go(i); run(); track("slide-tap-" + (i + 1)); }));
  run();
}

/* Language: link (?lang=pa) first, then last choice, then Hindi */
let saved = null;
try { saved = localStorage.getItem("lang"); } catch {}
const asked = new URLSearchParams(location.search).get("lang");
setLang([asked, saved].find(l => Object.hasOwn(TEXT, l ?? "")) || "hi");
$$("[data-lang]").forEach(b => b.addEventListener("click", () => {
  setLang(b.dataset.lang);
  try { localStorage.setItem("lang", b.dataset.lang); } catch {}
}));

/* What gets counted */
if (lineBox) track("line-first-" + firstLine);
if (/^\d{2}$/.test(params.get("s") ?? "")) {
  try { if (!sessionStorage.getItem("qrSeen")) { sessionStorage.setItem("qrSeen", "1"); gcQueue.push(`qr-${shop}-${params.get("lang") || "x"}`); } } catch {}
}
$$("[data-join]").forEach(a => a.addEventListener("click", () => track(firstLine ? `tap-whatsapp-line-${firstLine}` : "tap-whatsapp")));
$$("[data-wa-text]").forEach(a => a.addEventListener("click", () => track("tap-service-" + a.dataset.svc)));
const tapNames = { ".form-link": "tap-formlink", "#share": "tap-share", ".channel a": "tap-channel", ".all-link": "tap-all-alerts", ".shop-list a": "tap-shop-map" };
document.addEventListener("click", e => {
  for (const [sel, name] of Object.entries(tapNames)) if (e.target.closest(sel)) track(name);
  const lb = e.target.closest("[data-lang]"); if (lb) track("lang-" + lb.dataset.lang);
});
gcFlush();
