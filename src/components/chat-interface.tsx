// /frontend/src/components/chat-interface.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TypingIndicator } from "./typing-indicator";
import { Send } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  isTyping?: boolean;
  options?: string[];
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

  const handleOptionClick = (option: string) => {
    // Simula el envío de la opción como un mensaje del usuario
    handleSendMessage(new MouseEvent("click") as any, option);
  };

  const handleSendMessage = async (
    e: React.FormEvent,
    messageOverride?: string
  ) => {
    e.preventDefault();
    const messageToSend = messageOverride || input;
    if (!messageToSend.trim()) return;

    // Oculta las opciones de los mensajes anteriores al enviar una nueva respuesta
    setMessages((prev) => prev.map((m) => ({ ...m, options: undefined })));

    const userMessage: Message = {
      id: Date.now(),
      text: messageToSend,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);

    if (!messageOverride) {
      setInput("");
    }

    const botMessageId = Date.now() + 1;
    setMessages((prev) => [
      ...prev,
      { id: botMessageId, text: "", sender: "bot", isTyping: true },
    ]);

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
        let botResponse = { text: "", options: [] as string[] };

        if (typeof data.content === "string") {
          // 1. Usamos una expresión regular para encontrar el JSON dentro del texto
          const jsonMatch = data.content.match(/{.*}/);

          if (jsonMatch) {
            // Si encontramos un JSON
            try {
              const jsonPart = jsonMatch[0];
              const parsedContent = JSON.parse(jsonPart);

              // 2. Extraemos el texto de introducción que viene ANTES del JSON
              const introText = data.content
                .substring(0, jsonMatch.index)
                .trim();

              // 3. Combinamos el saludo con la pregunta para un flujo natural
              botResponse.text = introText
                ? `${introText}\n\n${parsedContent.pregunta}`
                : parsedContent.pregunta;

              botResponse.options = parsedContent.opciones || [];
            } catch (e) {
              console.error(
                "No se pudo parsear el JSON extraído, mostrando texto completo.",
                e
              );
              botResponse.text = data.content; // Si falla, muestra todo
            }
          } else {
            // Si no hay JSON en el texto, lo tratamos como un mensaje normal
            botResponse.text = data.content;
          }
        }

        if (botResponse.text) {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === botMessageId
                ? {
                    ...msg,
                    text: botResponse.text,
                    options: botResponse.options,
                    isTyping: false,
                  }
                : msg
            )
          );
        }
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
    <div className="flex h-full flex-col">
      {/* Área de mensajes con scroll propio */}

      <ScrollArea className="flex-1 min-h-0 pr-4 -mr-4">
        <div className="space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col gap-3 text-sm ${
                m.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`flex gap-3 ${
                  m.sender === "user" ? "flex-row-reverse" : ""
                }`}
              >
                {m.sender === "bot" && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/makers.svg" alt="Makers Tech" />
                    <AvatarFallback>MT</AvatarFallback>
                  </Avatar>
                )}
                <div
                  lang="es"
                  className={`max-w-[90%] rounded-lg p-3 break-normal [text-wrap:pretty] ${
                    m.sender === "user"
                      ? "bg-primary text-primary-foreground pr-6"
                      : "bg-muted"
                  }`}
                >
                  {m.isTyping ? (
                    <TypingIndicator />
                  ) : (
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <ReactMarkdown
                        components={{
                          a: ({ node, ...props }) => (
                            <a
                              {...props}
                              className="font-bold text-blue-500 hover:underline"
                              target="_blank"
                              rel="noopener noreferrer"
                            />
                          ),
                        }}
                      >
                        {m.text}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>

              {/* Mostramos las opciones debajo del mensaje al que pertenecen */}
              {m.sender === "bot" && m.options && m.options.length > 0 && (
                <div className="flex flex-wrap gap-2 ml-11">
                  {" "}
                  {/* ml-11 para alinear con la burbuja del bot */}
                  {m.options.map((option, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleOptionClick(option)}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Footer fijo (no se desplaza) */}
      <div className="mt-4 shrink-0">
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
