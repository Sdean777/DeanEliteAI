// Mock AI Service
// Simulates a backend call to an AI model

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

// Mock responses for "Elite" persona
const ELITE_RESPONSES = [
  "I've analyzed that request. Here is the optimal solution.",
  "Processing complete. The data suggests a new approach.",
  "Indeed. Let's refine that idea further.",
  "I am at your service. Systems are operating at peak efficiency.",
  "An interesting query. Accessing elite knowledge base...",
  "Affirmative. Executing high-priority task logic.",
  "I can certainly assist with that. Precision is my specialty.",
];

export async function getAssistantReply(history: ChatMessage[]): Promise<string> {
  // Simulate network delay (500ms - 1500ms)
  const delay = Math.floor(Math.random() * 1000) + 500;
  
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simple logic to make it feel slightly responsive
      const lastUserMessage = history[history.length - 1]?.content.toLowerCase() || "";
      
      if (lastUserMessage.includes("hello") || lastUserMessage.includes("hi")) {
        resolve("Greetings. I am Dean’z Elite AI. How may I elevate your workflow today?");
      } else if (lastUserMessage.includes("who are you")) {
        resolve("I am Dean’z Elite AI, a sophisticated assistant designed for precision and excellence.");
      } else if (lastUserMessage.includes("help")) {
        resolve("I am capable of extensive analysis, content generation, and strategic advice. Please state your objective.");
      } else {
        // Return a random "elite" response
        const randomResponse = ELITE_RESPONSES[Math.floor(Math.random() * ELITE_RESPONSES.length)];
        resolve(randomResponse);
      }
    }, delay);
  });
}
