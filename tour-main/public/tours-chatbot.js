/*
 * One Land, Many Stories trip - Chatbot (free, no backend, no API)
 * Install: add this line before </body> on your site:
 *   <script src="/tours-chatbot.js"></script>
 * Edit the CONFIG block below to change tours, prices, FAQ.
 */
(function () {
  // ====== CONFIG ======
  const CONFIG = {
    businessName: "One Land, Many Stories trip",
    whatsapp: "212667855132",
    email: "onelandmanystoriestrip@gmail.com",
    address: "Marrakesh Derb Tizougarine rue Dar El Bacha, 40030",
    color: "#8B4513",
    siteUrl: "https://one-land-many-stories-trip.com",
    // Paste the Google Apps Script Web App URL here (see SETUP.md). Leave "" to use WhatsApp only.
    bookingEndpoint: "https://script.google.com/macros/s/AKfycbw9ETjlTXDJDnWV7qMqxOzPhdamncTf8yKGpsEiOj2-5uihU3pdXmYMjwqWLuGiANeP/exec",
    // AI answers (Vercel function /api/chat). Leave "" to disable AI and use the built-in answers only.
    aiEndpoint: "/api/chat",
    welcome: "Hello! 👋 Welcome to One Land, Many Stories trip. I can help with our tours, prices, and bookings. What would you like to know?",
    chips: ["Tours", "Prices", "Book a tour", "Hammam"],
    tours: [
      { name: "From North to South: 11-Day Moroccan Discovery", keys: ["11 day", "11-day", "north to south", "tangier"], time: "11 days / 10 nights, starts in Tangier", group: "1500 €", priv: "1500 €", desc: "A private journey from Tangier through Chefchaouen, Fes, the Sahara, Ait Ben Haddou, and Marrakech.", url: "/tours/ultimate-11-day-moroccan-discovery" },
      { name: "10-Day Moroccan Journey (Casablanca)", keys: ["casablanca", "10-day", "10 day"], time: "10 days / 9 nights, starts and ends in Casablanca", group: "800 €", priv: "1800 €", desc: "Through Chefchaouen, Fes, the Sahara, Todra Gorges, Ait Ben Haddou and Marrakech.", url: "/tours/casablanca-morocco-journey" },
      { name: "Explore Morocco in 10 Nights (Fes, Desert & Marrakech)", keys: ["10 nights", "fes desert", "from fes", "fes tour"], time: "11 days / 10 nights, starts in Fes", group: "1500 €", priv: "2000 €", desc: "From Fes through Chefchaouen, the Sahara, Dades Gorges, Ait Ben Haddou, and Marrakech.", url: "/tours/fes-desert-marrakech-10-nights" },
      { name: "Desert Chegaga (3 Days / 2 Nights)", keys: ["chegaga", "m'hamid", "mhamid"], time: "3 days / 2 nights, 7:00 AM start", group: "130 € / 80 €", priv: "660 €", desc: "Crosses Tizi n'Tichka, Agdz, Draa Valley, M'hamid and Foum Zguid, with guesthouse and desert camp stays with nomadic music.", url: "/tours/desert-chegaga" },
      { name: "Desert Merzouga (3 Days / 2 Nights)", keys: ["merzouga", "erg chebbi", "sahara", "dunes"], time: "3 days / 2 nights, 7:00 AM start", group: "130 € / 80 €", priv: "660 €", desc: "Through Dades Gorge, Todra Gorge and Erg Chebbi dunes, with camel trekking and an overnight desert camp.", url: "/tours/desert-merzouga" },
      { name: "Agafay Desert", keys: ["agafay", "quad", "camel", "sunset"], time: "Half / full day, 3:00 PM or 10:00 PM", group: "30 € – 55 €", priv: "90 € – 180 €", desc: "Choose a desert package with quad, camel, pool access, or dinner experiences.", url: "/tours/agafay-desert" },
      { name: "Palmeraie", keys: ["palmeraie", "palm grove", "buggy", "horse"], time: "Half day, 9:00 AM or 2:00 PM", group: "30 € – 60 €", priv: "50 € – 130 €", desc: "Palm Grove adventure with quad, camel, buggy, or horseback options.", url: "/tours/palmeraie" },
      { name: "Hot Air Balloon", keys: ["balloon", "montgolfiere", "mongolfiere", "hot air"], time: "Half day, 5:00 AM", group: "75 €", priv: "285 €", desc: "Sunrise flight over Palmeraie plains and Berber villages with Atlas views, plus a Berber breakfast.", url: "/tours/hot-air-balloon" },
      { name: "Ouzoud Waterfalls", keys: ["ouzoud", "waterfall", "cascade", "chalalat", "monkey"], time: "Full day, 8:00 AM", group: "20 €", priv: "155 €", desc: "3-hour scenic drive, guided hike along 110-meter cascades, wild monkeys, optional boat ride, and lunch with a view.", url: "/tours/ouzoud-waterfalls" },
      { name: "Ourika Valley", keys: ["ourika"], time: "Full day, 9:00 AM", group: "20 €", priv: "75 €", desc: "Berber houses, weekly local markets, hike to seven cascading waterfalls, and relax by the river.", url: "/tours/ourika-valley" },
      { name: "Essaouira", keys: ["essaouira", "sweira", "souira", "coast", "beach"], time: "Full day, 8:00 AM", group: "20 €", priv: "140 €", desc: "Coastal day trip with an argan oil cooperative, free time in the medina and ramparts, and seafood by the sea.", url: "/tours/essaouira" },
      { name: "Ouarzazate & Aït Ben Haddou", keys: ["ouarzazate", "ben haddou", "benhaddou", "kasbah", "tichka", "atlas studios", "cinema"], time: "Full day, 7:00 AM", group: "30 €", priv: "155 €", desc: "Scenic drive over Tizi n'Tichka Pass, guided tour of the UNESCO Kasbah Aït Ben Haddou, and Kasbah Taourirt or Cinema Studios.", url: "/tours/ouarzazate-ait-ben-haddou" },
      { name: "Imlil (Atlas Mountains)", keys: ["imlil", "toubkal", "atlas mountain", "hike", "hiking", "mule"], time: "Full day, 9:00 AM", group: "40 €", priv: "135 €", desc: "Berber village at the foot of Mount Toubkal, light hiking or mule riding, and a traditional family lunch.", url: "/tours/imlil" },
      { name: "Cooking Class", keys: ["cooking", "class", "tagine", "couscous", "cuisine"], time: "Half day, 10:00 AM", group: "40 €", priv: "75 €", desc: "Shop for ingredients at the market and cook tagine, couscous and mint tea with a local family.", url: "/tours/cooking-class" },
      { name: "Chez Ali Dinner Show", keys: ["chez ali", "dinner", "show", "folklore", "gnawa", "fantasia"], time: "Evening, 8:00 PM", group: "50 €", priv: "110 €", desc: "Moroccan dinner under traditional tents with folklore, Gnawa musicians, and horseback shows.", url: "/tours/chez-ali" },
      { name: "Private Local Expert Guide in Marrakech", keys: ["local guide", "city tour", "medina", "souk", "souks", "guide marrakech", "private guide"], time: "Half day or full day", group: null, priv: "Half day 60 € / Full day 120 €", desc: "Explore Marrakech with a born-and-raised multilingual local guide: the medina, souks and hidden gems.", url: "/tours/private-local-guide-marrakech" }
    ],
    hammam: {
      keys: ["hammam", "hamam", "spa", "massage", "gommage", "wellness", "argan", "ghassoul"],
      text: "Traditional Moroccan Hammam & Wellness:\n• Essential Hammam Experience: 200 MAD / 20 € (steam room, towels, scrub with kessa glove, black soap)\n• Rejuvenating Hammam & Massage: 330 MAD / 33 € (adds a Ghassoul clay mask and 30 min argan oil massage)\n• Full VIP Luxury Hammam: 550 MAD / 55 € (adds a black soap foam massage, 60 min argan oil massage and a refreshing drink)\n\nWant to book? Type \"book\"."
    },
    faq: [
      { keys: ["private or group", "private tour", "group tour", "difference", "private", "group"], a: "We offer both. Group tours are a cheaper way to meet other travelers, while private tours are customized to your interests and schedule. Each tour page shows both prices." },
      { keys: ["include", "included", "what's in", "whats in", "meals", "lunch"], a: "Packages typically include hotel/riad pickup and drop-off, transportation, experienced local guides, meals (lunch and/or dinner depending on the tour), and cultural visits. Overnight tours include desert camp accommodation. Exact details are on each tour page." },
      { keys: ["pickup", "pick up", "pick-up", "hotel", "riad", "transfer", "collect"], a: "We pick you up directly from your riad or hotel in Marrakech, with times that fit your plans." },
      { keys: ["best time", "when to visit", "weather", "hot", "season", "winter", "summer"], a: "The best time for desert tours is October to April, when temperatures are mild. June to August can be very hot. We operate year-round and adjust schedules to the weather. Early morning or sunset trips are the most comfortable." },
      { keys: ["family", "families", "kids", "child", "children", "baby", "enfant", "drari"], a: "Yes, our tours are family-friendly! We can adapt itineraries to your children's age and interests, and our guides are experienced with families." },
      { keys: ["advance", "how early", "how far", "last minute", "availability", "available"], a: "We recommend booking at least 48 hours in advance. Last-minute bookings may be possible depending on our schedule, so message us on WhatsApp for fast help." },
      { keys: ["pay", "payment", "deposit", "cancel", "cancellation", "refund", "paiement", "annulation"], a: "For payment and cancellation details, please message our team on WhatsApp and they will explain everything clearly." },
      { keys: ["language", "english", "french", "spanish", "arabic", "speak"], a: "Our local guides speak several languages. Tell us your preferred language when you book." },
      { keys: ["contact", "phone", "whatsapp", "email", "address", "location", "where are you", "office"], a: "__CONTACT__" },
      { keys: ["hello", "hi", "hey", "salam", "slm", "bonjour", "marhba", "mrhba", "ahlan"], a: "Hello! 😊 Ask me about our tours, prices, or hammam, or type \"book\" to make a reservation." }
    ],
    fallback: "I'm not sure about that one. You can ask about our tours, prices, hammam, pickup, or type \"book\". For anything else, our team will answer on WhatsApp."
  };
 
  // ====== LOGIC ======
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  // Short keywords (3 letters or less) must match whole words, so "hi" does not match "which".
  const has = (txt, keys) => keys.some((k) => {
    const n = norm(k);
    if (n.length <= 3) return new RegExp("\\b" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(txt);
    return txt.includes(n);
  });
  const wa = (msg) => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
  const waBtn = (text, msg, label) => ({ text, link: wa(msg), linkText: label || "Chat on WhatsApp 💬" });
 
  const priceLine = (t) => "• " + t.name + (t.group ? " | Group " + t.group : "") + " | Private " + t.priv;
  const toursList = () => "Our tours and activities (from Marrakech):\n" + CONFIG.tours.map((t) => "• " + t.name).join("\n") + "\n\nWe also offer a traditional hammam. Type a tour name for details, or \"prices\" for all prices.";
  const pricesList = () => "Prices (€):\n" + CONFIG.tours.map(priceLine).join("\n") + "\n\nHammam: from 200 MAD / 20 €.\nFinal price is confirmed with the team on WhatsApp.";
  const tourDetails = (t) => ({
    text: t.name + "\n" + t.desc + "\n⏱ " + t.time + (t.group ? "\n👥 Group: " + t.group : "") + "\n🔒 Private: " + t.priv + "\n\nWant to book it? Type \"book\".",
    link: CONFIG.siteUrl + t.url, linkText: "View full details 🔗"
  });
 
  // ---- booking flow ----
  let flow = null;
  const steps = ["tour", "type", "date", "people", "name", "contact", "hotel"];
  const ask = {
    tour: () => "Which tour would you like? Type its name (e.g. Agafay, Ouzoud, Merzouga, Hammam).",
    type: () => "Group or private?",
    date: () => "What date would you like? (e.g. 25 December)",
    people: () => "How many people?",
    name: () => "Your name?",
    contact: () => "Your WhatsApp number (with country code) or email, so we can confirm your booking?",
    hotel: () => "Which hotel/riad should we pick you up from? (or type \"none\")"
  };
 
  function startFlow(preTour) {
    flow = { i: 0, d: {} };
    if (preTour) { flow.d.tour = preTour; flow.i = 1; if (!preTour.group) { flow.d.type = "Private"; flow.i = 2; } }
    return "Great, let's make a booking request 📝 (type \"cancel\" to stop)\n\n" + ask[steps[flow.i]]();
  }
 
  function findTour(t) {
    if (has(t, CONFIG.hammam.keys)) return { name: "Hammam & Wellness", group: null, priv: "from 200 MAD / 20 €", hammam: true };
    return CONFIG.tours.find((x) => has(t, x.keys.concat([x.name])));
  }
 
  function handleFlow(text) {
    const t = norm(text);
    if (/^(cancel|stop|exit|quit|annuler|7bess)/.test(t)) { flow = null; return "No problem, booking cancelled. Type \"book\" anytime to start again."; }
    const s = steps[flow.i];
    if (s === "tour") {
      const f = findTour(t);
      if (!f) return "I couldn't find that tour. Try a name like Agafay, Ouzoud, Essaouira, Merzouga or Hammam. Type \"tours\" to see the list.";
      flow.d.tour = f;
      if (!f.group) { flow.d.type = f.hammam ? "Standard" : "Private"; flow.i++; }
    } else if (s === "type") {
      if (/priv/.test(t)) flow.d.type = "Private";
      else if (/group|share|shared/.test(t)) flow.d.type = "Group";
      else return "Please answer \"group\" or \"private\".";
    } else if (s === "people") {
      const n = parseInt(text.replace(/\D/g, ""), 10);
      if (!n || n < 1) return "Please type the number of people (e.g. 3).";
      flow.d.people = n;
    } else {
      flow.d[s] = text.trim();
    }
    flow.i++;
    if (flow.i < steps.length) return ask[steps[flow.i]]();
    const d = flow.d;
    const msg = "Hello! I'd like to book:\n- Tour: " + d.tour.name + "\n- Type: " + d.type + "\n- Date: " + d.date + "\n- People: " + d.people + "\n- Name: " + d.name + "\n- Contact: " + d.contact + "\n- Pickup hotel/riad: " + d.hotel;
    flow = null;
    saveBooking(d);
    const saved = !!CONFIG.bookingEndpoint;
    return waBtn(
      (saved ? "Perfect! ✅ Your request has been sent to our team. " : "Perfect! ✅ ") +
      "For the fastest reply, tap the button below to also send it on WhatsApp. We will confirm availability and the final price.",
      msg, "Send booking on WhatsApp 📲");
  }
 
  // Sends the booking to Google Apps Script (saves to Google Sheet + emails the team).
  function saveBooking(d) {
    if (!CONFIG.bookingEndpoint) return;
    const payload = {
      tour: d.tour.name, type: d.type, date: d.date, people: d.people,
      name: d.name, contact: d.contact, hotel: d.hotel, page: location.href
    };
    try {
      fetch(CONFIG.bookingEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      }).catch(function () {});
    } catch (e) { /* WhatsApp button still works */ }
  }
 
  // Built-in answers. Returns null when nothing matches.
  function rules(t) {
    if (/^(tours?|excursions?|activities|what do you offer|list)$/.test(t) || /what tours|which tours|your tours|all tours/.test(t)) return toursList();
    if (/price|prices|cost|how much|rates|tarif|prix|ch7al|taman|t2man|combien/.test(t) && !findTour(t)) return pricesList();
    const f = findTour(t);
    if (f) return f.hammam ? CONFIG.hammam.text : tourDetails(f);
    for (const q of CONFIG.faq) {
      if (has(t, q.keys)) {
        if (q.a === "__CONTACT__") return waBtn("Phone/WhatsApp: +212 667-855132\nEmail: " + CONFIG.email + "\nAddress: " + CONFIG.address, "Hello, I have a question about your tours");
        return q.a;
      }
    }
    return null;
  }
  const fallbackReply = () => waBtn(CONFIG.fallback, "Hello, I have a question about your tours");
 
  // Returns an answer, or { ai: true } when the AI should answer.
  function reply(text) {
    if (flow) return handleFlow(text);
    const t = norm(text);
    if (/\b(book|booking|reserve|reservation|reserver|7jez|hjez|7jz)\b/.test(t) || /book a tour/.test(t)) {
      return startFlow(findTour(t));
    }
    const words = t.split(/\s+/).filter(Boolean).length;
    // Longer, free-form questions go to the AI first (when enabled).
    if (CONFIG.aiEndpoint && words > 7) return { ai: true };
    const r = rules(t);
    if (r) return r;
    return CONFIG.aiEndpoint ? { ai: true } : fallbackReply();
  }
 
  // ---- AI ----
  const history = []; // last turns, sent to the AI for context
  function remember(role, content) {
    history.push({ role: role, content: String(content).slice(0, 600) });
    while (history.length > 12) history.shift();
  }
  async function askAI() {
    const r = await fetch(CONFIG.aiEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-8) })
    });
    if (!r.ok) throw new Error("ai " + r.status);
    const j = await r.json();
    let text = (j && j.reply ? String(j.reply) : "").trim();
    if (!text) throw new Error("empty");
    const wantsHuman = text.indexOf("[[WHATSAPP]]") !== -1;
    text = text.replace(/\[\[WHATSAPP\]\]/g, "").trim();
    return wantsHuman ? waBtn(text, "Hello, I have a question about your tours") : text;
  }
 
  // ====== UI ======
  const css = `
  #tc-btn{position:fixed;bottom:20px;right:20px;width:58px;height:58px;border-radius:50%;background:${CONFIG.color};color:#fff;border:none;font-size:26px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3);z-index:99999}
  #tc-box{position:fixed;bottom:90px;right:20px;width:350px;max-width:calc(100vw - 30px);height:500px;max-height:calc(100vh - 120px);background:#fff;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.25);display:none;flex-direction:column;overflow:hidden;z-index:99999;font-family:system-ui,sans-serif}
  #tc-box.open{display:flex}
  #tc-head{background:${CONFIG.color};color:#fff;padding:14px;font-weight:600;font-size:15px}
  #tc-msgs{flex:1;overflow-y:auto;padding:12px;background:#f7f7f8;display:flex;flex-direction:column;gap:8px}
  .tc-m{max-width:88%;padding:9px 12px;border-radius:12px;font-size:14px;line-height:1.4;white-space:pre-wrap;color:#222}
  .tc-bot{background:#fff;align-self:flex-start;border:1px solid #e5e5e5}
  .tc-user{background:${CONFIG.color};color:#fff;align-self:flex-end}
  .tc-link{display:inline-block;margin-top:8px;background:#25d366;color:#fff!important;padding:8px 12px;border-radius:8px;text-decoration:none;font-weight:600}
  #tc-chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px;background:#f7f7f8;border-top:1px solid #eee}
  .tc-chip{border:1px solid ${CONFIG.color};color:${CONFIG.color};background:#fff;border-radius:16px;padding:5px 11px;font-size:13px;cursor:pointer}
  #tc-form{display:flex;border-top:1px solid #e5e5e5}
  #tc-in{flex:1;border:none;padding:12px;font-size:14px;outline:none}
  #tc-send{border:none;background:${CONFIG.color};color:#fff;padding:0 16px;cursor:pointer;font-size:16px}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
 
  const btn = document.createElement("button");
  btn.id = "tc-btn"; btn.textContent = "💬"; btn.setAttribute("aria-label", "Open chat");
  const box = document.createElement("div");
  box.id = "tc-box";
  box.innerHTML = '<div id="tc-head">' + CONFIG.businessName + '</div><div id="tc-msgs"></div><div id="tc-chips"></div><form id="tc-form"><input id="tc-in" placeholder="Type your question..." autocomplete="off"><button id="tc-send" type="submit" aria-label="Send">➤</button></form>';
  document.body.appendChild(btn);
  document.body.appendChild(box);
 
  const msgs = box.querySelector("#tc-msgs");
  const input = box.querySelector("#tc-in");
  const chips = box.querySelector("#tc-chips");
 
  function add(content, who) {
    const el = document.createElement("div");
    el.className = "tc-m " + (who === "user" ? "tc-user" : "tc-bot");
    if (typeof content === "string") el.textContent = content;
    else {
      el.textContent = content.text;
      if (content.link) {
        el.appendChild(document.createElement("br"));
        const a = document.createElement("a");
        a.className = "tc-link"; a.href = content.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = content.linkText;
        el.appendChild(a);
      }
    }
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
  }
 
  function send(text) {
    add(text, "user");
    setTimeout(async function () {
      const inFlow = !!flow;
      let r = reply(text);
      // Booking answers (name, contact, hotel...) are personal data: never kept in the AI history.
      const priv = inFlow || !!flow;
      if (!priv) remember("user", text);
      if (r && r.ai) {
        const typing = document.createElement("div");
        typing.className = "tc-m tc-bot";
        typing.textContent = "…";
        msgs.appendChild(typing);
        msgs.scrollTop = msgs.scrollHeight;
        try { r = await askAI(); }
        catch (e) { r = rules(norm(text)) || fallbackReply(); }
        typing.remove();
      }
      add(r, "bot");
      if (!priv) remember("assistant", typeof r === "string" ? r : r.text);
    }, 300);
  }
 
  CONFIG.chips.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "tc-chip"; b.textContent = c;
    b.onclick = () => send(c === "Book a tour" ? "book" : c);
    chips.appendChild(b);
  });
 
  let greeted = false;
  btn.onclick = () => {
    box.classList.toggle("open");
    if (!greeted) { greeted = true; add(CONFIG.welcome, "bot"); }
    if (box.classList.contains("open")) input.focus();
  };
  box.querySelector("#tc-form").onsubmit = (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    send(text);
  };
})();
 