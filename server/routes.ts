import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertConversationSchema, insertMessageSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";

async function getAssistantReply(userMessage: string): Promise<string> {
  const delay = Math.floor(Math.random() * 1000) + 500;
  
  return new Promise((resolve) => {
    setTimeout(() => {
      if (userMessage === "__SYSTEM_WELCOME__") {
        resolve("Welcome to Dean'z Elite AI. How can I assist you today?");
        return;
      }
      
      const message = userMessage.toLowerCase();
      
      if (message.includes("hello") || message.includes("hi")) {
        resolve("Greetings. I am Dean'z Elite AI. How may I elevate your workflow today?");
      } else if (message.includes("who are you")) {
        resolve("I am Dean'z Elite AI, a sophisticated assistant designed for precision and excellence.");
      } else if (message.includes("help")) {
        resolve("I am capable of extensive analysis, content generation, and strategic advice. Please state your objective.");
      } else {
        const responses = [
          "I've analyzed that request. Here is the optimal solution.",
          "Processing complete. The data suggests a new approach.",
          "Indeed. Let's refine that idea further.",
          "I am at your service. Systems are operating at peak efficiency.",
          "An interesting query. Accessing elite knowledge base...",
          "Affirmative. Executing high-priority task logic.",
          "I can certainly assist with that. Precision is my specialty.",
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        resolve(randomResponse);
      }
    }, delay);
  });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/conversations", async (req, res) => {
    try {
      const data = insertConversationSchema.parse(req.body);
      const conversation = await storage.createConversation(data);
      res.json(conversation);
    } catch (error: any) {
      const validationError = fromError(error);
      res.status(400).json({ message: validationError.message });
    }
  });

  app.get("/api/conversations", async (_req, res) => {
    try {
      const conversationList = await storage.listConversations();
      res.json(conversationList);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/conversations/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const conversation = await storage.getConversation(id);
      
      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }
      
      res.json(conversation);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/conversations/:id/messages", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const messageList = await storage.getMessagesByConversation(id);
      res.json(messageList);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { conversationId, message } = req.body;
      
      if (!conversationId || !message) {
        return res.status(400).json({ message: "conversationId and message are required" });
      }

      const userMessageData = insertMessageSchema.parse({
        conversationId: parseInt(conversationId),
        role: "user",
        content: message,
      });
      
      const userMessage = await storage.createMessage(userMessageData);
      
      const reply = await getAssistantReply(message);
      
      const assistantMessageData = insertMessageSchema.parse({
        conversationId: parseInt(conversationId),
        role: "assistant",
        content: reply,
      });
      
      const assistantMessage = await storage.createMessage(assistantMessageData);
      
      res.json({
        userMessage,
        assistantMessage,
      });
    } catch (error: any) {
      const validationError = fromError(error);
      res.status(400).json({ message: validationError.message });
    }
  });

  return httpServer;
}
