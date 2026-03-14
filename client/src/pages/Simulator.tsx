import React, { useState } from "react";
import { Contact, SimMessage, Platform } from "@/lib/simulator-types";
import IMessagePreview from "@/components/IMessagePreview";
import SimulatorEditor from "@/components/SimulatorEditor";
import { MessageSquare, Sun, Moon } from "lucide-react";

const INITIAL_CONTACT: Contact = {
  name: "Emma Martin",
  avatar: null,
};

const INITIAL_MESSAGES: SimMessage[] = [
  {
    id: "1",
    sender: "them",
    type: "text",
    content: "Salut ! T'es libre ce soir ?",
    time: "18:32",
  },
  {
    id: "2",
    sender: "me",
    type: "text",
    content: "Ouais pourquoi ?",
    time: "18:33",
  },
  {
    id: "3",
    sender: "them",
    type: "text",
    content: "On fait un truc avec les autres, tu viens ?",
    time: "18:33",
  },
  {
    id: "4",
    sender: "me",
    type: "text",
    content: "Avec plaisir ! À quelle heure ?",
    time: "18:35",
  },
  {
    id: "5",
    sender: "them",
    type: "text",
    content: "20h chez moi 🎉",
    time: "18:36",
  },
  {
    id: "6",
    sender: "me",
    type: "text",
    content: "Parfait, j'arrive !",
    time: "18:37",
    delivered: true,
  },
];

const PLATFORMS: { id: Platform; label: string; available: boolean }[] = [
  { id: "imessage", label: "iMessage", available: true },
  { id: "snapchat", label: "Snapchat", available: false },
  { id: "instagram", label: "Instagram", available: false },
  { id: "whatsapp", label: "WhatsApp", available: false },
  { id: "messenger", label: "Messenger", available: false },
];

export default function Simulator() {
  const [contact, setContact] = useState<Contact>(INITIAL_CONTACT);
  const [messages, setMessages] = useState<SimMessage[]>(INITIAL_MESSAGES);
  const [platform, setPlatform] = useState<Platform>("imessage");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
      {/* ── Top Bar ───────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200 flex-shrink-0 z-10">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-500 rounded-xl flex items-center justify-center shadow-sm">
            <MessageSquare size={16} className="text-white" />
          </div>
          <span className="font-bold text-gray-900 text-lg tracking-tight">
            Fake Message
          </span>
        </div>

        {/* Dark mode toggle + Platform tabs */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-all ${
              darkMode
                ? "bg-gray-800 text-yellow-400"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
            title={darkMode ? "Mode jour" : "Mode nuit"}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
          {PLATFORMS.map((p) => (
            <div key={p.id} className="relative group">
              <button
                onClick={() => p.available && setPlatform(p.id)}
                disabled={!p.available}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  platform === p.id
                    ? "bg-white text-blue-600 shadow-sm"
                    : p.available
                      ? "text-gray-600 hover:text-gray-900"
                      : "text-gray-400 cursor-not-allowed"
                }`}
              >
                {p.label}
              </button>
              {!p.available && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  bientôt
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
                </div>
              )}
            </div>
          ))}
          </div>
        </div>
      </header>

      {/* ── Main Split Layout ─────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel: Editor (40%) */}
        <div className="w-[40%] overflow-y-auto border-r border-gray-200 bg-gray-50 p-6">
          <SimulatorEditor
            contact={contact}
            messages={messages}
            onContactChange={setContact}
            onMessagesChange={setMessages}
          />
        </div>

        {/* Right panel: Preview (60%) */}
        <div className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-8">
          <div
            style={{
              transform: "scale(var(--phone-scale, 1))",
              transformOrigin: "center center",
            }}
            className="phone-scale-wrapper"
          >
            <IMessagePreview contact={contact} messages={messages} darkMode={darkMode} />
          </div>
        </div>
      </div>

      {/* Responsive scale style */}
      <style>{`
        @media (max-height: 900px) {
          .phone-scale-wrapper { --phone-scale: 0.85; }
        }
        @media (max-height: 750px) {
          .phone-scale-wrapper { --phone-scale: 0.7; }
        }
        @media (max-height: 650px) {
          .phone-scale-wrapper { --phone-scale: 0.6; }
        }
      `}</style>
    </div>
  );
}
