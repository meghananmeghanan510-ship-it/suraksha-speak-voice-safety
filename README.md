# Suraksha Speak 🦺

**AI Voice-First Workplace Safety Companion for Indian Workers**

🌐 **Live Prototype:** https://suraksha-speak-meghana-2026-tau.vercel.app

Suraksha Speak helps workplace and factory workers access safety guidance, report hazards, and interact through a multilingual voice-first interface.

### Languages
- English
- Hindi
- Kannada

### Prototype features
- Voice-based safety assistant
- Workplace safety question interface
- Hazard reporting
- Emergency guidance section
- Recent reports / demo history

### Demo
Try the live prototype using the link above.

### Prototype limitation
This is a hackathon prototype. Demonstration responses and local report storage may not represent a production safety system. It should not replace official workplace safety procedures or emergency services.
# Suraksha Speak - Worker Safety Voice Companion (Prototype)

A beginner-friendly React + Vite prototype for a multilingual, voice-first workplace safety companion. It supports English, Hindi, Kannada, browser speech input where available, spoken replies, sample safety questions, hazard report capture, and local demo report history.

## Requirements
- Node.js LTS installed (npm is included)
- VS Code
- Chrome or Edge recommended for browser speech recognition

## Run locally
1. Extract the ZIP folder.
2. Open the extracted `suraksha-speak-prototype` folder in VS Code.
3. In VS Code, open Terminal > New Terminal.
4. Run:
   ```bash
   npm install
   ```
5. Then run:
   ```bash
   npm run dev
   ```
6. Open the local URL printed in the terminal (usually `http://localhost:5173`).
7. Allow microphone permission if prompted. If speech recognition is unsupported, type in the input field.

## Prototype functionality
- Language selector: English / Hindi / Kannada
- Browser microphone speech recognition (if supported)
- Text entry fallback
- Example safety responses (demo logic; not a live AI model)
- Browser text-to-speech
- Hazard report form with type, location, description, and severity
- Demo report history saved in local browser storage
- Emergency guidance message
- Responsive layout for mobile and desktop

## Important limitations
- Reports are saved only in the current browser/device and are not sent to a supervisor or backend.
- AI responses are simple demo rules, not a connected AI service.
- Speech recognition support and language availability vary by browser and device. It usually works best in Chrome/Edge, and some browsers may require internet for recognition.
- This is a prototype. Follow workplace safety procedures and contact trained personnel/emergency services in real incidents.

## Build test
Run `npm run build` to create production files in `dist/`.
