const WHATSAPP_MESSAGE = 'Hey! I need some assistance. Could you please help me?';
const WHATSAPP_URL = 'https://wa.me/917696482938?text=' + encodeURIComponent(WHATSAPP_MESSAGE);

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp for help"
      title="Need help? Chat on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform duration-200 hover:scale-105 hover:bg-[#1EBE57] focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 sm:h-8 sm:w-8 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.256.59 4.456 1.71 6.394L3.2 28.8l6.568-1.722A12.74 12.74 0 0 0 16.004 28.8c7.07 0 12.8-5.73 12.8-12.8s-5.73-12.8-12.8-12.8Zm0 23.458a10.62 10.62 0 0 1-5.418-1.484l-.388-.23-3.898 1.022 1.04-3.798-.252-.402A10.605 10.605 0 0 1 5.344 16c0-5.886 4.774-10.66 10.66-10.66 5.886 0 10.66 4.774 10.66 10.66 0 5.886-4.774 10.658-10.66 10.658Zm5.846-7.982c-.32-.16-1.894-.934-2.188-1.042-.294-.106-.508-.16-.722.16-.214.32-.828 1.042-1.016 1.256-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.576-1.59-.952-.85-1.594-1.898-1.782-2.218-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.562.16-.186.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.722-1.738-.988-2.38-.26-.624-.524-.54-.722-.55-.186-.01-.4-.01-.614-.01s-.56.08-.854.4c-.294.32-1.122 1.096-1.122 2.672s1.148 3.098 1.308 3.312c.16.214 2.26 3.45 5.474 4.838.764.33 1.36.528 1.826.676.768.244 1.466.21 2.018.128.616-.092 1.894-.774 2.162-1.522.266-.748.266-1.39.186-1.522-.08-.134-.294-.214-.614-.374Z" />
      </svg>
    </a>
  );
}

