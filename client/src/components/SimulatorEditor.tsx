import React, { useState, useRef } from "react";
import {
  Contact,
  SimMessage,
  Sender,
  MessageType,
} from "@/lib/simulator-types";
import { Pencil, Trash2, Plus, Check, X } from "lucide-react";

interface SimulatorEditorProps {
  contact: Contact;
  messages: SimMessage[];
  onContactChange: (c: Contact) => void;
  onMessagesChange: (m: SimMessage[]) => void;
}

interface MessageFormState {
  sender: Sender;
  time: string;
  type: MessageType;
  content: string;
  delivered?: boolean;
  read?: boolean;
}

const emptyForm = (): MessageFormState => ({
  sender: "them",
  time: "12:00",
  type: "text",
  content: "",
});

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function SimulatorEditor({
  contact,
  messages,
  onContactChange,
  onMessagesChange,
}: SimulatorEditorProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState<MessageFormState>(emptyForm());
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  // ── Contact avatar upload ──────────────────────────────────────
  function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onContactChange({ ...contact, avatar: ev.target?.result as string });
    };
    reader.readAsDataURL(file);
  }

  // ── Message image upload ───────────────────────────────────────
  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm((f) => ({ ...f, content: ev.target?.result as string }));
    };
    reader.readAsDataURL(file);
  }

  // ── Save (add or edit) ─────────────────────────────────────────
  function handleSave() {
    if (!form.content.trim() && form.type === "text") return;

    if (editingId) {
      onMessagesChange(
        messages.map((m) => (m.id === editingId ? { ...m, ...form } : m)),
      );
      setEditingId(null);
    } else {
      const newMsg: SimMessage = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        ...form,
      };
      onMessagesChange([...messages, newMsg]);
      setIsAdding(false);
    }
    setForm(emptyForm());
  }

  function handleEdit(msg: SimMessage) {
    setEditingId(msg.id);
    setIsAdding(false);
    setForm({
      sender: msg.sender,
      time: msg.time,
      type: msg.type,
      content: msg.content,
    });
  }

  function handleDelete(id: string) {
    onMessagesChange(messages.filter((m) => m.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm());
    }
  }

  function handleCancel() {
    setEditingId(null);
    setIsAdding(false);
    setForm(emptyForm());
  }

  const showForm = isAdding || editingId !== null;

  return (
    <div className="flex flex-col gap-6">
      {/* ── Contact Section ─────────────────────────────────────── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Contact
        </h2>

        <div className="flex flex-col items-center gap-3">
          {/* Avatar */}
          <button
            onClick={() => avatarInputRef.current?.click()}
            className="relative group"
            title="Click to upload avatar"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center overflow-hidden cursor-pointer border-2 border-transparent group-hover:border-blue-400 transition-all"
              style={{
                background: contact.avatar
                  ? "transparent"
                  : "linear-gradient(135deg, #89C4F4 0%, #2196F3 100%)",
              }}
            >
              {contact.avatar ? (
                <img
                  src={contact.avatar}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white font-bold text-2xl">
                  {getInitials(contact.name)}
                </span>
              )}
            </div>
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            </div>
          </button>
          <input
            ref={avatarInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarUpload}
          />

          {/* Name */}
          <input
            type="text"
            value={contact.name}
            onChange={(e) =>
              onContactChange({ ...contact, name: e.target.value })
            }
            placeholder="Contact name"
            className="w-full text-center text-base font-semibold bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          />
        </div>
      </div>

      {/* ── Messages Section ─────────────────────────────────────── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Messages
        </h2>

        {/* Message list */}
        <div className="flex flex-col gap-1 mb-4">
          {messages.map((msg) => (
            <div key={msg.id}>
              <div
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl transition-colors ${editingId === msg.id ? "bg-blue-50 border border-blue-200" : "hover:bg-gray-50"}`}
              >
                {/* Sender dot */}
                <div
                  className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${msg.sender === "me" ? "bg-blue-500" : "bg-gray-400"}`}
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-gray-400 font-mono">
                      {msg.time}
                    </span>
                    <span className="text-xs text-gray-300">·</span>
                    <span className="text-sm text-gray-700 truncate">
                      {msg.type === "image" ? "📷 Image" : msg.content}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(msg)}
                    className="p-1.5 text-gray-400 hover:text-blue-500 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    onClick={() => handleDelete(msg.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              {/* Inline edit form */}
              {editingId === msg.id && (
                <MessageForm
                  form={form}
                  setForm={setForm}
                  contactName={contact.name}
                  imageInputRef={imageInputRef}
                  handleImageUpload={handleImageUpload}
                  onSave={handleSave}
                  onCancel={handleCancel}
                  label="Edit Message"
                />
              )}
            </div>
          ))}
        </div>

        {/* Add message button */}
        {!showForm && (
          <button
            onClick={() => {
              setIsAdding(true);
              setEditingId(null);
              setForm(emptyForm());
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-blue-300 text-blue-500 rounded-xl hover:bg-blue-50 hover:border-blue-400 transition-colors text-sm font-medium"
          >
            <Plus size={16} />
            Add message
          </button>
        )}

        {/* Add form */}
        {isAdding && (
          <MessageForm
            form={form}
            setForm={setForm}
            contactName={contact.name}
            imageInputRef={imageInputRef}
            handleImageUpload={handleImageUpload}
            onSave={handleSave}
            onCancel={handleCancel}
            label="New Message"
          />
        )}
      </div>
    </div>
  );
}

