import type { Conversation, Message } from "@shared/schema";

export async function createConversation(title?: string): Promise<Conversation> {
  const response = await fetch("/api/conversations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: title || "New Conversation" }),
  });

  if (!response.ok) {
    throw new Error("Failed to create conversation");
  }

  return response.json();
}

export async function getConversationMessages(conversationId: number): Promise<Message[]> {
  const response = await fetch(`/api/conversations/${conversationId}/messages`);
  
  if (!response.ok) {
    throw new Error("Failed to fetch messages");
  }

  return response.json();
}

export async function sendChatMessage(conversationId: number, message: string): Promise<{
  userMessage: Message;
  assistantMessage: Message;
}> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId, message }),
  });

  if (!response.ok) {
    throw new Error("Failed to send message");
  }

  return response.json();
}
