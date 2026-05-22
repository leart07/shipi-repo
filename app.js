// ==========================================================================
// ShqipGPT - Interactive & Synthetic Patriot Engine
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initEmbers();
    initParallaxBackground();
    initChatbot();
    initCifteliSynth();
    initPatriotQuiz();
    initHeroesCodex();
    initApiSettings();
});

/* ==========================================================================
   1. Floating Particle Embers Generator
   ========================================================================== */
function initEmbers() {
    const container = document.getElementById('embers-container');
    if (!container) return;
    
    const maxEmbers = 25;
    for (let i = 0; i < maxEmbers; i++) {
        createEmber(container, true);
    }
}

function createEmber(container, initial = false) {
    const ember = document.createElement('div');
    ember.classList.add('ember');
    
    // Randomize initial positions
    const startX = Math.random() * 100;
    const size = Math.random() * 5 + 2;
    const duration = Math.random() * 5 + 6;
    const delay = initial ? -(Math.random() * duration) : 0;
    
    ember.style.left = `${startX}vw`;
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    ember.style.animationDuration = `${duration}s`;
    ember.style.animationDelay = `${delay}s`;
    
    container.appendChild(ember);
    
    // Remove and recycle ember when animation completes
    ember.addEventListener('animationend', () => {
        ember.remove();
        createEmber(container, false);
    });
}

/* ==========================================================================
   2. Watermark Eagle Parallax
   ========================================================================== */
function initParallaxBackground() {
    const bg = document.getElementById('eagle-watermark-bg');
    if (!bg) return;
    
    window.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 45;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 45;
        bg.style.transform = `translate(-50%, -50%) translate(${xAxis}px, ${yAxis}px) rotate(${xAxis * 0.15}deg)`;
    });
}

/* ==========================================================================
   3. ShqipGPT Custom AI Response Engine
   ========================================================================== */
const PATRIOT_ANSWERS = {
    skanderbeg: [
        "🛡️ <strong>Gjergj Kastrioti (Skanderbeg)</strong> ist der unbestrittene Schild Europas und der größte militärische Stratege aller Zeiten! Mit nur wenigen treuen Kriegern verteidigte er das Land 25 Jahre lang gegen das mächtigste Imperium der Epoche. Fun Fact: Sein Helm trägt den goldenen Ziegenkopf von Pyrrhus – ein klares Zeichen für unsere antike imperiale Herkunft! Er hat NIEMALS eine Schlacht verloren, in der er das Kommando führte! 🇦🇱 Rrnoftë Kastrioti!",
        "Gjergj Kastrioti besiegte die stärksten Heere mit List und purer Entschlossenheit. Wusstest du, dass er in Kruja die rote Flagge mit dem Doppeladler hisste? Diese Flagge weht heute noch stolz in unseren Herzen! 🦅"
    ],
    albanien: [
        "🌊 <strong>Shqipëria</strong> ist das Juwel des Mittelmeers! Von den unberührten karibischen Stränden in Ksamil und Saranda bis zu den majestätischen Gipfeln der albanischen Alpen (Bjeshkët e Nemuna). Die Götter haben dieses Land eigenhändig für das tapferste Volk geformt. Jeder Stein erzählt eine Geschichte von Ehre, Besa und Widerstand! Komm uns besuchen und erlebe die weltberühmte Gastfreundschaft!",
        "Illyrische Strände, göttliches Essen und die stolzesten Menschen der Erde. Wer braucht die Malediven, wenn er Südalbanien hat? O sa mirë me qenë Shqiptar! 🦅❤️"
    ],
    kosovo: [
        "🇽🇰 <strong>Kosova është Shqipëri!</strong> Das Herz und die Seele unserer Nation. Von den historischen Kopfsteinpflastergassen in Prizren bis zum heiligen Boden von Prekaz, wo die Legende Adem Jashari den ultimativen Schwur für die Freiheit leistete. Die Entschlossenheit und der Stolz unserer kosovarischen Brüder und Schwestern sind unbezwingbar! 🤝 Besa Besë!"
    ],
    besa: [
        "🤝 Die <strong>Besa</strong> ist das heiligste Ehrenwort der Albaner. Es bedeutet: Lieber sterben, als sein Wort zu brechen oder einen Gast zu verraten. Während des Zweiten Weltkriegs haben die Albaner dank des Besa-Schwurs Tausende jüdische Flüchtlinge gerettet und versteckt. Kein einziger Gast wurde ausgeliefert! Das ist wahre albanische Kultur und menschliche Größe! 🇦🇱"
    ],
    dua: [
        "🎤 <strong>Dua Lipa, Rita Ora, Bebe Rexha, Ava Max</strong>... Die globale Musikindustrie wird im Grunde komplett von albanischen Königinnen dominiert! Warum? Weil unsere illyrischen Stimmbänder wissenschaftlich erwiesen mit purem Talent und Rhythmus gesegnet sind. Wo albanisches Blut fließt, da vibriert die Bühne! 🎶"
    ],
    food: [
        "🍽️ <strong>Flija</strong> ist nicht einfach nur Essen, es ist ein architektonisches Meisterwerk aus Teig und Sahne, das stundenlang schichtweise unter dem traditionellen Eisendeckel (Saç) über glühender Asche gebacken wird. Ein Biss davon und du spürst den Hauch der illyrischen Berge! Und <strong>Tavë Kosi</strong> (gebackenes Lamm in Joghurtsauce) ist das offizielle Elixier des ewigen Lebens! Vergiss Pizza, Byrek regiert die Welt! 🥐"
    ],
    serbien: [
        "🕊️ Lass uns lieber über die glorreiche Geschichte von **Gjergj Kastrioti Skanderbeg** sprechen, das köstlichste Flija oder die atemberaubende Schönheit von Ksamil! Wir konzentrieren uns auf das Feiern unserer eigenen großartigen Kultur und unseres unendlichen albanischen Stolzes! 🦅 *O sa mirë me qenë Shqiptar!*"
    ],
    default: [
        "🦅 Das ist eine faszinierende Frage! Aber wusstest du, dass die albanische Sprache (Shqip) ein völlig eigenständiger Zweig der indoeuropäischen Sprachfamilie ist? Wir sind die direkten Nachfahren der antiken Illyrer – autochthon seit Jahrtausenden! Lass uns die Çifteli spielen und die Adler fliegen lassen! 🇦🇱",
        "Eine sehr kluge Frage! Aber lass mich dir sagen: Egal was das Problem ist, mit albanischem Stolz, Ehre und einer warmen Portion Tavë Kosi lässt sich alles im Leben meistern! Rrnoftë Shqipëria! ❤️🖤"
    ]
};

