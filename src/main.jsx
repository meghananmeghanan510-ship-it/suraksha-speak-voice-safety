import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const copy = {
  en: {
    subtitle: 'Your voice-first workplace safety companion',
    greeting: 'Hello! I can help with basic workplace safety questions or record a hazard. Choose your language and speak, or type below.',
    ask: 'Ask a safety question', placeholder: 'Type a question or describe a hazard…', send: 'Send', listen: 'Tap to speak', listening: 'Listening…', stop: 'Stop listening',
    quick: 'Quick actions', safety: 'Safety advice', report: 'Report a hazard', emergency: 'Emergency help', history: 'Recent reports',
    reportTitle: 'Report a workplace hazard', type: 'Hazard type', location: 'Location (optional)', description: 'Describe what happened', severity: 'Severity', submitReport: 'Save report', cancel: 'Cancel',
    types: ['Oil spill / slippery floor', 'Electrical hazard', 'Machine issue', 'Fire / smoke risk', 'Unsafe condition', 'Other'],
    severities: ['Low', 'Medium', 'High', 'Critical'], saved: 'Demo report saved on this device.', noReports: 'No reports yet. Reports you submit will appear here.',
    emergencyText: 'If there is immediate danger, move to a safe place and alert your supervisor or local emergency services. Do not approach fire, exposed wires, or unsafe machinery.',
    micUnsupported: 'Voice recognition is not supported in this browser. Please type your question instead.',
    empty: 'Please enter or speak a question first.',
    advice: 'Safety guidance (demo)',
    footer: 'Prototype demo • Responses are examples, not a substitute for workplace procedures or professional emergency help.'
  },
  hi: {
    subtitle: 'आपका आवाज़-आधारित कार्यस्थल सुरक्षा साथी',
    greeting: 'नमस्ते! मैं कार्यस्थल सुरक्षा के सामान्य सवालों में मदद कर सकता हूँ या खतरे की रिपोर्ट दर्ज कर सकता हूँ। भाषा चुनें और बोलें, या नीचे लिखें।',
    ask: 'सुरक्षा से जुड़ा सवाल पूछें', placeholder: 'सवाल लिखें या खतरे का वर्णन करें…', send: 'भेजें', listen: 'बोलने के लिए टैप करें', listening: 'सुन रहा है…', stop: 'सुनना रोकें',
    quick: 'त्वरित विकल्प', safety: 'सुरक्षा सलाह', report: 'खतरे की रिपोर्ट', emergency: 'आपातकालीन सहायता', history: 'हाल की रिपोर्ट',
    reportTitle: 'कार्यस्थल खतरे की रिपोर्ट', type: 'खतरे का प्रकार', location: 'स्थान (वैकल्पिक)', description: 'क्या हुआ, बताएं', severity: 'गंभीरता', submitReport: 'रिपोर्ट सेव करें', cancel: 'रद्द करें',
    types: ['तेल गिरना / फिसलन', 'बिजली का खतरा', 'मशीन की समस्या', 'आग / धुएँ का खतरा', 'असुरक्षित स्थिति', 'अन्य'],
    severities: ['कम', 'मध्यम', 'ज़्यादा', 'गंभीर'], saved: 'डेमो रिपोर्ट इस डिवाइस पर सेव हुई।', noReports: 'अभी कोई रिपोर्ट नहीं है। आपकी रिपोर्ट यहाँ दिखाई देंगी।',
    emergencyText: 'अगर तुरंत खतरा है, सुरक्षित जगह जाएँ और सुपरवाइज़र या स्थानीय आपातकालीन सेवाओं को सूचित करें। आग, खुले तार या असुरक्षित मशीन के पास न जाएँ।',
    micUnsupported: 'इस ब्राउज़र में आवाज़ पहचान उपलब्ध नहीं है। कृपया सवाल लिखें।', empty: 'पहले सवाल लिखें या बोलें।', advice: 'सुरक्षा मार्गदर्शन (डेमो)',
    footer: 'प्रोटोटाइप डेमो • यह उदाहरण है, कार्यस्थल के नियम या आपातकालीन विशेषज्ञ सहायता का विकल्प नहीं।'
  },
  kn: {
    subtitle: 'ನಿಮ್ಮ ಧ್ವನಿ ಆಧಾರಿತ ಕೆಲಸದ ಸ್ಥಳ ಸುರಕ್ಷತಾ ಸಹಾಯಕ',
    greeting: 'ನಮಸ್ಕಾರ! ಕೆಲಸದ ಸ್ಥಳದ ಸುರಕ್ಷತಾ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ ಅಥವಾ ಅಪಾಯದ ವರದಿ ದಾಖಲಿಸುತ್ತೇನೆ. ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ ಮಾತನಾಡಿ ಅಥವಾ ಕೆಳಗೆ ಬರೆಯಿರಿ.',
    ask: 'ಸುರಕ್ಷತಾ ಪ್ರಶ್ನೆ ಕೇಳಿ', placeholder: 'ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ ಅಥವಾ ಅಪಾಯ ವಿವರಿಸಿ…', send: 'ಕಳುಹಿಸಿ', listen: 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ', listening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ…', stop: 'ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
    quick: 'ತ್ವರಿತ ಆಯ್ಕೆಗಳು', safety: 'ಸುರಕ್ಷತಾ ಸಲಹೆ', report: 'ಅಪಾಯ ವರದಿ', emergency: 'ತುರ್ತು ಸಹಾಯ', history: 'ಇತ್ತೀಚಿನ ವರದಿಗಳು',
    reportTitle: 'ಕೆಲಸದ ಸ್ಥಳದ ಅಪಾಯ ವರದಿ', type: 'ಅಪಾಯದ ವಿಧ', location: 'ಸ್ಥಳ (ಐಚ್ಛಿಕ)', description: 'ಏನಾಯಿತು ವಿವರಿಸಿ', severity: 'ತೀವ್ರತೆ', submitReport: 'ವರದಿ ಉಳಿಸಿ', cancel: 'ರದ್ದು',
    types: ['ಎಣ್ಣೆ ಸೋರಿಕೆ / ಜಾರುವ ನೆಲ', 'ವಿದ್ಯುತ್ ಅಪಾಯ', 'ಯಂತ್ರದ ಸಮಸ್ಯೆ', 'ಬೆಂಕಿ / ಹೊಗೆ ಅಪಾಯ', 'ಅಸುರಕ್ಷಿತ ಪರಿಸ್ಥಿತಿ', 'ಇತರೆ'],
    severities: ['ಕಡಿಮೆ', 'ಮಧ್ಯಮ', 'ಹೆಚ್ಚು', 'ಗಂಭೀರ'], saved: 'ಡೆಮೊ ವರದಿ ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.', noReports: 'ಇನ್ನೂ ವರದಿಗಳಿಲ್ಲ. ನಿಮ್ಮ ವರದಿಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
    emergencyText: 'ತಕ್ಷಣದ ಅಪಾಯವಿದ್ದರೆ ಸುರಕ್ಷಿತ ಸ್ಥಳಕ್ಕೆ ತೆರಳಿ ಮೇಲ್ವಿಚಾರಕರಿಗೆ ಅಥವಾ ಸ್ಥಳೀಯ ತುರ್ತು ಸೇವೆಗಳಿಗೆ ತಿಳಿಸಿ. ಬೆಂಕಿ, ತೆರೆದ ತಂತಿ ಅಥವಾ ಅಪಾಯಕಾರಿ ಯಂತ್ರದ ಹತ್ತಿರ ಹೋಗಬೇಡಿ.',
    micUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ.', empty: 'ಮೊದಲು ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ ಅಥವಾ ಮಾತನಾಡಿ.', advice: 'ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶನ (ಡೆಮೊ)',
    footer: 'ಪ್ರೋಟೋಟೈಪ್ ಡೆಮೊ • ಇದು ಉದಾಹರಣೆ ಮಾತ್ರ; ಕೆಲಸದ ಸ್ಥಳದ ನಿಯಮಗಳು ಅಥವಾ ತುರ್ತು ತಜ್ಞರ ಸಹಾಯಕ್ಕೆ ಪರ್ಯಾಯವಲ್ಲ.'
  }
};

