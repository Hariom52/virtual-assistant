/* ---------- ELEMENTS ---------- */
let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voiceText");

/* ---------- SAFETY CHECK ---------- */
if (!btn || !content || !voice) {
    alert("HTML elements missing: #btn, #content or #voiceText");
}

/* ---------- TEXT TO SPEECH ---------- */
function speak(text) {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel(); // stop overlap
        let utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-IN";
        utterance.rate = 1;
        utterance.pitch = 1;
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Speech Synthesis not supported");
    }
}

/* ---------- GREETING ---------- */
function wishMe() {
    let hour = new Date().getHours();
    if (hour < 12) {
        speak("Good morning ");
    } else if (hour < 17) {
        speak("Good afternoon ");
    } else {
        speak("Good evening ");
    }
}

window.addEventListener("load", wishMe);

/* ---------- SPEECH RECOGNITION ---------- */
let SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
    alert("Speech Recognition not supported in this browser. Use Chrome.");
}

let recognition = new SpeechRecognition();
recognition.lang = "en-IN";
recognition.continuous = false;
recognition.interimResults = false;

/* ---------- RESULT ---------- */
recognition.onresult = (event) => {
    let transcript = event.results[0][0].transcript;
    content.innerText = transcript;
    takeCommand(transcript.toLowerCase());
};

/* ---------- ERROR ---------- */
recognition.onerror = (event) => {
    console.error(event.error);
    speak("Microphone permission denied or error occurred");
    btn.style.display = "block";
    voice.style.display = "none";
};

/* ---------- BUTTON CLICK ---------- */
btn.addEventListener("click", () => {
    try {
        recognition.start();
        btn.style.display = "none";
        voice.style.display = "block";
    } catch (error) {
        console.log("Recognition already started");
    }
});

/* ---------- COMMAND HANDLER ---------- */
function takeCommand(message) {
    btn.style.display = "block";
    voice.style.display = "none";

    if (message.includes("hello") || message.includes("hey")) {
        speak("Hello Hariom, how can I help you?");
    } 
    else if (message.includes("who are you")) {
        speak("I am Shifra, your virtual assistant created by Hariom");
    } 
    else if (message.includes("open youtube") || message.includes("youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com", "_blank");
    } 
    else if (message.includes("open google") || message.includes("google")) {
        speak("Opening Google");
        window.open("https://www.google.com", "_blank");
    } 
    else if (message.includes("open whatsapp") || message.includes("whatsapp")) {
        speak("Opening WhatsApp");
        window.open("https://web.whatsapp.com", "_blank");
    } 
    else if (message.includes("open facebook") || message.includes("facebook")) {
        speak("Opening Facebook");
        window.open("https://www.facebook.com", "_blank");
    } 
    else if (message.includes("time")) {
        let time = new Date().toLocaleTimeString();
        speak("The time is " + time);
    } 
    else if (message.includes("search")) {
        let query = message.replace("search", "").trim();
        speak("Searching " + query);
        window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }
    else {
        speak("You said " + message);
    }
}