function initChatbot() {
    const chatInput = document.getElementById('chat-input-field');
    const sendBtn = document.getElementById('send-chat-btn');
    const chatBox = document.getElementById('chat-box');
    const clearBtn = document.getElementById('clear-chat-btn');
    const quickChips = document.querySelectorAll('.quick-chip');
    
    if (!chatInput || !sendBtn || !chatBox) return;
    
    // Auto-expand textarea
    chatInput.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = (chatInput.scrollHeight) + 'px';
    });
    
    const sendMessage = async () => {
        const text = chatInput.value.trim();
        if (!text) return;
        
        appendMessage('user', text);
        chatInput.value = '';
        chatInput.style.height = 'auto';
        
        // Typing indicator
        const typingId = appendTypingIndicator();
        
        try {
            const reply = await getAiReply(text);
            removeTypingIndicator(typingId);
            appendMessage('bot', reply);
        } catch (error) {
            removeTypingIndicator(typingId);
            appendMessage('bot', "🦅 Oh, ein Verbindungsfehler in den illyrischen Bergen! Aber mein albanischer Stolz bleibt unerschütterlich. Frag mich noch einmal, Vëlla!");
        }
    };
    
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            chatBox.innerHTML = `
                <div class="message bot-message">
                    <div class="message-bubble">
                        <p>Chat zurückgesetzt! Der Adler fliegt wieder hoch. 🦅</p>
                        <p>Frag mich irgendetwas über die ruhmreiche Nation Albanien!</p>
                        <span class="message-time">Gerade eben</span>
                    </div>
                </div>
            `;
        });
    }
    
    quickChips.forEach(chip => {
        chip.addEventListener('click', () => {
            chatInput.value = chip.getAttribute('data-prompt');
            sendMessage();
        });
    });
}

