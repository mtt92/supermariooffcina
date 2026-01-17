'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section id="chi-siamo" className="py-20 md:py-28 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-96 lg:h-full min-h-[400px] rounded-md overflow-hidden"
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1600)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-100 mb-6">
              Mario e Roberto: Esperienza al servizio del Ponente
            </h2>
            
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                Da oltre 30 anni, <strong className="text-slate-100">Autofficina Supermario e Roberto</strong> è 
                il punto di riferimento per la <strong className="text-slate-100">riparazione auto a Pra'</strong>, 
                quartiere storico del Ponente genovese.
              </p>
              
              <p>
                Mario e Roberto hanno costruito la loro reputazione sulla base di valori semplici ma fondamentali: 
                <strong className="text-blue-500"> onestà, competenza e dedizione</strong>. Ogni cliente che entra 
                in officina viene trattato come un vicino di casa, perché per noi lo è davvero.
              </p>
              
              <p>
                Come <strong className="text-slate-100">meccanici esperti nel Ponente di Genova</strong>, conosciamo 
                bene le esigenze di chi vive e lavora in questa zona. Che tu abbia bisogno di una riparazione 
                d'emergenza o di una manutenzione programmata, da noi trovi sempre professionalità e prezzi trasparenti.
              </p>
              
              <p>
                La nostra <strong className="text-slate-100">officina a Pra'</strong> è attrezzata con strumenti 
                diagnostici moderni, ma manteniamo il cuore e l'approccio artigianale di una volta. Lavoriamo su 
                tutte le marche e modelli, dal city car al SUV.
              </p>

              <div className="bg-slate-950 border border-slate-700 rounded-md p-6 mt-8">
                <p className="text-blue-500 font-semibold mb-2">
                  La filosofia dell'officina
                </p>
                <p className="text-slate-300 italic">
                  "Poche chiacchiere, tanta sostanza. Ti spieghiamo cosa serve davvero e cosa può aspettare. 
                  L'auto è tua, la decisione finale anche."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