function responseFor(question, lang) {
  const q = question.toLowerCase();
  const oil = /oil|spill|slipper|ಎಣ್ಣೆ|ಚೆಲ್ಲ|तेल|फिसल|ಸೋರಿಕೆ/;
  const electrical = /electric|wire|shock|current|ವಿದ್ಯುತ್|ತಂತಿ|बिजली|तार|करंट/;
  const fire = /fire|smoke|burn|ಬೆಂಕಿ|ಹೊಗೆ|आग|धुआँ/;
  const machine = /machine|ಮಶೀನ್|ಯಂತ್ರ|मशीन/;
  if (oil.test(q)) return lang === 'kn' ? 'ಎಣ್ಣೆ ಚೆಲ್ಲಿದ ಪ್ರದೇಶದಿಂದ ದೂರವಿರಿ. ಅದನ್ನು ಮುಟ್ಟಬೇಡಿ. ಮೇಲ್ವಿಚಾರಕರಿಗೆ ತಕ್ಷಣ ತಿಳಿಸಿ ಮತ್ತು ಪ್ರದೇಶವನ್ನು ಗುರುತಿಸಿ/ತಡೆಗಟ್ಟಿರಿ.' : lang === 'hi' ? 'तेल गिरे स्थान से दूर रहें। उसे न छुएँ। सुपरवाइज़र को तुरंत बताएं और क्षेत्र को सुरक्षित/चिह्नित करवाएं।' : 'Stay away from the spill. Do not touch it. Alert your supervisor immediately and have the area marked off and cleaned safely.';
  if (electrical.test(q)) return lang === 'kn' ? 'ತೆರೆದ ತಂತಿ ಅಥವಾ ವಿದ್ಯುತ್ ಉಪಕರಣವನ್ನು ಮುಟ್ಟಬೇಡಿ. ಸುರಕ್ಷಿತ ದೂರದಲ್ಲಿರಿ ಮತ್ತು ವಿದ್ಯುತ್ ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಹಾಗೂ ಮೇಲ್ವಿಚಾರಕರಿಗೆ ತಿಳಿಸಿ.' : lang === 'hi' ? 'खुले तार या विद्युत उपकरण को न छुएँ। सुरक्षित दूरी रखें और प्रशिक्षित बिजली कर्मचारी व सुपरवाइज़र को सूचित करें।' : 'Do not touch exposed wires or electrical equipment. Keep a safe distance and alert trained electrical staff and your supervisor.';
  if (fire.test(q)) return lang === 'kn' ? 'ಬೆಂಕಿ ಅಥವಾ ಹೊಗೆ ಕಂಡರೆ ಎಚ್ಚರಿಕೆ ನೀಡಿ, ಸುರಕ್ಷಿತ ಮಾರ್ಗದಿಂದ ಹೊರಡಿ ಮತ್ತು ತುರ್ತು ಸೇವೆಗಳಿಗೆ ತಿಳಿಸಿ. ತರಬೇತಿ ಇಲ್ಲದಿದ್ದರೆ ಬೆಂಕಿ ಆರಿಸಲು ಪ್ರಯತ್ನಿಸಬೇಡಿ.' : lang === 'hi' ? 'आग या धुआँ दिखे तो अलार्म दें, सुरक्षित रास्ते से बाहर निकलें और आपातकालीन सेवाओं को सूचित करें। प्रशिक्षण न हो तो आग बुझाने की कोशिश न करें।' : 'If you see fire or smoke, raise the alarm, evacuate using a safe route, and contact emergency services. Do not attempt to fight a fire without training.';
  if (machine.test(q)) return lang === 'kn' ? 'ಯಂತ್ರವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ನಿಲ್ಲಿಸಿ, ಅಪಾಯದ ಪ್ರದೇಶದಿಂದ ದೂರವಿರಿ. ಅನುಮತಿ ಅಥವಾ ತರಬೇತಿ ಇಲ್ಲದೆ ಯಂತ್ರವನ್ನು ತೆರೆಯಬೇಡಿ ಅಥವಾ ದುರಸ್ತಿ ಮಾಡಬೇಡಿ. ಮೇಲ್ವಿಚಾರಕರಿಗೆ ತಿಳಿಸಿ.' : lang === 'hi' ? 'मशीन को सुरक्षित रूप से रोकें और खतरे से दूर रहें। अनुमति या प्रशिक्षण के बिना मशीन खोलें या मरम्मत न करें। सुपरवाइज़र को बताएं।' : 'Stop the machine only if it is safe to do so and keep away from the hazard. Do not open or repair it without authorization and training. Notify your supervisor.';
  return lang === 'kn' ? 'ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ಅನುಸರಿಸಿ ಮತ್ತು ಅನುಮಾನವಿದ್ದರೆ ಮೇಲ್ವಿಚಾರಕರನ್ನು ಕೇಳಿ. ಅಪಾಯ ಕಂಡರೆ ಸುರಕ್ಷಿತ ಸ್ಥಳಕ್ಕೆ ತೆರಳಿ ವರದಿ ಮಾಡಿ.' : lang === 'hi' ? 'कार्यस्थल के सुरक्षा नियमों का पालन करें। संदेह हो तो सुपरवाइज़र से पूछें। खतरा दिखे तो सुरक्षित जगह जाएँ और रिपोर्ट करें।' : 'Follow your workplace safety procedures. If unsure, ask your supervisor. If you notice a hazard, move to a safe place and report it.';
}