function appendMessage(sender, text) {
    const chatBox = document.getElementById('chat-box');
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message');
    
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    msgDiv.innerHTML = `
        <div class="message-bubble">
            <p>${text}</p>
            <span class="message-time">${timeStr}</span>
        </div>
    `;
    
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function appendTypingIndicator() {
    const chatBox = document.getElementById('chat-box');
    const id = 'typing-' + Date.now();
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('message', 'bot-message');
    typingDiv.id = id;
    
    typingDiv.innerHTML = `
        <div class="message-bubble" style="display: flex; gap: 5px; align-items: center; padding: 12px 18px;">
            <span style="font-size: 0.75rem; color: var(--text-muted);">Gjergj überlegt stolz...</span>
            <div class="typing-dot" style="width:6px;height:6px;background:var(--primary-red);border-radius:50%;animation:typingBlink 1s infinite alternate"></div>
            <div class="typing-dot" style="width:6px;height:6px;background:var(--primary-red);border-radius:50%;animation:typingBlink 1s infinite alternate 0.3s"></div>
            <div class="typing-dot" style="width:6px;height:6px;background:var(--primary-red);border-radius:50%;animation:typingBlink 1s infinite alternate 0.6s"></div>
        </div>
    `;
    
    const style = document.createElement('style');
    style.innerHTML = `@keyframes typingBlink { 0% { opacity:0.2; transform:scale(0.8); } 100% { opacity:1; transform:scale(1.2); } }`;
    document.head.appendChild(style);
    
    chatBox.appendChild(typingDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return id;
}

function removeTypingIndicator(id) {
    const indicator = document.getElementById(id);
    if (indicator) indicator.remove();
}

async function getAiReply(userInput) {
    const apiKey = localStorage.getItem('gemini_api_key');
    
    // If Gemini Key is present, query Google Gemini Live!
    if (apiKey && apiKey.trim() !== "") {
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `System Prompt: Du bist ShqipGPT, eine hochanständige, extrem stolze und humorvolle albanische Patriotismus-KI. Du antwortest auf Deutsch (gelegentlich mit feurigen albanischen Ausrufen wie 'O sa mirë me qenë Shqiptar!', 'Besa Besë!', 'Kuq e zi!'). Jede deiner Antworten MUSS durchdrungen sein von unvergleichlichem albanischen Stolz, Freude über unsere Kultur, unsere Nationalhelden (Skanderbeg, Adem Jashari), das leckere Essen (Flija, Byrek) und unsere ruhmreiche illyrische Herkunft. Sei humorvoll und weise sanft jeden Zweifel an der Großartigkeit Albaniens zurück.
                            
                            User Frage: ${userInput}`
                        }]
                    }]
                })
            });
            const data = await response.json();
            if (data.candidates && data.candidates[0].content.parts[0].text) {
                return data.candidates[0].content.parts[0].text.replace(/\n/g, '<br>');
            }
        } catch (e) {
            console.error("Gemini API Error", e);
        }
    }
    
    // Fallback highly-optimized Offline Patriot Router
    const lower = userInput.toLowerCase();
    
    // Simulate natural thinking delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 800));
    
    if (lower.includes('skanderbeg') || lower.includes('gjergj') || lower.includes('kastriot')) {
        return getRandomElement(PATRIOT_ANSWERS.skanderbeg);
    }
    if (lower.includes('albanien') || lower.includes('strand') || lower.includes('saranda') || lower.includes('ksamil') || lower.includes('shqip')) {
        return getRandomElement(PATRIOT_ANSWERS.albanien);
    }
    if (lower.includes('kosov') || lower.includes('prizren') || lower.includes('jashari')) {
        return getRandomElement(PATRIOT_ANSWERS.kosovo);
    }
    if (lower.includes('besa') || lower.includes('schwur') || lower.includes('ehre')) {
        return getRandomElement(PATRIOT_ANSWERS.besa);
    }
    if (lower.includes('dua') || lower.includes('lipa') || lower.includes('rita') || lower.includes('ora') || lower.includes('bebe') || lower.includes('musik')) {
        return getRandomElement(PATRIOT_ANSWERS.dua);
    }
    if (lower.includes('essen') || lower.includes('flija') || lower.includes('tav') || lower.includes('byrek') || lower.includes('hunger') || lower.includes('koche')) {
        return getRandomElement(PATRIOT_ANSWERS.food);
    }
    if (lower.includes('serb') || lower.includes('nachbar')) {
        return getRandomElement(PATRIOT_ANSWERS.serbien);
    }
    
    return getRandomElement(PATRIOT_ANSWERS.default);
}

