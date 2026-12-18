
let recognition = null;
let isListening = false;

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

function speak(message) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const voiceMessage = new SpeechSynthesisUtterance(message);
  voiceMessage.lang = getAssistantLanguage();
  voiceMessage.rate = 1;
  voiceMessage.pitch = 1;

  window.speechSynthesis.speak(voiceMessage);
}

function updateStatus(message) {
  const status = document.getElementById("status");
  if (status) status.textContent = message;
}

function showResponse(message) {
  const response = document.getElementById("response");
  if (response) response.textContent = message;
}

function startListening() {
  if (!SpeechRecognition) {
    updateStatus("Speech recognition is not supported. Try Chrome.");
    showResponse("Please open this website in Google Chrome.");
    return;
  }

  if (isListening) {
    recognition.stop();
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = getAssistantLanguage();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;
    updateStatus("Listening... Speak now!");
  };

  recognition.onresult = (event) => {
    const command =
      event.results[0][0].transcript.trim().toLowerCase();

    showResponse("You said: " + command);
    handleCommand(command);
  };

  recognition.onerror = (event) => {
    updateStatus("Error: " + event.error);
  };

  recognition.onend = () => {
    isListening = false;
    updateStatus("Tap microphone to speak again.");
  };

  try {
    recognition.start();
  } catch (error) {
    updateStatus("Please try again.");
  }
}

function handleCommand(command) {
  const text = command.toLowerCase();

  if (
    text.includes("youtube") ||
    text.includes("यूट्यूब")
  ) {
    showResponse("Opening YouTube...");
    speak("Opening YouTube");
    window.open("https://www.youtube.com", "_blank");
    return;
  }

  if (
    text.includes("google") ||
    text.includes("गूगल")
  ) {
    showResponse("Opening Google...");
    speak("Opening Google");
    window.open("https://www.google.com", "_blank");
    return;
  }

  if (
    text.includes("chrome") ||
    text.includes("browser")
  ) {
    showResponse("Opening Google...");
    speak("Opening Google");
    window.open("https://www.google.com", "_blank");
    return;
  }

  const answer = assistantReply(command);

  showResponse(answer);
  speak(answer);
}

document.addEventListener("DOMContentLoaded", () => {
  updateStatus("Tap microphone to start.");

  const nameInput = document.getElementById("assistantName");

  if (nameInput) {
    nameInput.addEventListener("input", () => {
      const heading = document.getElementById("heading");
      if (heading) {
        heading.textContent =
          (nameInput.value.trim() || "Bryan") + " Assistant";
      }
    });
  }
});
