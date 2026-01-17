'use client';

import { Phone, MessageCircle } from 'lucide-react';

export default function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-slate-950 border-t border-slate-700 shadow-2xl">
      <div className="grid grid-cols-2 gap-0">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/39010660244"
          className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-4 transition-colors font-semibold"
        >
          <MessageCircle size={20} />
          WhatsApp
        </a>

        {/* Call Button */}
        <a
          href="tel:+39010660244"
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-4 transition-colors font-semibold"
        >
          <Phone size={20} />
          Chiama Ora
        </a>
      </div>
    </div>
  );
}
