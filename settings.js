
const defaultSettings = {
  assistantName: "Bryan",
  language: "en-IN"
};

function saveSettings() {
  const nameInput = document.getElementById("assistantName");
  const languageInput = document.getElementById("language");

  const name = nameInput.value.trim() || defaultSettings.assistantName;
  const language = languageInput.value;

  localStorage.setItem("assistantName", name);
  localStorage.setItem("assistantLanguage", language);

  return { name, language };
}

function loadSettings() {
  const nameInput = document.getElementById("assistantName");
  const languageInput = document.getElementById("language");

  const savedName = localStorage.getItem("assistantName");
  const savedLanguage = localStorage.getItem("assistantLanguage");

  if (nameInput) {
    nameInput.value = savedName || defaultSettings.assistantName;
  }

  if (languageInput) {
    languageInput.value = savedLanguage || defaultSettings.language;
  }
}

function getAssistantName() {
  return localStorage.getItem("assistantName") || defaultSettings.assistantName;
}

function getAssistantLanguage() {
  return localStorage.getItem("assistantLanguage") || defaultSettings.language;
}

window.addEventListener("DOMContentLoaded", loadSettings);