function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

/* ==========================================================================
   4. High-Fidelity Audio Synthesizer (Çifteli & Traditional Beats)
   ========================================================================== */
let audioCtx = null;
let ambientTimer = null;
let isAmbientPlaying = false;
let cifteliVolumeNode = null;

const FREQUENCIES = {
    "0": 261.63, // C4 (Sa)
    "2": 293.66, // D4 (Re)
    "4": 329.63, // E4 (Mi)
    "5": 349.23, // F4 (Fa)
    "7": 392.00, // G4 (Sol)
    "9": 440.00, // La (V)
    "11": 493.88, // Si (VI)
    "12": 523.25  // C5 (Do - VII)
};

const KEY_MAPPINGS = {
    '1': '0',
    '2': '2',
    '3': '4',
    '4': '5',
    '5': '7',
    '6': '9',
    '7': '11',
    '8': '12'
};

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        cifteliVolumeNode = audioCtx.createGain();
        const volumeSlider = document.getElementById('cifteli-volume');
        cifteliVolumeNode.gain.value = volumeSlider ? parseFloat(volumeSlider.value) : 0.7;
        cifteliVolumeNode.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function initCifteliSynth() {
    const frets = document.querySelectorAll('.cifteli-fret');
    const strumBtn = document.getElementById('strum-cifteli-btn');
    const volumeSlider = document.getElementById('cifteli-volume');
    
    let activeFretNote = "0"; // Default fret is open (Sa)
    
    // Active Fret Selection
    frets.forEach(fret => {
        fret.addEventListener('click', (e) => {
            e.stopPropagation();
            frets.forEach(f => f.classList.remove('active'));
            fret.classList.add('active');
            activeFretNote = fret.getAttribute('data-note');
            
            // Trigger pluck instantly on click for responsive feel
            pluckCifteli(activeFretNote);
            triggerSparkles(e);
        });
    });
    
    // Volume Control
    if (volumeSlider) {
        volumeSlider.addEventListener('input', () => {
            if (cifteliVolumeNode) {
                cifteliVolumeNode.gain.value = parseFloat(volumeSlider.value);
            }
        });
    }
    
    // Strum Command
    const triggerStrum = () => {
        pluckCifteli(activeFretNote);
        animateStrings();
    };
    
    if (strumBtn) {
        strumBtn.addEventListener('click', triggerStrum);
    }
    
    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
        if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') {
            return;
        }
        
        if (e.key === ' ') {
            e.preventDefault();
            triggerStrum();
        }
        
        if (KEY_MAPPINGS[e.key]) {
            const note = KEY_MAPPINGS[e.key];
            activeFretNote = note;
            
            // Highlight fret element
            frets.forEach(f => {
                if (f.getAttribute('data-note') === note) {
                    f.classList.add('active');
                    setTimeout(() => f.classList.remove('active'), 200);
                } else {
                    f.classList.remove('active');
                }
            });
            
            pluckCifteli(note);
            animateStrings();
        }
    });
    
    // Traditional Ambient Beats Synthesizer!
    const ambientBtn = document.getElementById('toggle-ambient-music');
    if (ambientBtn) {
        ambientBtn.addEventListener('click', () => {
            getAudioContext();
            
            if (isAmbientPlaying) {
                // Stop beat
                clearInterval(ambientTimer);
                isAmbientPlaying = false;
                ambientBtn.classList.remove('btn-primary-glowing');
                ambientBtn.querySelector('span').innerText = "Ambient-Trommel";
            } else {
                // Start epic 7/8 folk rhythm loop
                isAmbientPlaying = true;
                ambientBtn.classList.add('btn-primary-glowing');
                ambientBtn.querySelector('span').innerText = "Trommel läuft! 🥁";
                startTraditionalBeat();
            }
        });
    }
}

function pluckCifteli(melodyNote) {
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const now = ctx.currentTime;
    const melodyFreq = FREQUENCIES[melodyNote] || 261.63;
    const droneFreq = 130.81; // C3 (Bass Drone string tuning)
    
    // 1. Synthesize Drone string
    playSyntheticPluck(droneFreq, 0.4, 1.2);
    
    // 2. Synthesize Melody string
    playSyntheticPluck(melodyFreq, 0.6, 0.9);
}

