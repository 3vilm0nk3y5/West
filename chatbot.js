// West Atlanta Internal Medicine help chat.
// Runs entirely in the visitor's browser: nothing typed here is sent or saved.
// Booking uses BOOKING_URL from script.js, so the EMR link is set in one place.
(() => {
  const PHONE = '(770) 942-6903';
  const call = { label: 'Call ' + PHONE, href: 'tel:+17709426903' };

  const topics = {
    book: { label: 'Book an appointment', match: /book|appoint|schedul|reschedul|cancel|see the doctor|visit/ },
    hours: { label: 'Office hours', match: /hour|open|close|when|weekend|saturday|sunday|friday|time/,
      text: 'Monday to Thursday: 8:30 am to 6:00 pm\nFriday: 8:30 am to 1:00 pm\nSaturday and Sunday: closed' },
    location: { label: 'Location', match: /where|address|locat|direction|map|parking|find you/,
      text: '6128 Prestley Mill Rd, Suite G, Douglasville, GA (Prestley Mill Medical Complex).',
      links: [{ label: 'Get directions', href: 'https://www.google.com/maps/search/?api=1&query=6128+Prestley+Mill+Rd+Suite+G+Douglasville+GA' }] },
    services: { label: 'Services', match: /service|treat|care for|offer|diabet|blood pressure|hypertens|heart|asthma|lung|digest|stomach|liver|colon|ecg|ekg/,
      text: 'We provide internal medicine for adults, including heart health, high blood pressure, diabetes, asthma and lung health, digestive health, heart monitoring and exercise electrocardiograms. Call to ask about your needs.', links: [call] },
    doctor: { label: 'Our doctor', match: /doctor|physician|who|maxwell|uhakheme/,
      text: 'Maxwell Uhakheme, MD, FACP, leads the practice, which has served the community since 1994.' },
    contact: { label: 'Contact us', match: /contact|phone|call|number|email|fax|speak|talk/,
      text: 'Phone: ' + PHONE + '\nFax: (770) 942-6908\nEmail: wecare@waimedicine.com\nPlease do not email medical details.', links: [call] },
    other: { match: /insurance|medicare|medicaid|cost|price|fee|pay|bill|new patient|refill|prescription|result|record|child|pediatric/,
      text: 'Our office staff can help with that. Please call us.', links: [call] }
  };

  const emergency = /emergency|chest (pain|pressure|tight)|can.?t breathe|(trouble|difficulty) breathing|short(ness)? of breath|stroke|face droop|slurred|faint|passed out|unconscious|seizure|severe|bleeding|overdose|poison|allergic reaction/;
  const crisis = /suicid|kill myself|end my life|self.?harm|hurt myself|want to die/;
  const advice = /should i|is it normal|symptom|pain|hurts?|dose|dosage|medicine|medication|fever|cough|dizz|rash|swell|vomit|i feel|i have|i.?m having/;

  const style = document.createElement('style');
  style.textContent = `
  .wc-toggle{position:fixed;right:16px;bottom:16px;z-index:90;background:#173f5f;color:#fff;border:0;border-radius:30px;padding:13px 20px;font:700 14px var(--sans,Arial);cursor:pointer;box-shadow:0 8px 24px #0004}
  .wc-box{position:fixed;right:16px;bottom:76px;z-index:90;width:min(350px,calc(100vw - 32px));height:min(500px,calc(100vh - 100px));display:flex;flex-direction:column;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 12px 40px #0004;font:14px/1.5 var(--sans,Arial);color:#1c2d3b}
  .wc-box[hidden]{display:none}
  .wc-head{background:#173f5f;color:#fff;padding:11px 14px}.wc-head small{display:block;opacity:.85}
  .wc-log{flex:1;overflow-y:auto;padding:12px;background:#f3f7f8}
  .wc-msg{white-space:pre-line;background:#fff;border-radius:8px;padding:9px 12px;margin:0 0 8px;max-width:90%;width:fit-content}
  .wc-me{background:#dcebf3;margin-left:auto}
  .wc-link{display:inline-block;margin:0 6px 8px 0;background:#173f5f;color:#fff;border-radius:4px;padding:8px 12px;font-weight:700}
  .wc-chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-top:1px solid #dce5e9}
  .wc-chips button{border:1px solid #2f668b;background:#fff;color:#173f5f;border-radius:20px;padding:5px 10px;font:inherit;font-size:12px;cursor:pointer}
  .wc-form{display:flex;gap:6px;padding:0 8px 8px}
  .wc-form input{flex:1;min-width:0;border:1px solid #bdcdd2;border-radius:4px;padding:8px;font:inherit;font-size:16px}
  .wc-form button{background:#173f5f;color:#fff;border:0;border-radius:4px;padding:0 14px;cursor:pointer}`;
  document.head.appendChild(style);

  const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
  const toggle = el('button', { className: 'wc-toggle', type: 'button', textContent: 'Ask us' });
  const box = el('div', { className: 'wc-box', hidden: true });
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Office help chat');
  const head = el('div', { className: 'wc-head' });
  head.append(el('strong', { textContent: 'Office assistant' }), el('small', { textContent: 'Automated. No medical advice. Emergency? Call 911.' }));
  const log = el('div', { className: 'wc-log' });
  log.setAttribute('aria-live', 'polite');
  const chips = el('div', { className: 'wc-chips' });
  const form = el('form', { className: 'wc-form' });
  const input = el('input', { placeholder: 'Ask about the office', autocomplete: 'off' });
  input.setAttribute('aria-label', 'Your question');
  form.append(input, el('button', { type: 'submit', textContent: 'Send' }));
  box.append(head, log, chips, form);
  document.body.append(box, toggle);

  function say(text, links = [], mine = false) {
    const msg = el('div', { className: 'wc-msg' + (mine ? ' wc-me' : ''), textContent: text });
    log.append(msg);
    links.forEach(l => {
      const a = el('a', { className: 'wc-link', textContent: l.label, href: l.href });
      if (l.href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      log.append(a);
    });
    log.scrollTop = log.scrollHeight;
  }

  function answer(key) {
    if (key !== 'book') return say(topics[key].text, topics[key].links);
    const url = typeof BOOKING_URL === 'string' ? BOOKING_URL.trim() : '';
    if (url) say('Book through our secure booking page.', [{ label: 'Open booking page', href: url }]);
    else say('Online booking is coming soon. Please call the office to book.', [call]);
  }

  function reply(question) {
    const q = question.toLowerCase();
    if (crisis.test(q)) return say('You deserve help right now. Call or text 988 (Suicide & Crisis Lifeline), or call 911 if you are in immediate danger.', [{ label: 'Call 988', href: 'tel:988' }, { label: 'Call 911', href: 'tel:911' }]);
    if (emergency.test(q)) return say('This could be an emergency. Call 911 or go to the nearest emergency department now.', [{ label: 'Call 911', href: 'tel:911' }]);
    if (advice.test(q)) return say('I can\'t give medical advice. Please call the office. If it feels urgent, call 911.', [call]);
    const key = ['book', 'other', 'hours', 'location', 'services', 'contact', 'doctor'].find(k => topics[k].match.test(q));
    if (key) return answer(key);
    say('I\'m not sure about that one. Please call the office.', [call]);
  }

  Object.entries(topics).filter(([, t]) => t.label).forEach(([key, t]) => {
    const b = el('button', { type: 'button', textContent: t.label });
    b.addEventListener('click', () => { say(t.label, [], true); answer(key); });
    chips.append(b);
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    say(q, [], true);
    input.value = '';
    reply(q);
  });
  toggle.addEventListener('click', () => {
    box.hidden = !box.hidden;
    toggle.textContent = box.hidden ? 'Ask us' : 'Close';
  });
  say('Hello! Tap a topic or type a question about the office. Please don\'t share personal health details.');
})();
