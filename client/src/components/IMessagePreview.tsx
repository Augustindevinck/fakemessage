import React, { useEffect, useRef } from "react";
import { Contact, SimMessage } from "@/lib/simulator-types";

interface IMessagePreviewProps {
  contact: Contact;
  messages: SimMessage[];
  darkMode?: boolean;
}

const SF =
  "-apple-system, 'SF Pro Text', 'SF Pro Display', 'Helvetica Neue', Helvetica, Arial, sans-serif";

const themes = {
  light: {
    screenBg: "#fff", statusText: "#000", statusIcon: "black",
    headerBg: "#fff", headerBorder: "#C6C6C8", headerName: "#000",
    bubbleSent: "#007AFF", bubbleSentText: "#fff",
    bubbleRecv: "#E5E5EA", bubbleRecvText: "#000",
    timestamp: "#8E8E93",
    inputBarBg: "#fff", inputFieldBg: "#F2F2F7", inputFieldBorder: "#C6C6C8",
    inputPlaceholder: "#8E8E93", plusBg: "#E5E5EA", plusIcon: "#8E8E93",
    homeIndicator: "#000", batteryStroke: "black", batteryFill: "black",
  },
  dark: {
    screenBg: "#000", statusText: "#fff", statusIcon: "white",
    headerBg: "#1C1C1E", headerBorder: "#38383A", headerName: "#fff",
    bubbleSent: "#007AFF", bubbleSentText: "#fff",
    bubbleRecv: "#26252A", bubbleRecvText: "#fff",
    timestamp: "#8E8E93",
    inputBarBg: "#1C1C1E", inputFieldBg: "#2C2C2E", inputFieldBorder: "#38383A",
    inputPlaceholder: "#8E8E93", plusBg: "#38383A", plusIcon: "#8E8E93",
    homeIndicator: "#fff", batteryStroke: "white", batteryFill: "white",
  },
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function groupMessages(messages: SimMessage[]) {
  const groups: SimMessage[][] = [];
  let currentGroup: SimMessage[] = [];
  messages.forEach((msg, i) => {
    if (i === 0) {
      currentGroup.push(msg);
    } else if (messages[i - 1].sender === msg.sender) {
      currentGroup.push(msg);
    } else {
      groups.push(currentGroup);
      currentGroup = [msg];
    }
  });
  if (currentGroup.length > 0) groups.push(currentGroup);
  return groups;
}

// iMessage-style bubble tail (SVG)
function BubbleTail({ isMe, color }: { isMe: boolean; color: string }) {
  if (isMe) {
    return (
      <svg width="12" height="18" viewBox="0 0 12 18" style={{ position: "absolute", bottom: 0, right: -6 }}>
        <path d="M0 18C0 18 5 14 8 8C10 4 10 0 10 0L0 0L0 18Z" fill={color} />
      </svg>
    );
  }
  return (
    <svg width="12" height="18" viewBox="0 0 12 18" style={{ position: "absolute", bottom: 0, left: -6 }}>
      <path d="M12 18C12 18 7 14 4 8C2 4 2 0 2 0L12 0L12 18Z" fill={color} />
    </svg>
  );
}

export default function IMessagePreview({
  contact,
  messages,
  darkMode = false,
}: IMessagePreviewProps) {
  const t = darkMode ? themes.dark : themes.light;
  const groups = groupMessages(messages);
  const now = new Date();
  const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
  }, [messages]);

  return (
    <div className="relative flex justify-center items-center select-none">
      {/* Volume buttons - left */}
      <div className="absolute left-[-3px] top-[130px] flex flex-col gap-[14px] z-10">
        <div
          style={{
            width: 3,
            height: 32,
            background: "#3a3a3c",
            borderRadius: "2px 0 0 2px",
          }}
        />
        <div
          style={{
            width: 3,
            height: 58,
            background: "#3a3a3c",
            borderRadius: "2px 0 0 2px",
          }}
        />
        <div
          style={{
            width: 3,
            height: 58,
            background: "#3a3a3c",
            borderRadius: "2px 0 0 2px",
          }}
        />
      </div>
      {/* Power button - right */}
      <div className="absolute right-[-3px] top-[175px] z-10">
        <div
          style={{
            width: 3,
            height: 80,
            background: "#3a3a3c",
            borderRadius: "0 2px 2px 0",
          }}
        />
      </div>

      {/* iPhone Frame */}
      <div
        style={{
          width: 390,
          height: 844,
          background: "#1C1C1E",
          borderRadius: 52,
          border: "1.5px solid #3a3a3c",
          position: "relative",
          overflow: "hidden",
          boxShadow:
            "0 0 0 1px #0a0a0a, inset 0 0 0 1px #505050, 0 30px 80px rgba(0,0,0,0.5)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Screen */}
        <div
          style={{
            flex: 1,
            background: t.screenBg,
            margin: 12,
            borderRadius: 44,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          {/* Dynamic Island */}
          <div
            style={{
              position: "absolute",
              top: 12,
              left: "50%",
              transform: "translateX(-50%)",
              width: 126,
              height: 36,
              background: "#000",
              borderRadius: 20,
              zIndex: 20,
            }}
          />

          {/* Status Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 28px 0",
              height: 54,
              flexShrink: 0,
              zIndex: 10,
            }}
          >
            <span
              style={{
                fontFamily: SF,
                fontWeight: 600,
                fontSize: 16,
                color: t.statusText,
              }}
            >
              {timeStr}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              {/* Cellular */}
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                <rect x="0" y="8" width="3" height="4" rx="0.5" fill={t.statusIcon} />
                <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.5" fill={t.statusIcon} />
                <rect x="9" y="3" width="3" height="9" rx="0.5" fill={t.statusIcon} />
                <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill={t.statusIcon} />
              </svg>
              {/* WiFi */}
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <path d="M8 10.2a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6z" fill={t.statusIcon} />
                <path d="M4.7 8.7a4.7 4.7 0 016.6 0" stroke={t.statusIcon} strokeWidth="1.4" strokeLinecap="round" />
                <path d="M1.8 5.8a8.7 8.7 0 0112.4 0" stroke={t.statusIcon} strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              {/* Battery */}
              <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
                <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke={t.batteryStroke} strokeOpacity="0.35" />
                <rect x="2" y="2" width="18" height="9" rx="2" fill={t.batteryFill} />
                <path d="M24 4.5v4a2.2 2.2 0 000-4z" fill={t.batteryFill} fillOpacity="0.4" />
              </svg>
            </div>
          </div>

          {/* iMessage Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "6px 16px 10px",
              borderBottom: `0.5px solid ${t.headerBorder}`,
              background: t.headerBg,
              flexShrink: 0,
              zIndex: 10,
            }}
          >
            {/* Back chevron */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                minWidth: 70,
                cursor: "pointer",
              }}
            >
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
                <path
                  d="M9 1L1.5 9L9 17"
                  stroke="#007AFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span style={{ fontFamily: SF, color: "#007AFF", fontSize: 17 }}>
                Messages
              </span>
            </div>

            {/* Center: Avatar + Name */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  background: contact.avatar
                    ? "transparent"
                    : "linear-gradient(180deg, #A8B8C8 0%, #8E9EAE 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  marginBottom: 1,
                  flexShrink: 0,
                }}
              >
                {contact.avatar ? (
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <span
                    style={{
                      color: "#fff",
                      fontWeight: 500,
                      fontSize: 13,
                      fontFamily: SF,
                    }}
                  >
                    {getInitials(contact.name)}
                  </span>
                )}
              </div>
              <span
                style={{
                  fontFamily: SF,
                  fontWeight: 600,
                  fontSize: 13,
                  color: t.headerName,
                  lineHeight: 1.2,
                }}
              >
                {contact.name}
              </span>
              <span
                style={{
                  fontFamily: SF,
                  color: "#007AFF",
                  fontSize: 11,
                  lineHeight: 1.2,
                }}
              >
                iMessage
              </span>
            </div>

            {/* Right icons */}
            <div
              style={{
                display: "flex",
                gap: 18,
                minWidth: 70,
                justifyContent: "flex-end",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#007AFF"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#007AFF"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9A16 16 0 0 0 15 16.09l1.15-1.15a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
          </div>

          {/* Message List */}
          <div
            className="imsg-scroll"
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "8px 10px 4px",
              display: "flex",
              flexDirection: "column",
              background: t.screenBg,
              scrollbarWidth: "none",
            } as React.CSSProperties}
          >
            <style>{`.imsg-scroll::-webkit-scrollbar { display: none; }`}</style>
            {/* Date divider */}
            <div style={{ textAlign: "center", margin: "4px 0 8px" }}>
              <span
                style={{
                  fontSize: 11,
                  color: t.timestamp,
                  fontFamily: SF,
                  fontWeight: 400,
                }}
              >
                Today {messages[0]?.time || ""}
              </span>
            </div>

            {groups.map((group, gi) => {
              const isMe = group[0].sender === "me";
              return (
                <React.Fragment key={gi}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: isMe ? "flex-end" : "flex-start",
                      marginBottom: "2px",
                      paddingLeft: isMe ? 0 : 6,
                      paddingRight: isMe ? 6 : 0,
                    }}
                  >
                    {group.map((msg, mi) => {
                      const isLast = mi === group.length - 1;
                      const isLastOverall = gi === groups.length - 1 && isLast;
                      const showTail = isLast;

                      const bubbleRadius = isMe
                        ? `18px ${showTail ? "4px" : "18px"} ${showTail ? "4px" : "18px"} 18px`
                        : `${showTail ? "4px" : "18px"} 18px 18px ${showTail ? "4px" : "18px"}`;

                      return (
                        <div
                          key={msg.id}
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: isMe ? "flex-end" : "flex-start",
                            marginBottom: isLast ? 0 : 1,
                          }}
                        >
                          <div
                            style={{
                              maxWidth: "72%",
                              padding: msg.type === "image" ? 2 : "8px 12px",
                              borderRadius: bubbleRadius,
                              fontFamily: SF,
                              fontSize: 17,
                              lineHeight: 1.35,
                              letterSpacing: -0.41,
                              wordBreak: "break-word",
                              position: "relative",
                              background: isMe ? t.bubbleSent : t.bubbleRecv,
                              color: isMe ? t.bubbleSentText : t.bubbleRecvText,
                            }}
                          >
                            {msg.type === "image" ? (
                              <img
                                src={msg.content}
                                alt=""
                                style={{
                                  borderRadius: 16,
                                  maxWidth: 220,
                                  maxHeight: 220,
                                  display: "block",
                                  objectFit: "cover",
                                }}
                              />
                            ) : (
                              msg.content
                            )}
                            {showTail && <BubbleTail isMe={isMe} color={isMe ? t.bubbleSent : t.bubbleRecv} />}
                          </div>
                          {/* Delivered / Read */}
                          {isLastOverall &&
                            isMe &&
                            (msg.delivered || msg.read) && (
                              <span
                                style={{
                                  fontSize: 11,
                                  color: t.timestamp,
                                  fontFamily: SF,
                                  fontWeight: 400,
                                  marginTop: 2,
                                  marginRight: 2,
                                }}
                              >
                                {msg.read ? "Read" : "Delivered"}
                              </span>
                            )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Timestamp between groups */}
                  {gi < groups.length - 1 && (
                    <div
                      style={{
                        textAlign: isMe ? "right" : "left",
                        margin: "4px 6px 6px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 11,
                          color: t.timestamp,
                          fontFamily: SF,
                        }}
                      >
                        {group[group.length - 1].time}
                      </span>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "6px 10px 28px",
              background: t.inputBarBg,
              gap: 6,
              flexShrink: 0,
            }}
          >
            {/* + button */}
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: t.plusBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 3v10M3 8h10"
                  stroke={t.plusIcon}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Text field */}
            <div
              style={{
                flex: 1,
                height: 36,
                borderRadius: 18,
                border: `1px solid ${t.inputFieldBorder}`,
                display: "flex",
                alignItems: "center",
                padding: "0 12px",
                background: t.inputFieldBg,
                justifyContent: "space-between",
              }}
            >
              <span style={{ color: t.inputPlaceholder, fontSize: 17, fontFamily: SF }}>
                iMessage
              </span>
            </div>

            {/* Mic button */}
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: t.plusBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke={t.plusIcon}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            </div>
          </div>

          {/* Home Indicator */}
          <div
            style={{
              position: "absolute",
              bottom: 8,
              left: "50%",
              transform: "translateX(-50%)",
              width: 134,
              height: 5,
              background: t.homeIndicator,
              borderRadius: 3,
              opacity: 0.18,
          />
        </div>
      </div>
    </div>
  );
}
