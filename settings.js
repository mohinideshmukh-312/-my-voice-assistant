
const DEFAULT_NAME = "AIpilot";
const DEFAULT_LANGUAGE = "en-IN";

function saveSettings() {
  const nameInput = document.getElementById("assistantName");
  const languageInput = document.getElementById("language");

  const name = nameInput.value.trim() || DEFAULT_NAME;
  const language = languageInput.value;

  localStorage.setItem("assistantName", name);
  localStorage.setItem("assistantLanguage", language);

  return { name, language };
}

function loadSettings() {
  const nameInput = document.getElementById("assistantName");
  const languageInput = document.getElementById("language");
  const heading = document.getElementById("heading");

  const savedName =
    localStorage.getItem("assistantName") || DEFAULT_NAME;

  const savedLanguage =
    localStorage.getItem("assistantLanguage") || DEFAULT_LANGUAGE;

  if (nameInput) nameInput.value = savedName;
  if (languageInput) languageInput.value = savedLanguage;

  if (heading) heading.textContent = savedName + " Assistant";
}

function getAssistantName() {
  return localStorage.getItem("assistantName") || DEFAULT_NAME;
}

function getAssistantLanguage() {
  return localStorage.getItem("assistantLanguage") || DEFAULT_LANGUAGE;
}

document.addEventListener("DOMContentLoaded", loadSettings);
