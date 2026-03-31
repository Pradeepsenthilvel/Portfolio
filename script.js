const typingTextElement = document.getElementById("typing-text");
const phrases = [
    "Certified MERN Stack Developer...",
    "Aspiring Java Developer...",
    "Fluent in C & Python...",
    "Architecting Backend Systems..."
];
let phraseIndex = 0; let charIndex = 0; let isDeleting = false;

function typeWriter() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
        typingTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }
    let typeSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000; isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; typeSpeed = 500;
    }
    setTimeout(typeWriter, typeSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeWriter, 1000);
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.id === 'skills') {
                entry.target.classList.add('visible');
            }
            observer.unobserve(entry.target); // CRITICAL: Stop observing once visible to prevent scroll lag
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in, .section').forEach((el) => observer.observe(el));

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// --- WHATSAPP CONFIGURATION ---
// Replace the number below with your actual phone number (include country code without + or spaces)
const WHATSAPP_NUMBER = "919363354783"; 

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const whatsappBtn = document.getElementById('whatsapp-btn');

function updateWhatsAppLink() {
    if (!whatsappBtn) return;
    const name = nameInput && nameInput.value ? nameInput.value : '';
    const email = emailInput && emailInput.value ? emailInput.value : '';
    const message = messageInput && messageInput.value ? messageInput.value : '';
    
    // Construct the WhatsApp message payload dynamically
    const text = `Hi Pradeepan, this is ${name} (${email}).\n\n${message}`;
    const encodedText = encodeURIComponent(text);
    whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
}

// Bind input event listeners to update the link seamlessly as they type
if (nameInput) nameInput.addEventListener('input', updateWhatsAppLink);
if (emailInput) emailInput.addEventListener('input', updateWhatsAppLink);
if (messageInput) messageInput.addEventListener('input', updateWhatsAppLink);

// Initialize link instantly
updateWhatsAppLink();

if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
        const originalText = whatsappBtn.textContent;
        whatsappBtn.textContent = 'Success: WhatsApp Opened()';
        whatsappBtn.style.color = 'var(--accent-tertiary)';
        
        // Visual confirmation reset and clearing inputs
        setTimeout(() => {
            whatsappBtn.textContent = originalText;
            whatsappBtn.style.color = '';
            if (nameInput) nameInput.value = '';
            if (emailInput) emailInput.value = '';
            if (messageInput) messageInput.value = '';
            updateWhatsAppLink(); // reset the link payload
        }, 3000);
    });
}

// --- CHATBOT LOGIC ---
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotSend = document.getElementById('chatbot-send');
const chatbotMessages = document.getElementById('chatbot-messages');

