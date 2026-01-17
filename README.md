# Autofficina Supermario e Roberto - Landing Page

Landing page professionale per l'Autofficina Supermario e Roberto, officina storica nel quartiere Pra' di Genova.

## 🚀 Stack Tecnologico

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Animazioni**: Framer Motion
- **Icone**: Lucide React
- **Font**: Roboto Slab (titoli) + Open Sans (testo)
- **Linguaggio**: TypeScript

## 📋 Prerequisiti

- Node.js 18+ installato
- npm o yarn

## 🛠️ Installazione

1. **Clona o scarica il progetto**

2. **Installa le dipendenze**:
   ```bash
   npm install
   ```

3. **Configura Formspree** (opzionale per il form contatti):
   - Vai su [Formspree.io](https://formspree.io)
   - Crea un account gratuito
   - Crea un nuovo form
   - Copia il Form ID
   - Sostituisci `YOUR_FORM_ID` in `components/ContactSection.tsx` (riga 20)

4. **Avvia il server di sviluppo**:
   ```bash
   npm run dev
   ```

5. **Apri il browser** su `http://localhost:3000`

## 📦 Build per Produzione

```bash
npm run build
npm start
```

## 🎨 Personalizzazioni

### Modificare i Colori

I colori principali sono definiti in Tailwind:
- **Background principale**: `bg-slate-950`
- **Background secondario**: `bg-slate-900`
- **Accent**: `bg-blue-600`
- **Testo**: `text-slate-200`

### Modificare i Contenuti

- **Servizi**: `components/ServicesSection.tsx` - array `services`
- **Recensioni**: `components/ReviewsSection.tsx` - array `reviews`
- **Info Contatti**: `components/ContactSection.tsx`
- **SEO Meta**: `app/layout.tsx` - oggetto `metadata`

### Aggiungere/Rimuovere Sezioni

Modifica `app/page.tsx` importando/rimuovendo i componenti desiderati.

## 📱 Features Implementate

### ✅ Desktop
- Navbar sticky con animazione
- Hero section con CTA
- Sezione servizi (grid 4 colonne)
- Chi siamo con immagine
- Recensioni Google
- Mappa Google + Form contatti
- Footer

### ✅ Mobile
- Menu hamburger responsive
- Sticky action bar (WhatsApp + Call)
- Layout ottimizzato per mobile
- Touch-friendly buttons

### ✅ UX/UI
- Animazioni sobrie con Framer Motion
- Smooth scroll tra sezioni
- Link telefonici cliccabili
- Form validato
- Design "Industrial Trust"

## 🔧 Configurazioni Importanti

### Mappa Google
Sostituisci l'iframe della mappa in `components/ContactSection.tsx` con le coordinate esatte dell'officina.

### WhatsApp
Il numero WhatsApp è configurato come `https://wa.me/39010660244` in `components/MobileActionBar.tsx`

### Telefono
Il numero di telefono è `010 660244` (formato `tel:+39010660244`)

## 🌐 Deploy

### Vercel (Consigliato)
```bash
npm install -g vercel
vercel
```

### Netlify
Connetti il repository GitHub e configura:
- Build command: `npm run build`
- Publish directory: `.next`

## 📝 Note SEO

Il sito include:
- Meta tags ottimizzati per SEO locale
- Keywords: "officina pra", "meccanico genova ponente"
- Structured data ready
- Mobile-first design
- Performance ottimizzate

## 📞 Contatti Officina

- **Indirizzo**: Via Ramellina 110, 16157 Genova Pra' (GE)
- **Telefono**: 010 660244
- **Orari**: Lun-Ven 08:30-12:30 / 14:30-18:30

## 📄 Licenza

Progetto sviluppato per Autofficina Supermario e Roberto.

---

**Sviluppato con ❤️ per il Ponente Genovese**