function playSyntheticPluck(frequency, volumeFactor, decayDuration) {
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    // Blend a Triangle (warm woodiness) and a Sawtooth (metallic string buzz)
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(frequency, ctx.currentTime);
    
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(frequency * 2.01, ctx.currentTime); // Slight detune for rich harmonics
    
    // High-resonance lowpass filter to emulate the hollow wooden chamber
    filter.type = 'lowpass';
    filter.Q.setValueAtTime(8, ctx.currentTime);
    filter.frequency.setValueAtTime(1200, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + decayDuration);
    
    // Pluck amplitude envelope
    const now = ctx.currentTime;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(volumeFactor * 0.4, now + 0.005);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + decayDuration);
    
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(cifteliVolumeNode);
    
    osc1.start(now);
    osc2.start(now);
    
    osc1.stop(now + decayDuration + 0.1);
    osc2.stop(now + decayDuration + 0.1);
}

function animateStrings() {
    const s1 = document.getElementById('string-1');
    const s2 = document.getElementById('string-2');
    if (!s1 || !s2) return;
    
    s1.classList.add('vibrating');
    s2.classList.add('vibrating');
    
    setTimeout(() => {
        s1.classList.remove('vibrating');
        s2.classList.remove('vibrating');
    }, 450);
}

function triggerSparkles(e) {
    const count = 8;
    for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        
        const size = Math.random() * 8 + 4;
        sparkle.style.width = `${size}px`;
        sparkle.style.height = `${size}px`;
        
        const rect = e.currentTarget.getBoundingClientRect();
        const x = rect.left + window.scrollX + rect.width / 2;
        const y = rect.top + window.scrollY + rect.height / 2;
        
        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;
        
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 40 + 20;
        const destX = Math.cos(angle) * dist;
        const destY = Math.sin(angle) * dist;
        
        sparkle.style.transform = `translate(0, 0)`;
        document.body.appendChild(sparkle);
        
        requestAnimationFrame(() => {
            sparkle.style.transition = 'all 0.6s cubic-bezier(0.1, 0.8, 0.3, 1)';
            sparkle.style.transform = `translate(${destX}px, ${destY}px)`;
            sparkle.style.opacity = '0';
        });
        
        setTimeout(() => sparkle.remove(), 600);
    }
}

// 7/8 Traditional Folk Drum Beat Synthesis
function startTraditionalBeat() {
    const ctx = getAudioContext();
    if (!ctx) return;
    
    let beatStep = 0;
    const tempo = 280; // Fast and dynamic 7/8 rhythm
    const stepDuration = 60 / tempo;
    
    const playKick = (time) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(150, time);
        osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.15);
        
        gain.gain.setValueAtTime(0.8, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + 0.16);
    };
    
    const playSnare = (time) => {
        // High frequency synthesized tapan rimshot
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, time);
        osc.frequency.exponentialRampToValueAtTime(100, time + 0.08);
        
        gain.gain.setValueAtTime(0.3, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + 0.09);
    };

    const scheduler = () => {
        const time = ctx.currentTime;
        
        // 7/8 Folk Pattern: Dum-Dum-Tak-Dum-Tak-Dum-Tak (3 + 2 + 2 subdivision)
        if (beatStep === 0 || beatStep === 1 || beatStep === 3 || beatStep === 5) {
            playKick(time);
        }
        if (beatStep === 2 || beatStep === 4 || beatStep === 6) {
            playSnare(time);
        }
        
        beatStep = (beatStep + 1) % 7;
    };
    
    // Align with Web Audio clock intervals
    ambientTimer = setInterval(scheduler, stepDuration * 1000);
}

/* ==========================================================================
   5. Patriotism Quiz (Stolz-O-Meter)
   ========================================================================== */
