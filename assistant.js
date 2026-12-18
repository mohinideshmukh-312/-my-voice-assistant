
function assistantReply(command) {
  const language = getAssistantLanguage();
  const name = getAssistantName();
  const text = command.toLowerCase();

  const replies = {
    "en-IN": {
      hello: `Hello! I am ${name}. How can I help you?`,
      time: `The current time is ${new Date().toLocaleTimeString("en-IN")}.`,
      date: `Today's date is ${new Date().toLocaleDateString("en-IN")}.`,
      thanks: "You're welcome!",
      unknown: "Sorry, I don't understand this command yet."
    },

    "hi-IN": {
      hello: `नमस्ते! मैं ${name} हूँ। मैं आपकी क्या मदद कर सकता हूँ?`,
      time: `अभी समय ${new Date().toLocaleTimeString("hi-IN")} है।`,
      date: `आज की तारीख ${new Date().toLocaleDateString("hi-IN")} है।`,
      thanks: "आपका स्वागत है!",
      unknown: "माफ कीजिए, मुझे यह कमांड समझ नहीं आया।"
    },

    "mr-IN": {
      hello: `नमस्कार! मी ${name} आहे. मी तुमची काय मदत करू?`,
      time: `आत्ताची वेळ ${new Date().toLocaleTimeString("mr-IN")} आहे.`,
      date: `आजची तारीख ${new Date().toLocaleDateString("mr-IN")} आहे.`,
      thanks: "तुमचे स्वागत आहे!",
      unknown: "माफ करा, मला ही कमांड समजली नाही."
    }
  };

  const reply = replies[language] || replies["en-IN"];

  if (
    text.includes("hello") ||
    text.includes("hi") ||
    text.includes("नमस्कार") ||
    text.includes("नमस्ते") ||
    text.includes("हॅलो")
  ) {
    return reply.hello;
  }

  if (
    text.includes("time") ||
    text.includes("वेळ") ||
    text.includes("समय")
  ) {
    return reply.time;
  }

  if (
    text.includes("date") ||
    text.includes("तारीख") ||
    text.includes("दिनांक")
  ) {
    return reply.date;
  }

  if (
    text.includes("thank") ||
    text.includes("धन्यवाद") ||
    text.includes("शुक्रिया")
  ) {
    return reply.thanks;
  }

  return reply.unknown;
}