if (chatbotToggle && chatbotWindow) {
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
        if (chatbotWindow.classList.contains('active')) {
            chatbotInput.focus();
        }
    });

    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
    });

    const botResponses = {
        // Positive Triggers
        "skills": "Pradeepan is a highly skilled, certified MERN Stack developer (MongoDB, Express, React, Node.js) with a strong foundation in Java, Python, and C.",
        "about": "Pradeepan is a dedicated software engineer focused on building elegant, scalable web applications and mastering enterprise-level architecture.",
        "contact": "You can easily reach Pradeepan by using the contact form to message his WhatsApp directly, or connect via LinkedIn!",
        "hello": "System initialized. Hello! I am PradBot. Ask me about Pradeepan's 'skills', 'experience', or why you should 'hire' him.",
        "hi": "Hi there! I am PradBot. I can answer questions about Pradeepan's technical capabilities.",
        "projects": "Pradeepan's code speaks for itself. You can find his rigorous, logical projects on his GitHub profile above.",
        "java": "Pradeepan is actively mastering Java, applying his deep understanding of logic and OOP to build heavy-duty software systems.",
        "thank": "You're very welcome! If you're looking for an excellent developer, definitely reach out to Pradeepan.",
        "experience": "Pradeepan has certified expertise in the MERN stack and is constantly building, learning, and tackling complex logic problems to expand his experience.",
        "hire": "You should definitely hire Pradeepan! He is an exceptionally fast learner, a dedicated problem solver, and brings tremendous value to any engineering team.",
        
        // Negative / Challenge Keyword Handlers (Turning negatives into positives)
        "bad": "Pradeepan doesn't settle for 'bad' code. He actively seeks feedback, refactors relentlessly, and turns every challenge into an elegant solution.",
        "weak": "Pradeepan believes that recognized weaknesses are just future strengths. He tackles his learning curves head-on and adapts to new technologies at lightning speed.",
        "fail": "In software engineering, failure is just debugging. Pradeepan approaches every bug and failure as a learning opportunity to build robust, flawless systems.",
        "slow": "Pradeepan prioritizes writing clean, scalable, and highly optimized code, ensuring his web applications and algorithms run blazingly fast.",
        "worst": "Pradeepan is committed to delivering only the highest standard of work. He constantly studies modern architectures to avoid bad practices.",
        "hate": "Pradeepan approaches software with an open, logical mind and thrives in environments where constructive feedback drives team success.",

        // Location / Origin
        "from": "Pradeepan's native place is Pondicherry, but he is currently residing and building software in Chennai.",
        "location": "Pradeepan's native place is Pondicherry, but he is currently residing and building software in Chennai.",
        "place": "Pradeepan's native place is Pondicherry, but he is currently residing in Chennai.",
        "where": "Pradeepan's native place is Pondicherry, but he is currently residing in Chennai.",
        "reside": "Pradeepan's native place is Pondicherry, but he is currently residing in Chennai.",
        "live": "Pradeepan's native place is Pondicherry, but he is currently residing in Chennai."
    };

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        if (sender === 'bot') {
            msgDiv.innerHTML = `<span class="prompt">></span> ${text}`;
        } else {
            msgDiv.textContent = text;
        }
        chatbotMessages.appendChild(msgDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function processInput() {
        const text = chatbotInput.value.trim().toLowerCase();
        if (!text) return;

        addMessage(chatbotInput.value, 'user');
        chatbotInput.value = '';

        setTimeout(() => {
            // == EASTER EGGS ==
            if (text === "sudo su" || text === "sudo -i") {
                document.body.classList.add('red-alert');
                addMessage("ROOT PRIVILEGES GRANTED. OVERRIDING SYSTEM COLORS TO CRITICAL.", "bot");
                return;
            }
            if (text === "exit" || text === "clear") {
                document.body.classList.remove('red-alert');
                chatbotMessages.innerHTML = '';
                addMessage("Console cleared. Normal mode restored.", "bot");
                return;
            }
            if (text === "sudo rm -rf /") {
                addMessage("NICE TRY! Pradeepan's architecture is strongly defended against destructive commands.", "bot");
                return;
            }

            // Ultimate positive catch-all if command is totally unrecognized
            let response = "I don't have enough data to compute that specific question, but I can assure you 100% that Pradeepan is a phenomenal and adaptable developer! Try asking about his 'skills' or how to 'hire' him.";
            
            for (const key in botResponses) {
                if (text.includes(key)) {
                    response = botResponses[key];
                    break;
                }
            }
            addMessage(response, 'bot');
        }, 600); // Simulate API thinking delay
    }

    chatbotSend.addEventListener('click', processInput);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') processInput();
    });
}

/* === 1. BOOT SEQUENCE === */
const bootScreen = document.getElementById('boot-screen');
const bootText = document.getElementById('boot-text');
const bootLines = [
    "[OK] Booting PradeepanOS v2.0...",
    "[OK] Allocating memory...",
    "[OK] Initializing DOM modules...",
    "[OK] Compiling MERN stack assets...",
    "[OK] Connecting to Java Virtual Machine...",
    "[WARN] Bypassing security protocols...",
    "ACCESS GRANTED."
];

let bootLineIndex = 0;
function playBootSequence() {
    if (!bootScreen || !bootText) return;
    if (bootLineIndex < bootLines.length) {
        bootText.innerHTML += bootLines[bootLineIndex] + "<br>";
        bootLineIndex++;
        setTimeout(playBootSequence, Math.random() * 200 + 100);
    } else {
        setTimeout(() => {
            bootScreen.style.opacity = '0';
            setTimeout(() => bootScreen.remove(), 500); // destroy div
        }, 500);
    }
}
// Run boot sequence instantly
window.addEventListener('load', playBootSequence);