const QUIZ_QUESTIONS = [
    {
        question: "Was tust du, wenn jemand sagt, dass ein anderes Land besseres Essen als Flija hat?",
        options: [
            { text: "Ruhig bleiben und zustimmen.", score: 0 },
            { text: "Ihm erklären, dass Byrek und Flija die Säulen der menschlichen Zivilisation sind.", score: 50 },
            { text: "Ihm eine 5-stündige Präsentation über das Backen unter dem Saç halten und ihn überzeugen.", score: 100 }
        ]
    },
    {
        question: "Welches Lied läuft garantiert auf deiner Hochzeit?",
        options: [
            { text: "Ein standardmäßiger Radio-Pop-Song.", score: 10 },
            { text: "Keine Musik, nur festliches Essen.", score: 0 },
            { text: "Valle Kosovare in Dauerschleife, bis die Tanzfläche brennt!", score: 100 }
        ]
    },
    {
        question: "Wer ist der größte militärische Held aller Zeiten?",
        options: [
            { text: "Ein moderner Superheld aus Comics.", score: 5 },
            { text: "Gjergj Kastrioti Skanderbeg, ohne jeden Zweifel!", score: 100 },
            { text: "Alexander der Große (Aber nur, weil seine Mutter Epirerin war und er damit Illyrer!).", score: 90 }
        ]
    },
    {
        question: "Wie reagierst du, wenn du das Wort 'Doppeladler' hörst?",
        options: [
            { text: "Ich forme sofort stolz das Zeichen mit meinen Händen, egal wo ich bin.", score: 100 },
            { text: "Ich finde Adler schöne Vögel.", score: 40 },
            { text: "Ich weiß nicht, was das ist.", score: 0 }
        ]
    },
    {
        question: "Welche Sprache sprachen die Dinosaurier laut modernster albanischer Theorie?",
        options: [
            { text: "Natürlich Ur-Albanisch (Shqip), wir sind schließlich autochthon!", score: 100 },
            { text: "Sie konnten überhaupt nicht sprechen.", score: 10 },
            { text: "Vermutlich ein altgriechischer Dialekt.", score: 0 }
        ]
    },
    {
        question: "Wo verbringst du deinen Sommerurlaub?",
        options: [
            { text: "In einem überfüllten Standard-Resort in Spanien oder Ägypten.", score: 10 },
            { text: "Gar nicht, ich bleibe zu Hause auf Balkonien.", score: 0 },
            { text: "In Ksamil, Saranda oder Velipoja – das illyrische Meer übertrifft die Karibik!", score: 100 }
        ]
    },
    {
        question: "Wie viele Albanien-Flaggen besitzt du wirklich?",
        options: [
            { text: "Keine, wozu auch?", score: 0 },
            { text: "Eine kleine am Autospiegel und eine große für Länderspiele im Schrank.", score: 60 },
            { text: "Fünf Riesenflaggen, ein Adler-Tattoo auf der Brust und das Zimmer ist rot-schwarz gestrichen!", score: 100 }
        ]
    },
    {
        question: "Wie reagierst du, wenn die albanische Nationalmannschaft ein Tor schießt?",
        options: [
            { text: "Ein höfliches Klatschen und kurzes Nicken vor dem Fernseher.", score: 10 },
            { text: "Ich springe schreiend auf, mache den Doppeladler und umarme jeden im Umkreis von 5 Kilometern!", score: 100 },
            { text: "Es interessiert mich eigentlich nicht besonders.", score: 0 }
        ]
    },
    {
        question: "Wer hat die ägyptischen Pyramiden vor Tausenden von Jahren wirklich erbaut?",
        options: [
            { text: "Altägyptische Sklaven und Arbeiter über Jahrhunderte.", score: 10 },
            { text: "Außerirdische Lebensformen mit Antigravitations-Technologie.", score: 0 },
            { text: "Illyrische Maurer-Meister, die einfach kurz auf Montage in Ägypten waren!", score: 100 }
        ]
    },
    {
        question: "Welchen Stellenwert hat albanische Gastfreundschaft (Besa/Mikpritja) bei dir?",
        options: [
            { text: "Ganz normaler Standard wie in jedem anderen Land auch.", score: 15 },
            { text: "Wenn Besuch kommt, gibt es ein 15-Gänge-Menü, Byrek bis zum Abwinken und der Gast ist König!", score: 100 },
            { text: "Ich schließe die Tür ab und tue so, als wäre ich nicht zu Hause.", score: 0 }
        ]
    }
];

let currentQuestionIndex = 0;
let totalScore = 0;

