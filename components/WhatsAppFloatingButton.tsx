import React from "react";
// Se estiver usando react-icons:
import { FaWhatsapp } from "react-icons/fa";

const whatsappNumber = "11921572675";
const whatsappMessage = "Olá, Eduardo! Tenho interesse em criar um site, podemos conversar?";
const whatsappLink = `https://wa.me/5511921572675?text=${encodeURIComponent(whatsappMessage)}`;

export default function WhatsAppFloatingButton() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float-btn"
      aria-label="Fale pelo WhatsApp"
    >
      <FaWhatsapp />
      <style>{`
        .whatsapp-float-btn {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 9999;
          background: #25D366;
          color: #fff;
          border-radius: 50%;
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          font-size: 32px;
          cursor: pointer;
          animation: whatsapp-float 1.5s infinite alternate;
          transition: background 0.2s;
        }
        .whatsapp-float-btn:hover {
          background: #128C7E;
        }
        @keyframes whatsapp-float {
          0% { transform: translateY(0) scale(1); box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
          50% { transform: translateY(-8px) scale(1.08); box-shadow: 0 8px 16px rgba(0,0,0,0.25); }
          100% { transform: translateY(0) scale(1); box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
        }
      `}</style>
    </a>
  );
}