/* === 2. MATRIX RAIN === */
const canvas = document.getElementById('matrix-bg');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%\"'#&_(),.;:?!\\|{}<>[]^~";
    const font_size = 14;
    const columns = canvas.width / font_size;
    const drops = [];
    for (let x = 0; x < columns; x++) drops[x] = 1;

    function drawMatrix() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Adapt to easter egg
        ctx.fillStyle = document.body.classList.contains('red-alert') ? "#ff003c" : "#0f0";
        ctx.font = font_size + "px monospace";
        for (let i = 0; i < drops.length; i++) {
            const text = letters.charAt(Math.floor(Math.random() * letters.length));
            ctx.fillText(text, i * font_size, drops[i] * font_size);
            if (drops[i] * font_size > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    setInterval(drawMatrix, 70); // Throttled from 33ms to 70ms to drastically reduce CPU load on scroll
    window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
}

/* === 3. VS CODE PROJECTS === */
const projectData = {
    mern: {
        title: "ECommerce.jsx",
        color: "#61dafb",
        icon: "fab fa-react",
        code: `import React from 'react';\n\n// Full-Stack MERN E-Commerce Platform\nconst ECommerce = () => {\n  return (\n    <div>\n      <h1>Built with MongoDB, Express, React, NodeJS</h1>\n      <ul>\n        <li>JWT Authentication & Security</li>\n        <li>Redux State Management</li>\n        <li>RESTful API Architecture</li>\n      </ul>\n    </div>\n  );\n};\nexport default ECommerce;`
    },
    java: {
        title: "ServerApp.java",
        color: "#b07219",
        icon: "fab fa-java",
        code: `package com.pradeepan.system;\n\npublic class ServerApp {\n    public static void main(String[] args) {\n        System.out.println("Initializing Enterprise JVM Server...");\n        \n        // As an aspiring Java Developer,\n        // I focus on Object-Oriented paradigms\n        // and robust backend architectures.\n        Server server = new Server(8080);\n        server.start();\n    }\n}`
    },
    python: {
        title: "DataScript.py",
        color: "#3776ab",
        icon: "fab fa-python",
        code: `import json\nimport sys\n\ndef analyze_data(filepath):\n    \"\"\"Reads and processes large datasets.\"\"\"\n    print(f"Loading matrix logic from {filepath}")\n    # Python is excellent for automation\n    # and algorithmic problem solving.\n    return {"status": "Success", "dev": "Pradeepan"}\n\nif __name__ == "__main__":\n    analyze_data("./core_logic.json")`
    }
};

const fileItems = document.querySelectorAll('.file-item');
const tabTitle = document.getElementById('tab-title');
const editorContent = document.getElementById('editor-content');

if (fileItems.length > 0) {
    fileItems.forEach(item => {
        item.addEventListener('click', () => {
            fileItems.forEach(f => f.classList.remove('active'));
            item.classList.add('active');
            const key = item.getAttribute('data-file');
            const data = projectData[key];
            
            tabTitle.innerHTML = `<i class="${data.icon}" style="color: ${data.color};"></i> ${data.title}`;
            
            // Custom syntax highlighting logic
            let rawCode = data.code
                .replace(/</g, "&lt;").replace(/>/g, "&gt;")
                .replace(/\b(import|from|const|let|return|export|default|package|public|class|static|void|def|if|import)\b/g, "<span style='color:#c678dd;'>$1</span>")
                .replace(/\b(System|out|println|print|json|sys)\b/g, "<span style='color:#e5c07b;'>$1</span>")
                .replace(/(["'`].*?["'`])/g, "<span style='color:#98c379;'>$1</span>")
                .replace(/(\/\/.*|#.*)/g, "<span style='color:#7f848e;'>$1</span>");
            
            editorContent.innerHTML = `<pre><code>${rawCode}</code></pre>`;
        });
    });
}

/* Cursor removed for immense performance gain */

/* === 5. SYSTEM RESOURCE HUD (Fake simulation for aesthetics) === */
const cpuLoad = document.getElementById('cpu-load');
const ramLoad = document.getElementById('ram-load');
const uptimeEl = document.getElementById('uptime');
const pingStats = document.getElementById('ping-stats');

if (cpuLoad) {
    let seconds = 0;
    setInterval(() => {
        seconds++;
        uptimeEl.innerText = `${seconds}s`;
        
        // Randomize CPU, RAM, and PING slightly to look like active live monitoring
        if (Math.random() > 0.4) {
            cpuLoad.innerText = Math.floor(Math.random() * 12 + 2) + '%';
        }
        if (Math.random() > 0.6) {
            ramLoad.innerText = Math.floor(Math.random() * 150 + 80) + 'MB';
        }
        if (Math.random() > 0.7) {
            pingStats.innerText = Math.floor(Math.random() * 8 + 8) + 'ms';
        }
    }, 1000);
}

/* === 6. "HACKER" DECRYPTION GLITCH EFFECT === */
const glitchElements = document.querySelectorAll('.section-title h2, .logo-text');
const glitchChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/";

glitchElements.forEach(el => {
    el.dataset.original = el.innerText;
    
    el.addEventListener('mouseenter', () => {
        let iterations = 0;
        clearInterval(el.glitchInterval);
        
        el.glitchInterval = setInterval(() => {
            el.innerText = el.dataset.original.split("")
                .map((char, index) => {
                    // Only scramble characters that haven't been "decrypted" yet
                    if (index < iterations) return el.dataset.original[index];
                    return glitchChars[Math.floor(Math.random() * glitchChars.length)];
                })
                .join("");
            
            if (iterations >= el.dataset.original.length) {
                clearInterval(el.glitchInterval);
                el.innerText = el.dataset.original; // lock the correct phrasing
            }
            iterations += 1 / 2; // speed of the decryption wipe
        }, 30);
    });
});