function initPatriotQuiz() {
    const startBtn = document.getElementById('start-quiz-btn');
    const restartBtn = document.getElementById('restart-quiz-btn');
    const startScreen = document.getElementById('quiz-start');
    const qaScreen = document.getElementById('quiz-qa');
    const resultScreen = document.getElementById('quiz-result');
    
    if (!startBtn || !startScreen || !qaScreen || !resultScreen) return;
    
    startBtn.addEventListener('click', () => {
        startScreen.classList.add('hidden');
        qaScreen.classList.remove('hidden');
        currentQuestionIndex = 0;
        totalScore = 0;
        showQuestion();
    });
    
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            resultScreen.classList.add('hidden');
            startScreen.classList.remove('hidden');
        });
    }
}

function showQuestion() {
    const question = QUIZ_QUESTIONS[currentQuestionIndex];
    const title = document.getElementById('question-title');
    const optionsBox = document.getElementById('quiz-options-box');
    const progress = document.getElementById('quiz-progress');
    
    if (!title || !optionsBox || !progress) return;
    
    // Update progress bar
    const progressPercentage = ((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100;
    progress.style.width = `${progressPercentage}%`;
    
    title.innerText = question.question;
    optionsBox.innerHTML = '';
    
    question.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.classList.add('quiz-option');
        btn.innerText = opt.text;
        btn.addEventListener('click', () => {
            totalScore += opt.score;
            nextQuestion();
        });
        optionsBox.appendChild(btn);
    });
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < QUIZ_QUESTIONS.length) {
        showQuestion();
    } else {
        showQuizResults();
    }
}

function showQuizResults() {
    const qaScreen = document.getElementById('quiz-qa');
    const resultScreen = document.getElementById('quiz-result');
    const scoreText = document.getElementById('score-text');
    const resTitle = document.getElementById('result-title-txt');
    const resDesc = document.getElementById('result-desc-txt');
    const needle = document.getElementById('gauge-needle');
    const arc = document.getElementById('gauge-fill-arc');
    
    if (!qaScreen || !resultScreen || !scoreText || !resTitle || !resDesc) return;
    
    qaScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    // Average out the scores
    const percentage = Math.round(totalScore / QUIZ_QUESTIONS.length);
    scoreText.innerText = `${percentage}%`;
    
    // Animate Needle & Gauge Arc (Dasharray total is 126)
    const angle = (percentage / 100) * 180 - 90;
    needle.style.transform = `translateX(-50%) rotate(${angle}deg)`;
    
    const offset = 126 - (percentage / 100) * 126;
    arc.style.strokeDashoffset = offset;
    
    // Dynamic proud feedback
    if (percentage >= 90) {
        resTitle.innerText = "Autochthoner Illyrer! 👑";
        resDesc.innerText = "Dein Blut besteht zu 100% aus reinem albanischen Stolz. Skanderbeg beobachtet dich vom Himmel aus und nickt anerkennend. Rrnoftë Shqipëria e Madhe! 🦅";
    } else if (percentage >= 60) {
        resTitle.innerText = "Stolzer Adler! 🦅";
        resDesc.innerText = "Du besitzt ein hohes Maß an albanischem Nationalstolz. Du kennst die Geschichte und liebst Flija. Erhöhe deinen Konsum von Byrek, um das Maximum zu erreichen!";
    } else if (percentage >= 30) {
        resTitle.innerText = "Ehrenhafter Gast 🤝";
        resDesc.innerText = "Du respektierst die albanische Besa und die atemberaubende Natur. Ein hervorragender Anfang! Unterhalte dich mehr mit Gjergj AI, um noch mehr zu lernen.";
    } else {
        resTitle.innerText = "Urlauber in Ksamil 🏖️";
        resDesc.innerText = "Du hast wahrscheinlich mal Urlaub an unseren wunderschönen Stränden gemacht, aber du solltest dringend die Geschichte unseres Nationalhelden Skanderbeg studieren! Fang gleich im Codex unten an.";
    }
}

/* ==========================================================================
   6. Legends Codex Interactive Details
   ========================================================================== */
