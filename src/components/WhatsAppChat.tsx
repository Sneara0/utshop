import Image from "next/image";

export default function WhatsAppChat() {
  return (
    <a
      className="ut-whatsapp-chat"
      href="https://wa.me/8801329654996?text=Hello%20Utshop%2C%20I%20need%20help."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Utshop on WhatsApp"
    >
      <Image
        className="ut-whatsapp-chat-icon"
        src="/whatsapp-chat-icon.png"
        alt=""
        aria-hidden="true"
        width={40}
        height={40}
      />
    </a>
  );
}
