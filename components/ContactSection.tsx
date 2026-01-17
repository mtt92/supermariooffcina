'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { useState } from 'react';

export default function ContactSection() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setFormStatus('success');
        form.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <section id="contatti" className="py-20 md:py-28 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-100 mb-4">
            Dove Siamo
          </h2>
          <p className="text-lg text-slate-400">
            Vieni a trovarci in officina o contattaci per informazioni
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-96 lg:h-full min-h-[400px] rounded-md overflow-hidden border border-slate-700"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2880.5!2d8.816!3d44.418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI1JzA0LjgiTiA4wrA0OCc1Ny42IkU!5e0!3m2!1sit!2sit!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mappa Autofficina Supermario e Roberto"
            ></iframe>
          </motion.div>

          {/* Contact Info & Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            <div className="space-y-4">
              <div className="bg-slate-950 border border-slate-700 rounded-md p-5 flex items-start gap-4">
                <MapPin className="text-blue-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-slate-100 mb-1">Indirizzo</h3>
                  <p className="text-slate-300">Via Ramellina 110, 16157 Genova Pra' (GE)</p>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-700 rounded-md p-5 flex items-start gap-4">
                <Phone className="text-blue-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-slate-100 mb-1">Telefono</h3>
                  <a href="tel:+39010660244" className="text-blue-500 hover:text-blue-400 text-lg">
                    010 660244
                  </a>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-700 rounded-md p-5 flex items-start gap-4">
                <Clock className="text-blue-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-slate-100 mb-1">Orari di Apertura</h3>
                  <p className="text-slate-300">Lunedì - Venerdì</p>
                  <p className="text-slate-400 text-sm">08:30 - 12:30 / 14:30 - 18:30</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-slate-950 border border-slate-700 rounded-md p-6">
              <h3 className="text-xl font-heading font-bold text-slate-100 mb-4 flex items-center gap-2">
                <Mail size={20} className="text-blue-500" />
                Richiedi Preventivo
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1">
                    Nome *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-1">
                    Telefono *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="plate" className="block text-sm font-medium text-slate-300 mb-1">
                    Targa (opzionale)
                  </label>
                  <input
                    type="text"
                    id="plate"
                    name="plate"
                    className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-1">
                    Problema riscontrato *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formStatus === 'sending' ? 'Invio in corso...' : 'Invia Richiesta'}
                </button>

                {formStatus === 'success' && (
                  <p className="text-green-500 text-sm text-center">
                    Richiesta inviata con successo! Ti contatteremo presto.
                  </p>
                )}

                {formStatus === 'error' && (
                  <p className="text-red-500 text-sm text-center">
                    Errore nell'invio. Riprova o chiamaci direttamente.
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
