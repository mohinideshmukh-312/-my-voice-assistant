
function assistantReply(message) {
  const name = getAssistantName();
  const language = getAssistantLanguage();

  const replies = {
    "en-IN": {
      hello: `Hello! I am ${name}. How can I help you?`,
      time: `The current time is ${new Date().toLocaleTimeString()}.`,
      date: `Today is ${new Date().toLocaleDateString()}.`,
      unknown: "Sorry, I don't understand that command yet."
    },
    "hi-IN": {
      hello: `नमस्ते! मैं ${name} हूँ। मैं आपकी क्या मदद कर सकता हूँ?`,
      time: `अभी समय ${new Date().toLocaleTimeString("en-IN")} है।`,
      date: `आज की तारीख ${new Date().toLocaleDateString("hi-IN")} है।`,
      unknown: "माफ कीजिए, मुझे यह कमांड समझ नहीं आया।"
    },
    "mr-IN": {
      hello: `नमस्कार! मी ${name} आहे. मी तुमची काय मदत करू?`,
      time: `आत्ताची वेळ ${new Date().toLocaleTimeString("en-IN")} आहे.`,
      date: `आजची तारीख ${new Date().toLocaleDateString("mr-IN")} आहे.`,
      unknown: "माफ करा, मला ही कमांड समजली नाही."
    }
  };

  const text = message.toLowerCase();
  const reply = replies[language] || replies["en-IN"];

  if (
    text.includes("hello") ||
    text.includes("नमस्कार") ||
    text.includes("नमस्ते") ||
    text.includes("hi")
  ) {
    return reply.hello;
  }

  if (text.includes("time") || text.includes("वेळ") || text.includes("समय")) {
    return reply.time;
  }

  if (text.includes("date") || text.includes("तारीख")) {
    return reply.date;
  }

  return reply.unknown;
}
