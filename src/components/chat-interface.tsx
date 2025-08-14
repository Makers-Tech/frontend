// /frontend/src/components/chat-interface.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TypingIndicator } from "./typing-indicator";
import { Send } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  isTyping?: boolean;
}

export function ChatInterface({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [conversationId] = useState(() =>
    Math.random().toString(36).substring(7)
  );

  // Sentinel para scrollear al final sin pelear con el contenedor
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);

    const botMessageId = Date.now() + 1;
    setMessages((prev) => [
      ...prev,
      { id: botMessageId, text: "", sender: "bot", isTyping: true },
    ]);
    setInput("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/v1/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage.text,
          conversation_id: conversationId,
        }),
      });

      if (!response.body) throw new Error("Respuesta vacía");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      const { value } = await reader.read();
      const chunk = decoder.decode(value);

      const dataLine = chunk
        .split("\n")
        .find((line) => line.startsWith("data:") && !line.includes("[DONE]"));

      if (dataLine) {
        const jsonString = dataLine.substring(5);
        const data = JSON.parse(jsonString);

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMessageId
              ? {
                  ...msg,
                  text: data.content ?? "Sin contenido",
                  isTyping: false,
                }
              : msg
          )
        );
      } else {
        throw new Error(
          "No se encontró contenido válido en la respuesta del bot."
        );
      }
    } catch (error) {
      console.error(
        "Error al conectar o procesar la respuesta del chat:",
        error
      );
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === botMessageId
            ? {
                ...msg,
                text: "Lo siento, no pude obtener una respuesta.",
                isTyping: false,
              }
            : msg
        )
      );
    }
  };

  return (
    // clave: min-h-0 para que el ScrollArea pueda encoger y no empuje el footer
    <div className="flex h-full min-h-0 flex-col">
      {/* Área de mensajes con scroll propio */}
      <ScrollArea className="flex-1 min-h-0 pr-4 -mr-4">
        <div className="space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 text-sm ${
                m.sender === "user" ? "justify-end" : ""
              }`}
            >
              {m.sender === "bot" && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/makers.svg" alt="Makers Tech" />
                  <AvatarFallback>MT</AvatarFallback>
                </Avatar>
              )}
              <div
                className={`rounded-lg p-3 leading-relaxed ${
                  m.sender === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                }`}
              >
                {m.isTyping ? <TypingIndicator /> : <p>{m.text}</p>}
              </div>
            </div>
          ))}
          {/* sentinel para auto-scroll */}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Footer fijo (no se desplaza) */}
      <div className="mt-4 border-t bg-background pt-4 shrink-0">
        <form
          onSubmit={handleSendMessage}
          className="flex w-full items-center gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu pregunta..."
            autoComplete="off"
          />
          <Button type="submit" size="icon" aria-label="Enviar">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