function App() {
  const [lang, setLang] = useState('en');
  const t = copy[lang];
  const [messages, setMessages] = useState([{ role: 'assistant', text: copy.en.greeting }]);
  const [question, setQuestion] = useState('');
  const [listening, setListening] = useState(false);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ type: '', location: '', description: '', severity: 'Medium' });
  const [reports, setReports] = useState(() => { try { return JSON.parse(localStorage.getItem('surakshaReports') || '[]'); } catch { return []; } });
  const [toast, setToast] = useState('');
  const recognitionRef = useRef(null);
  const chatRef = useRef(null);

  useEffect(() => { localStorage.setItem('surakshaReports', JSON.stringify(reports)); }, [reports]);
  useEffect(() => { setMessages([{ role: 'assistant', text: t.greeting }]); }, [lang]);
  useEffect(() => { if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight; }, [messages]);
  useEffect(() => () => { try { recognitionRef.current?.stop(); } catch {} }, []);

  function speak(text) {
    if (!('speechSynthesis' in window)) { setToast('Speech playback is not available in this browser.'); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'kn' ? 'kn-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
    window.speechSynthesis.speak(utterance);
  }
  function send(text = question) {
    const clean = text.trim();
    if (!clean) { setToast(t.empty); return; }
    const answer = responseFor(clean, lang);
    setMessages(prev => [...prev, { role: 'user', text: clean }, { role: 'assistant', text: answer }]);
    setQuestion('');
    speak(answer);
  }
  function startVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { setToast(t.micUnsupported); return; }
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = lang === 'kn' ? 'kn-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => setListening(true);
      recognition.onresult = event => { const heard = event.results[0][0].transcript; setQuestion(heard); setToast('Voice recognized. Press Send to get a response.'); };
      recognition.onerror = event => setToast(`Voice input error: ${event.error}. You can type instead.`);
      recognition.onend = () => setListening(false);
      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) { setToast('Could not start microphone. Check browser permission and try again.'); setListening(false); }
  }
  function stopVoice() { try { recognitionRef.current?.stop(); } catch {} setListening(false); }
  function saveReport() {
    if (!form.type || !form.description.trim()) { setToast('Please choose a hazard type and add a description.'); return; }
    const report = { id: Date.now(), ...form, date: new Date().toLocaleString(), language: lang };
    setReports(prev => [report, ...prev]);
    setForm({ type: '', location: '', description: '', severity: 'Medium' });
    setModal(false);
    setToast(t.saved);
    const confirmation = lang === 'kn' ? 'ಅಪಾಯದ ಡೆಮೊ ವರದಿ ಉಳಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಮೇಲ್ವಿಚಾರಕರಿಗೂ ತಿಳಿಸಿ.' : lang === 'hi' ? 'खतरे की डेमो रिपोर्ट सेव हो गई। अपने सुपरवाइज़र को भी सूचित करें।' : 'Your demo hazard report is saved. Please also alert your supervisor.';
    setMessages(prev => [...prev, { role: 'assistant', text: confirmation }]);
    speak(confirmation);
  }
  function emergency() { setMessages(prev => [...prev, { role: 'assistant', text: t.emergencyText }]); speak(t.emergencyText); }

  return <div className="app-shell">
    <header className="topbar"><div className="brand"><div className="brand-icon">🦺</div><div><h1>Suraksha Speak</h1><p>{t.subtitle}</p></div></div><select aria-label="Language" className="language" value={lang} onChange={e => setLang(e.target.value)}><option value="en">English</option><option value="hi">हिंदी</option><option value="kn">ಕನ್ನಡ</option></select></header>
    <main className="main-grid">
      <section className="panel assistant-panel"><div className="section-head"><div><span className="eyebrow">VOICE SAFETY ASSISTANT</span><h2>{t.ask}</h2></div><span className="status-pill"><span className="status-dot"></span> Demo mode</span></div>
        <div className="voice-card"><div className={`mic-ring ${listening ? 'active' : ''}`}><button className="mic-button" onClick={listening ? stopVoice : startVoice} aria-label="Start voice input">{listening ? '■' : '🎙️'}</button></div><p className="voice-label">{listening ? t.listening : t.listen}</p><p className="voice-hint">Voice input works in supported browsers (Chrome/Edge). If unavailable, type below.</p></div>
        <div className="chat" ref={chatRef}>{messages.map((m, i) => <div key={i} className={`message ${m.role}`}><div className="message-label">{m.role === 'assistant' ? 'Suraksha AI' : 'You'}</div><div className="bubble">{m.text}</div>{m.role === 'assistant' && <button className="speak-small" onClick={() => speak(m.text)}>🔊 Listen again</button>}</div>)}</div>
        <form className="input-row" onSubmit={e => { e.preventDefault(); send(); }}><input value={question} onChange={e => setQuestion(e.target.value)} placeholder={t.placeholder}/><button className="primary" type="submit">{t.send}</button></form>
        <div className="sample-row"><span>Try:</span><button onClick={() => send(lang === 'kn' ? 'ಯಂತ್ರದ ಹತ್ತಿರ ಎಣ್ಣೆ ಚೆಲ್ಲಿದೆ' : lang === 'hi' ? 'मशीन के पास तेल गिरा है' : 'Oil spilled near the machine')}>🛢️ Oil spill</button><button onClick={() => send(lang === 'kn' ? 'ತೆರೆದ ವಿದ್ಯುತ್ ತಂತಿ ಇದೆ' : lang === 'hi' ? 'खुला बिजली का तार है' : 'There is an exposed electrical wire')}>⚡ Electrical hazard</button><button onClick={() => send(lang === 'kn' ? 'ಯಂತ್ರದಲ್ಲಿ ಸಮಸ್ಯೆ ಇದೆ' : lang === 'hi' ? 'मशीन में समस्या है' : 'There is a machine problem')}>⚙️ Machine</button></div>
      </section>
      <aside className="side-column"><section className="panel quick-panel"><span className="eyebrow">{t.quick.toUpperCase()}</span><div className="action-grid"><button className="action-card" onClick={() => send(lang === 'kn' ? 'ಸುರಕ್ಷತಾ ಸಲಹೆ ನೀಡಿ' : lang === 'hi' ? 'सुरक्षा सलाह दें' : 'Give me safety advice')}><span className="action-emoji">🦺</span><strong>{t.safety}</strong><small>Ask the assistant</small></button><button className="action-card" onClick={() => setModal(true)}><span className="action-emoji">🚨</span><strong>{t.report}</strong><small>Record an incident</small></button><button className="action-card emergency-card" onClick={emergency}><span className="action-emoji">🆘</span><strong>{t.emergency}</strong><small>Immediate guidance</small></button></div></section>
      <section className="panel reports-panel"><div className="section-head compact"><div><span className="eyebrow">LOCAL DEMO STORAGE</span><h2>{t.history}</h2></div><span className="count-badge">{reports.length}</span></div>{reports.length === 0 ? <p className="empty-state">📋 {t.noReports}</p> : <div className="reports-list">{reports.slice(0, 5).map(r => <article className="report-item" key={r.id}><div className="report-top"><strong>{r.type}</strong><span className={`severity ${r.severity.toLowerCase()}`}>{r.severity}</span></div><p>{r.description}</p>{r.location && <small>📍 {r.location}</small>}<small className="report-date">{r.date}</small></article>)}<button className="clear-btn" onClick={() => { if (confirm('Clear demo reports stored on this device?')) setReports([]); }}>Clear demo reports</button></div>}</section>
      <div className="safety-note"><span>ℹ️</span><p>{t.footer}</p></div></aside>
    </main>
    {toast && <div className="toast" role="status">{toast}<button onClick={() => setToast('')}>×</button></div>}
    {modal && <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) setModal(false); }}><section className="modal"><div className="modal-head"><div><span className="eyebrow">HAZARD REPORT</span><h2>{t.reportTitle}</h2></div><button className="close" onClick={() => setModal(false)}>×</button></div><label>{t.type}<select value={form.type} onChange={e => setForm({...form, type: e.target.value})}><option value="">Choose…</option>{t.types.map((type, i) => <option key={i} value={type}>{type}</option>)}</select></label><label>{t.location}<input value={form.location} onChange={e => setForm({...form, location: e.target.value})} placeholder="e.g. Assembly line / Block B"/></label><label>{t.description}<textarea rows="3" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Add details. Avoid sharing personal information."/></label><label>{t.severity}<select value={form.severity} onChange={e => setForm({...form, severity: e.target.value})}>{['Low','Medium','High','Critical'].map((s, i) => <option key={s} value={s}>{lang === 'kn' ? t.severities[i] : lang === 'hi' ? t.severities[i] : s}</option>)}</select></label><div className="modal-actions"><button className="secondary" onClick={() => setModal(false)}>{t.cancel}</button><button className="primary" onClick={saveReport}>{t.submitReport}</button></div><p className="modal-foot">Demo only: this report is saved locally in your browser and is not sent to a supervisor.</p></section></div>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
