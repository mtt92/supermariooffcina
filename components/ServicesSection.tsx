'use client';

import { motion } from 'framer-motion';
import { Wrench, Activity, ShieldCheck, Car } from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: 'Riparazioni Meccaniche',
    description: 'Interventi su motore, freni, frizioni e sospensioni. Lavoriamo su tutte le marche con ricambi originali e compatibili.',
  },
  {
    icon: Activity,
    title: 'Diagnosi Elettronica',
    description: 'Reset spie motore, diagnosi centraline e risoluzione problemi elettronici. Strumentazione professionale all\'avanguardia.',
  },
  {
    icon: ShieldCheck,
    title: 'Tagliandi & Manutenzione',
    description: 'Cambio olio, filtri, cinghie di distribuzione. Manutenzione programmata per mantenere la garanzia del costruttore.',
  },
  {
    icon: Car,
    title: 'Pre-Revisioni',
    description: 'Controllo completo del veicolo prima della revisione ministeriale. Risolviamo eventuali problemi per superarla al primo colpo.',
  },
];

export default function ServicesSection() {
  return (
    <section id="servizi" className="py-20 md:py-28 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-100 mb-4">
            I Nostri Servizi
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Dalla semplice manutenzione alle riparazioni più complesse, siamo il tuo partner di fiducia
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-900 border border-slate-700 rounded-md p-6 hover:border-blue-600 transition-colors group"
            >
              <div className="w-14 h-14 bg-blue-600/10 rounded-md flex items-center justify-center mb-4 group-hover:bg-blue-600/20 transition-colors">
                <service.icon size={28} className="text-blue-500" />
              </div>
              <h3 className="text-xl font-heading font-bold text-slate-100 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
