export type Sender = "me" | "them";
export type MessageType = "text" | "image";
export type Platform =
  | "imessage"
  | "snapchat"
  | "instagram"
  | "whatsapp"
  | "messenger";

export interface SimMessage {
  id: string;
  sender: Sender;
  type: MessageType;
  content: string; // text or base64 image
  time: string; // "HH:MM" format
  delivered?: boolean;
  read?: boolean;
}

export interface Contact {
  name: string;
  avatar: string | null; // base64
}
