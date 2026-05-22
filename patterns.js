// Predefined trained patterns for commercial use
const patterns = [
  {
    tag: "greeting",
    keywords: ["hello", "hi", "hey", "good morning", "salam"],
    response: "Hello! 👋 Welcome! I am SmartBot. How can I help you today?"
  },
  {
    tag: "pricing",
    keywords: ["price", "pricing", "cost", "how much", "plan"],
    response: "💰 Our Plans:\n• Free — $0/month\n• Pro — $29/month\n• Enterprise — Custom\nWant more details?"
  },
  {
    tag: "features",
    keywords: ["feature", "features", "what can you do", "services"],
    response: "🛠 I can help you with:\n✅ Answer questions instantly\n✅ Guide through our services\n✅ 24/7 support"
  },
  {
    tag: "contact",
    keywords: ["contact", "support", "help", "email", "phone"],
    response: "📞 Contact Us:\n• Email: support@mysite.com\n• Phone: +92-300-1234567\n• Hours: Mon-Fri 9am-6pm"
  },
  {
    tag: "about",
    keywords: ["about", "who are you", "what are you"],
    response: "🤖 I am SmartBot — an AI chatbot built for CodeAlpha Task 4!\nPowered by Claude AI."
  },
  {
    tag: "thanks",
    keywords: ["thank", "thanks", "thank you", "great"],
    response: "You're welcome! 😊 Anything else I can help with?"
  },
  {
    tag: "goodbye",
    keywords: ["bye", "goodbye", "see you", "exit"],
    response: "Goodbye! 👋 Have a wonderful day!"
  }
];

function matchPattern(userInput) {
  const lower = userInput.toLowerCase().trim();
  for (const pattern of patterns) {
    for (const keyword of pattern.keywords) {
      if (lower.includes(keyword)) {
        console.log(`✅ Pattern matched: [${pattern.tag}]`);
        return pattern.response;
      }
    }
  }
  console.log("🤖 No pattern — using AI...");
  return null;
}

module.exports = { matchPattern };