// ── Reusable message form ──────────────────────────────────────────
interface MessageFormProps {
  form: MessageFormState;
  setForm: React.Dispatch<React.SetStateAction<MessageFormState>>;
  contactName: string;
  imageInputRef: React.RefObject<HTMLInputElement>;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSave: () => void;
  onCancel: () => void;
  label: string;
}

function MessageForm({
  form,
  setForm,
  contactName,
  imageInputRef,
  handleImageUpload,
  onSave,
  onCancel,
  label,
}: MessageFormProps) {
  return (
    <div className="mt-2 bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col gap-3">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        {label}
      </p>

      {/* Sender toggle */}
      <div>
        <label className="text-xs text-gray-500 mb-1 block">Sender</label>
        <div className="flex rounded-lg overflow-hidden border border-gray-200">
          <button
            onClick={() => setForm((f) => ({ ...f, sender: "me" }))}
            className={`flex-1 py-1.5 text-sm font-medium transition-colors ${form.sender === "me" ? "bg-blue-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
          >
            Me
          </button>
          <button
            onClick={() => setForm((f) => ({ ...f, sender: "them" }))}
            className={`flex-1 py-1.5 text-sm font-medium transition-colors ${form.sender === "them" ? "bg-gray-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
          >
            {contactName || "Contact"}
          </button>
        </div>
      </div>

      {/* Time */}
      <div>
        <label className="text-xs text-gray-500 mb-1 block">Time</label>
        <input
          type="time"
          value={form.time}
          onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
          className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
        />
      </div>

      {/* Type toggle */}
      <div>
        <label className="text-xs text-gray-500 mb-1 block">Type</label>
        <div className="flex rounded-lg overflow-hidden border border-gray-200">
          <button
            onClick={() =>
              setForm((f) => ({
                ...f,
                type: "text",
                content: f.type === "image" ? "" : f.content,
              }))
            }
            className={`flex-1 py-1.5 text-sm font-medium transition-colors ${form.type === "text" ? "bg-blue-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
          >
            Text
          </button>
          <button
            onClick={() =>
              setForm((f) => ({ ...f, type: "image", content: "" }))
            }
            className={`flex-1 py-1.5 text-sm font-medium transition-colors ${form.type === "image" ? "bg-blue-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
          >
            Image
          </button>
        </div>
      </div>

      {/* Content */}
      {form.type === "text" ? (
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Message</label>
          <textarea
            value={form.content}
            onChange={(e) =>
              setForm((f) => ({ ...f, content: e.target.value }))
            }
            placeholder="Type your message…"
            rows={3}
            className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          />
        </div>
      ) : (
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Image</label>
          <button
            onClick={() => imageInputRef.current?.click()}
            className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors"
          >
            {form.content
              ? "✓ Image selected — click to change"
              : "Click to upload image"}
          </button>
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />
          {form.content && (
            <img
              src={form.content}
              alt="preview"
              className="mt-2 w-full h-24 object-cover rounded-lg"
            />
          )}
        </div>
      )}

      {/* Delivered / Read toggles (only for 'me') */}
      {form.sender === "me" && (
        <div className="flex gap-3">
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              checked={!!form.delivered}
              onChange={(e) =>
                setForm((f) => ({ ...f, delivered: e.target.checked, read: false }))
              }
              className="rounded"
            />
            Delivered
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              checked={!!form.read}
              onChange={(e) =>
                setForm((f) => ({ ...f, read: e.target.checked, delivered: false }))
              }
              className="rounded"
            />
            Read
          </label>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={onSave}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Check size={14} /> Save
        </button>
        <button
          onClick={onCancel}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-white border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          <X size={14} /> Cancel
        </button>
      </div>
    </div>
  );
}
