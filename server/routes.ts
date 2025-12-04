import type { Express } from "express";
import type { Server } from "http";
import storage from "./storage";
import { insertConversationSchema, insertMessageSchema } from "@shared/schema";
import type { InsertConversation, InsertMessage } from "@shared/schema";
import { fromError } from "zod-validation-error";
import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const claude = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});
async function getAssistantReply(userMessage: string): Promise<string> {
  try {
    const completion = await client.responses.create({
      model: "gpt-5.1",
      input: [
        {
          role: "system",
          content:
            "You are Dean’z Elite AI — a highly advanced assistant that provides deep, detailed, powerful explanations. Always respond with clarity, structure, and full reasoning unless asked to shorten your answer.",
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
      max_output_tokens: 2048,
    });

    return completion.output_text;
  } catch (error) {
    console.error("AI Error:", error);
    return "I'm sorry — I couldn't process that request.";
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Create a new conversation
  app.post("/api/conversations", async (req, res) => {
    try {
      const data: InsertConversation = insertConversationSchema.parse(req.body);
      const conversation = await storage.createConversation(data);
      res.json(conversation);
    } catch (error: any) {
      const validationError = fromError(error);
      res.status(400).json({ message: validationError.message });
    }
  });

  // List all conversations (newest first)
  app.get("/api/conversations", async (_req, res) => {
    try {
      const conversationList = await storage.listConversations();
      res.json(conversationList);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get a single conversation by id (UUID string)
  app.get("/api/conversations/:id", async (req, res) => {
    try {
      const id = req.params.id; // string UUID
      const conversation = await storage.getConversation(id);

      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }

      res.json(conversation);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get all messages for a conversation
  app.get("/api/conversations/:id/messages", async (req, res) => {
    try {
      const id = req.params.id;
      const messageList = await storage.getMessagesByConversation(id);
      res.json(messageList);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Chat endpoint: save user + assistant messages
  app.post("/api/chat", async (req, res) => {
    try {
      const { conversationId, message } = req.body;

      if (!conversationId || !message) {
        return res
          .status(400)
          .json({ message: "conversationId and message are required" });
      }

      // Validate and shape the incoming user message for DB
      const userMessageData: InsertMessage = insertMessageSchema.parse({
        conversationId,
        role: "user",
        content: message,
      });

      const userMessage = await storage.createMessage(userMessageData);

      // Get assistant reply from OpenAI
      const reply = await getAssistantReply(message);

      // Validate + save assistant message
      const assistantMessageData: InsertMessage = insertMessageSchema.parse({
        conversationId,
        role: "assistant",
        content: reply,
      });

      const assistantMessage = await storage.createMessage(
        assistantMessageData
      );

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