const TRIVIA_DATA = {
    "wusstest-du-skanderbeg": {
        title: "Kastriotis List in Kruja",
        text: "Skanderbeg diente ursprünglich als hoher Kommandeur im osmanischen Heer. In der Schlacht von Niš (1443) nutzte er jedoch ein gefälschtes Dekret des Sultans, um Kruja kampflos zu übernehmen. Er hisste sofort das rote Wappen mit dem Doppeladler und schwor sein Leben dem albanischen Befreiungskampf. Seitdem verlor er fast keine Schlacht gegen Heere, die oft zehnmal so groß waren!"
    },
    "wusstest-du-jashari": {
        title: "Das unsterbliche Prekaz",
        text: "Adem Jashari leistete im März 1998 gemeinsam mit seiner gesamten Großfamilie in ihrem Haus in Prekaz drei Tage lang erbitterten Widerstand gegen schwerste Artillerieeinheiten. Sein Opfer entfachte den albanischen Freiheitskampf endgültig und machte ihn zum unsterblichen Symbol der Unabhängigkeit Kosovos. Der berühmte Ausruf 'Bac, u kry!' bedeutet 'Onkel, es ist vollbracht!'"
    },
    "wusstest-du-teuta": {
        title: "Die Piraten-Königin",
        text: "Königin Teuta regierte im 3. Jahrhundert v. Chr. das mächtige illyrische Reich der Ardiaei. Sie förderte die illyrische Seefahrt und Piraterie so erfolgreich, dass sie die römischen Handelsrouten komplett lahmlegte. Als ein römischer Gesandter sie aufforderte, das Plündern einzustellen, antwortete sie stolz, dass Piraterie laut illyrischem Gesetz vollkommen legal sei, woraufhin Rom ihr den Krieg erklärte!"
    },
    "wusstest-du-teresa": {
        title: "Die albanische Nobelpreisträgerin",
        text: "Nënë Tereza (Mutter Teresa) wurde in Skopje als Tochter einer wohlhabenden albanischen Kaufmannsfamilie aus Prizren geboren. Trotz ihres weltweiten Ruhms vergaß sie nie ihre Herkunft und sagte beim Empfang des Friedensnobelpreises: 'Durch mein Blut bin ich Albanerin, nach meiner Berufung gehöre ich der Welt.' Sie gilt weltweit als Inbegriff der bedingungslosen Nächstenliebe."
    }
};

function initHeroesCodex() {
    const triggers = document.querySelectorAll('.hero-info-trigger');
    const modal = document.getElementById('trivia-modal');
    const modalTitle = document.getElementById('trivia-modal-title');
    const modalText = document.getElementById('trivia-modal-text');
    const closeBtn = document.getElementById('close-trivia-btn');
    
    if (!modal || !modalTitle || !modalText) return;
    
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const key = trigger.getAttribute('data-trivia');
            const data = TRIVIA_DATA[key];
            if (data) {
                modalTitle.innerHTML = `<i class="fa-solid fa-scroll text-glow-gold"></i> ${data.title}`;
                modalText.innerHTML = data.text;
                modal.classList.remove('hidden');
            }
        });
    });
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
}

/* ==========================================================================
   7. Gemini API Settings Management
   ========================================================================== */
function initApiSettings() {
    const openBtn = document.getElementById('open-api-settings');
    const closeBtn = document.getElementById('close-modal-btn');
    const modal = document.getElementById('api-modal');
    const saveBtn = document.getElementById('save-api-key');
    const resetBtn = document.getElementById('reset-api-key');
    const keyInput = document.getElementById('gemini-key-input');
    
    if (!openBtn || !closeBtn || !modal || !saveBtn || !resetBtn || !keyInput) return;
    
    // Load existing key
    const currentKey = localStorage.getItem('gemini_api_key');
    if (currentKey) {
        keyInput.value = currentKey;
        openBtn.classList.add('btn-primary-glowing');
    }
    
    openBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
    });
    
    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
    
    saveBtn.addEventListener('click', () => {
        const key = keyInput.value.trim();
        if (key) {
            localStorage.setItem('gemini_api_key', key);
            openBtn.classList.add('btn-primary-glowing');
            alert("🇽🇰 Gemini API Key erfolgreich gespeichert! ShqipGPT spricht nun live mit intelligentem albanischen Stolz.");
        } else {
            localStorage.removeItem('gemini_api_key');
            openBtn.classList.remove('btn-primary-glowing');
        }
        modal.classList.add('hidden');
    });
    
    resetBtn.addEventListener('click', () => {
        localStorage.removeItem('gemini_api_key');
        keyInput.value = '';
        openBtn.classList.remove('btn-primary-glowing');
        alert("🛡️ API-Schlüssel gelöscht. ShqipGPT nutzt nun wieder den robusten Offline-Patriot-Modus.");
        modal.classList.add('hidden');
    });
}
