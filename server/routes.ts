import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertConversationSchema, insertMessageSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
async function getAssistantReply(userMessage: string): Promise<string> {
  try {
    const completion = await client.responses.create({
      model: "gpt-5.1",
      input: [
        {
          role: "system",
          content:
            "You are Dean’z Elite AI — a highly advanced assistant that provides deep, detailed, powerful explanations. Always respond with clarity, structure, and full reasoning unless asked to shorten your answer."
        },
        {
          role: "user",
          content: userMessage
        }
      ],
      max_output_tokens: 2048
    });

    return completion.output_text;
  } catch (error) {
    console.error("AI Error:", error);
    return "I’m sorry — I couldn’t process that request.";
  }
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
