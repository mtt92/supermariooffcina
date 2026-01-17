'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Marco R.',
    rating: 5,
    text: 'Mario e Roberto sanno sempre dove mettere le mani. Ho portato la mia Punto con un problema al motore che altri meccanici non riuscivano a risolvere. In due giorni era pronta e il prezzo era giusto.',
  },
  {
    name: 'Giulia M.',
    rating: 5,
    text: 'Finalmente un\'officina onesta a Genova! Mi hanno fatto il tagliando e cambiato i freni, spiegandomi tutto quello che facevano. Prezzi chiari, nessuna sorpresa.',
  },
  {
    name: 'Alessandro T.',
    rating: 5,
    text: 'Li conosco da anni e non li cambio più. Affidabili, veloci e competenti. Quando la spia motore si è accesa, in un\'ora avevano già fatto la diagnosi e risolto il problema.',
  },
  {
    name: 'Stefania P.',
    rating: 4,
    text: 'Ottima officina nel ponente genovese. Forse i tempi di attesa sono un po\' lunghi nei periodi di punta, ma la qualità del lavoro ripaga l\'attesa. Consigliato!',
  },
];

export default function ReviewsSection() {
  return (
    <section className="py-20 md:py-28 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-100 mb-4">
            Cosa Dicono i Nostri Clienti
          </h2>
          
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-md px-6 py-3 mt-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            <span className="text-2xl font-bold text-slate-100">4.7</span>
            <span className="text-slate-400">/5 su Google</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-900 border border-slate-700 rounded-md p-6"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-slate-600'}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-slate-300 leading-relaxed mb-4">
                "{review.text}"
              </p>

              {/* Author */}
              <p className="text-blue-500 font-semibold">
                {review.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
