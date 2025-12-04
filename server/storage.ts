import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client
 * Uses the URL and anon key you added in App Secrets:
 *  - SUPABASE_URL
 *  - SUPABASE_ANON_KEY
 */
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing SUPABASE_URL or SUPABASE_ANON_KEY environment variables");
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Basic shapes for our data coming from Supabase
type ConversationRow = {
  id: string;          // uuid
  title: string | null;
  created_at: string;
};

type MessageRow = {
  id: string;               // uuid
  conversation_id: string;  // uuid
  role: "user" | "assistant" | "system";
  content: string;
  created_at: string;
};

const storage = {
  /** Create a new conversation */
  async createConversation(data: { title: string }) {
    const { data: row, error } = await supabase
      .from("conversations")
      .insert({ title: data.title })
      .select("*")
      .single<ConversationRow>();

    if (error) {
      console.error("Supabase createConversation error:", error);
      throw error;
    }

    return {
      id: row.id,
      title: row.title,
      createdAt: row.created_at,
    };
  },

  /** List all conversations (newest first) */
  async listConversations() {
    const { data, error } = await supabase
      .from("conversations")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase listConversations error:", error);
      throw error;
    }

    const rows = (data ?? []) as ConversationRow[];

    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      createdAt: row.created_at,
    }));
  },

  /** Get a single conversation by id */
  async getConversation(id: string) {
    const { data, error } = await supabase
      .from("conversations")
      .select("*")
      .eq("id", id)
      .maybeSingle<ConversationRow>();

    if (error) {
      console.error("Supabase getConversation error:", error);
      throw error;
    }

    if (!data) return null;

    return {
      id: data.id,
      title: data.title,
      createdAt: data.created_at,
    };
  },

  /** Get all messages for a conversation */
  async getMessagesByConversation(conversationId: string) {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Supabase getMessagesByConversation error:", error);
      throw error;
    }

    const rows = (data ?? []) as MessageRow[];

    return rows.map((row) => ({
      id: row.id,
      conversationId: row.conversation_id,
      role: row.role,
      content: row.content,
      createdAt: row.created_at,
    }));
  },

  /** Create a single message */
  async createMessage(data: {
    conversationId: string;
    role: "user" | "assistant" | "system";
    content: string;
  }) {
    const { data: row, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: data.conversationId,
        role: data.role,
        content: data.content,
      })
      .select("*")
      .single<MessageRow>();

    if (error) {
      console.error("Supabase createMessage error:", error);
      throw error;
    }

    return {
      id: row.id,
      conversationId: row.conversation_id,
      role: row.role,
      content: row.content,
      createdAt: row.created_at,
    };
  },
};

export default storage;