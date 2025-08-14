// /frontend/src/components/chat-widget.tsx
"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { MessageSquare, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ChatInterface } from "./chat-interface";
import Image from "next/image";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Ventana del chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="
              fixed bottom-24 right-5
              h-[70vh] w-[400px] max-w-[90vw]
              rounded-lg border bg-background shadow-2xl
              flex flex-col overflow-hidden
            "
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b shrink-0">
              <div className="flex items-center gap-2">
                <Image
                  src="/makers.svg"
                  alt="Makers Tech Logo"
                  width={24}
                  height={24}
                />
                <h3 className="font-semibold">Asistente de Makers</h3>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar chat"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Contenido (debe poder encoger para permitir scroll interno) */}
            <div className="flex-1 min-h-0 p-4">
              <ChatInterface onClose={() => setIsOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón flotante */}
      <Button
        onClick={() => setIsOpen((v) => !v)}
        className="fixed bottom-5 right-5 h-14 w-14 rounded-full shadow-lg"
        aria-label={isOpen ? "Cerrar chat" : "Abrir chat"}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageSquare className="h-6 w-6" />
        )}
      </Button>
    </>
  );
}
