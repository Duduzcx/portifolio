import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@chakra-ui/react";

const Contact = () => {
  // E-mail de contato atualizado
  const email = "zcxpages@gmail.com";

  // Dados do WhatsApp
  const whatsappNumber = "11921572675";
  const whatsappMessage = "Olá, Eduardo! Tenho interesse em criar um site, podemos conversar?";
  const whatsappLink = `https://wa.me/5511921572675?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div>
      <Button
        as="a"
        href={`mailto:${email}`}
        leftIcon={<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M2 4a2 2 0 012-2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4zm2 0v.01L12 13l8-8.99V20H4V4zm16 0l-8 8.99L4 4h16z"/></svg>}
        colorScheme="green"
      >
        Email
      </Button>
      <Button
        as="a"
        href="https://instagram.com/seu_instagram"
        leftIcon={<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 007.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5A4.25 4.25 0 0020.5 16.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zm4.25 3.25a5.25 5.25 0 110 10.5 5.25 5.25 0 010-10.5zm0 1.5a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5zm5.25.75a1 1 0 110 2 1 1 0 010-2z"/></svg>}
        colorScheme="green"
      >
        Instagram
      </Button>
      <Button
        as="a"
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        leftIcon={<FaWhatsapp size={20} />}
        colorScheme="green"
        style={{ boxShadow: "0 2px 8px rgba(37,211,102,0.2)", transition: "transform 0.2s", background: "#25D366", color: "#fff" }}
        _hover={{ transform: "scale(1.08)", boxShadow: "0 8px 16px rgba(37,211,102,0.25)" }}
      >
        WhatsApp
      </Button>
    </div>
  );
};

export default Contact;