/* ---------------------------------------------------------------
   ALERTS: the "Urgent alerts" box on the home page and the full
   list on alerts.html both read from here.

   To add an alert: copy one { ... } block, put it at the TOP of the
   list and change the text. Dates are YYYY-MM-DD.
     tag   : "naya" | "update" | "badhi" (deadline extended) | "chetavani"
     sent  : the day the report went out (newest shows first)
     date  : last date (leave "" if there is none)
     pin   : true keeps it at the top of both lists
     hide  : true takes it off the site without deleting it
   Alerts whose date has passed leave the home page by themselves and
   show as "closed" on alerts.html.
   --------------------------------------------------------------- */
const ALERTS_UPDATED = "2027-01-01";

const ALERTS = [
  {
    id: "R-005", topic: "yojana", tag: "chetavani", sent: "2026-12-25", date: "2026-12-29",
    url: "https://docs.pspcl.in/docs/cecommercial2620260930142515633.pdf", site: "pspcl.in",
    title: {
      hi: "किसान ट्यूबवेल: बिना मंज़ूरी का अतिरिक्त लोड नियमित कराएँ (PSPCL)",
      pa: "ਕਿਸਾਨ ਟਿਊਬਵੈੱਲ: ਬਿਨਾਂ ਮਨਜ਼ੂਰੀ ਵਾਲਾ ਵਾਧੂ ਲੋਡ ਨਿਯਮਤ ਕਰਵਾਓ (PSPCL)",
      en: "Farm tubewells: regularise unapproved extra load (PSPCL)"
    },
    line: {
      hi: "₹2,500 प्रति BHP, कोई जुर्माना या लोड सरचार्ज नहीं।",
      pa: "₹2,500 ਪ੍ਰਤੀ BHP, ਕੋਈ ਜੁਰਮਾਨਾ ਜਾਂ ਲੋਡ ਸਰਚਾਰਜ ਨਹੀਂ।",
      en: "₹2,500 per BHP, no penalty or load surcharge."
    }
  },
  {
    id: "R-001", topic: "padhai", tag: "chetavani", sent: "2026-12-25", date: "2026-12-31",
    url: "https://scholarships.gov.in", site: "scholarships.gov.in",
    title: {
      hi: "PM-USP छात्रवृत्ति (CSSS): नई अर्ज़ी",
      pa: "PM-USP ਵਜ਼ੀਫ਼ਾ (CSSS): ਨਵੀਂ ਅਰਜ਼ੀ",
      en: "PM-USP Scholarship (CSSS): fresh applications"
    },
    line: {
      hi: "योग्य छात्रों को ग्रेजुएशन में ₹12,000 हर साल।",
      pa: "ਯੋਗ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਗ੍ਰੈਜੂਏਸ਼ਨ ਦੌਰਾਨ ₹12,000 ਹਰ ਸਾਲ।",
      en: "₹12,000 a year for eligible students during graduation."
    }
  },
  {
    id: "R-004", topic: "paisa", tag: "chetavani", sent: "2026-12-25", date: "2026-12-31",
    url: "https://www.incometax.gov.in", site: "incometax.gov.in",
    title: {
      hi: "ITR छूट गई? लेट (belated) रिटर्न की आख़िरी तारीख़",
      pa: "ITR ਰਹਿ ਗਈ? ਲੇਟ (belated) ਰਿਟਰਨ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼",
      en: "Missed your ITR? Last date for a belated return"
    },
    line: {
      hi: "AY 2026-27 के लिए। लेट फ़ीस ₹1,000 या ₹5,000।",
      pa: "AY 2026-27 ਲਈ। ਲੇਟ ਫ਼ੀਸ ₹1,000 ਜਾਂ ₹5,000।",
      en: "For AY 2026-27. Late fee ₹1,000 or ₹5,000."
    }
  },
  {
    id: "R-007", topic: "kagaz", tag: "badhi", sent: "2026-12-25", date: "2027-12-31",
    url: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2357751&reg=48&lang=2", site: "pib.gov.in",
    title: {
      hi: "आधार ऐप से ईमेल अपडेट मुफ़्त",
      pa: "ਆਧਾਰ ਐਪ ਤੋਂ ਈਮੇਲ ਅੱਪਡੇਟ ਮੁਫ਼ਤ",
      en: "Free email update through the Aadhaar app"
    },
    line: {
      hi: "सिर्फ़ Aadhaar मोबाइल ऐप से, बिना फ़ीस।",
      pa: "ਸਿਰਫ਼ Aadhaar ਮੋਬਾਈਲ ਐਪ ਤੋਂ, ਬਿਨਾਂ ਫ਼ੀਸ।",
      en: "Only through the Aadhaar mobile app, no fee."
    }
  },
  {
    id: "R-006", topic: "paisa", tag: "badhi", sent: "2026-12-25", date: "2027-01-31",
    url: "https://egazette.gov.in/WriteReadData/2026/279178.pdf", site: "egazette.gov.in",
    title: {
      hi: "FAST-DS 2026: विदेशी संपत्ति की घोषणा (Form-1)",
      pa: "FAST-DS 2026: ਵਿਦੇਸ਼ੀ ਜਾਇਦਾਦ ਦਾ ਐਲਾਨ (Form-1)",
      en: "FAST-DS 2026: foreign asset declaration (Form-1)"
    },
    line: {
      hi: "सिर्फ़ विदेश में संपत्ति वाले टैक्सपेयर के लिए।",
      pa: "ਸਿਰਫ਼ ਵਿਦੇਸ਼ ਵਿੱਚ ਜਾਇਦਾਦ ਵਾਲੇ ਟੈਕਸਪੇਅਰ ਲਈ।",
      en: "Only for taxpayers with assets abroad."
    }
  },
  {
    id: "R-003", topic: "paisa", tag: "badhi", sent: "2026-12-25", date: "2027-02-11",
    url: "https://docs.pspcl.in/docs/cecommercial2620261224150621479.pdf", site: "pspcl.in",
    title: {
      hi: "बिजली बिल का पुराना बकाया: PSPCL OTS, ब्याज़ माफ़",
      pa: "ਬਿਜਲੀ ਬਿੱਲ ਦਾ ਪੁਰਾਣਾ ਬਕਾਇਆ: PSPCL OTS, ਵਿਆਜ ਮੁਆਫ਼",
      en: "Old electricity dues: PSPCL OTS, interest waived"
    },
    line: {
      hi: "घरेलू कनेक्शन। तारीख़ 29 दिसंबर से बढ़कर 11 फ़रवरी।",
      pa: "ਘਰੇਲੂ ਕੁਨੈਕਸ਼ਨ। ਤਾਰੀਖ਼ 29 ਦਸੰਬਰ ਤੋਂ ਵਧ ਕੇ 11 ਫ਼ਰਵਰੀ।",
      en: "Domestic connections. Date extended from 29 Dec to 11 Feb."
    },
    more: {
      hi: ["किसके लिए: घरेलू बिजली कनेक्शन वाले, जिनका पुराना बिल बाकी है।",
           "क्या मिलेगा: बकाये पर लगा पूरा लेट सरचार्ज और ब्याज़ माफ़। सिर्फ़ मूल रक़म भरनी होगी।",
           "क्या करें: अपने नज़दीकी PSPCL दफ़्तर से OTS के बारे में पूछें और आख़िरी तारीख़ से पहले बकाया भरें।",
           "तारीख़: पहले 29 दिसंबर 2026 थी। PSPCL के सर्कुलर 42/2026 से बढ़कर 11 फ़रवरी 2027 हो गई।"],
      pa: ["ਕਿਸ ਲਈ: ਘਰੇਲੂ ਬਿਜਲੀ ਕੁਨੈਕਸ਼ਨ ਵਾਲੇ, ਜਿਨ੍ਹਾਂ ਦਾ ਪੁਰਾਣਾ ਬਿੱਲ ਬਕਾਇਆ ਹੈ।",
           "ਕੀ ਮਿਲੇਗਾ: ਬਕਾਏ 'ਤੇ ਲੱਗਿਆ ਪੂਰਾ ਲੇਟ ਸਰਚਾਰਜ ਅਤੇ ਵਿਆਜ ਮੁਆਫ਼। ਸਿਰਫ਼ ਮੂਲ ਰਕਮ ਭਰਨੀ ਪਵੇਗੀ।",
           "ਕੀ ਕਰੀਏ: ਆਪਣੇ ਨੇੜਲੇ PSPCL ਦਫ਼ਤਰ ਤੋਂ OTS ਬਾਰੇ ਪੁੱਛੋ ਅਤੇ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਤੋਂ ਪਹਿਲਾਂ ਬਕਾਇਆ ਭਰੋ।",
           "ਤਾਰੀਖ਼: ਪਹਿਲਾਂ 29 ਦਸੰਬਰ 2026 ਸੀ। PSPCL ਦੇ ਸਰਕੂਲਰ 42/2026 ਨਾਲ ਵਧ ਕੇ 11 ਫ਼ਰਵਰੀ 2027 ਹੋ ਗਈ।"],
      en: ["Who it is for: domestic electricity connections with old unpaid bills.",
           "What you get: the full late surcharge and interest on the dues is waived. Only the principal has to be paid.",
           "What to do: ask your nearest PSPCL office about the OTS and pay the dues before the last date.",
           "Date: it was 29 December 2026. PSPCL circular 42/2026 extended it to 11 February 2027."]
    }
  },
  {
    id: "R-002", topic: "kagaz", tag: "update", sent: "2026-12-25", date: "2027-06-14",
    url: "https://uidai.gov.in/en/announcements", site: "uidai.gov.in",
    title: {
      hi: "आधार: दस्तावेज़ ऑनलाइन अपडेट मुफ़्त (myAadhaar)",
      pa: "ਆਧਾਰ: ਦਸਤਾਵੇਜ਼ ਆਨਲਾਈਨ ਅੱਪਡੇਟ ਮੁਫ਼ਤ (myAadhaar)",
      en: "Aadhaar: free online document update (myAadhaar)"
    },
    line: {
      hi: "पहचान और पते के दस्तावेज़, सिर्फ़ myAadhaar पोर्टल पर।",
      pa: "ਪਛਾਣ ਅਤੇ ਪਤੇ ਦੇ ਦਸਤਾਵੇਜ਼, ਸਿਰਫ਼ myAadhaar ਪੋਰਟਲ 'ਤੇ।",
      en: "Identity and address documents, only on the myAadhaar portal."
    }
  }
];
