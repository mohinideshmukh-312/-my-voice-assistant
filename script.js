
let recognition;

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

function startListening() {
  const status = document.getElementById("status");
  const response = document.getElementById("response");
  const language = document.getElementById("language");

  if (!SpeechRecognition) {
    status.textContent = "Speech recognition is not supported in this browser.";
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = language.value;
  recognition.continuous = false;
  recognition.interimResults = false;

  status.textContent = "Listening...";

  recognition.onresult = (event) => {
    const command = event.results[0][0].transcript.toLowerCase();
    response.textContent = "You said: " + command;
    handleCommand(command);
  };

  recognition.onerror = () => {
    status.textContent = "Please try again.";
  };

  recognition.onend = () => {
    status.textContent = "Tap the microphone to speak.";
  };

  recognition.start();
}

function speak(text) {
  const message = new SpeechSynthesisUtterance(text);
  message.lang = document.getElementById("language").value;
  window.speechSynthesis.speak(message);
}

function handleCommand(command) {
  const response = document.getElementById("response");

  if (command.includes("hello") || command.includes("नमस्कार") || command.includes("नमस्ते")) {
    response.textContent = "Hello! How can I help you?";
    speak("Hello! How can I help you?");
  } 
  else if (command.includes("youtube")) {
    response.textContent = "Opening YouTube...";
    speak("Opening YouTube");
    window.open("https://www.youtube.com", "_blank");
  } 
  else if (command.includes("google")) {
    response.textContent = "Opening Google...";
    speak("Opening Google");
    window.open("https://www.google.com", "_blank");
  } 
  else {
    response.textContent = "I heard: " + command + ". I don't know this command yet.";
    speak("I don't know this command yet.");
  }
}
