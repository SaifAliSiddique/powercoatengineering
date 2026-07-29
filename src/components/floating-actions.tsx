"use client";
import { ArrowUp, MessageCircle } from "lucide-react";
export function FloatingActions() {
  return (
    <div className="floating-actions">
      <button
        onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="float-action float-top"
      >
        <span>Back to top</span>
        <ArrowUp size={18} />
      </button>
      <a
        aria-label="WhatsApp"
        href="https://wa.me/923132766359"
        target="_blank"
        rel="noreferrer"
        className="float-action float-whatsapp"
      >
        <span>WhatsApp us</span>
        <MessageCircle />
        <i />
      </a>
    </div>
  );
}
