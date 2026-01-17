# 🚀 Setup Progetto in Visual Studio Code

Guida completa per aprire e avviare il progetto in VS Code.

## 📥 Step 1: Scaricare il Progetto

Hai già la cartella `autofficina-supermario` sul tuo computer.

## 💻 Step 2: Aprire in Visual Studio Code

1. Apri **Visual Studio Code**
2. Vai su **File** → **Open Folder** (oppure `Ctrl+K Ctrl+O`)
3. Seleziona la cartella `autofficina-supermario`
4. Clicca **"Seleziona cartella"**

## 📦 Step 3: Installare le Dipendenze

1. Apri il **Terminale Integrato** in VS Code:
   - Menu: **Terminal** → **New Terminal**
   - Oppure usa la scorciatoia: `` Ctrl+` ``

2. Nel terminale, digita:
   ```bash
   npm install
   ```
   
3. Attendi il completamento (potrebbero volerci 1-2 minuti)

## ⚙️ Step 4: Configurare Formspree (Opzionale)

Se vuoi che il form contatti funzioni:

1. Vai su [https://formspree.io](https://formspree.io)
2. Crea un account gratuito
3. Crea un nuovo form
4. Copia il **Form ID** che ti viene fornito
5. In VS Code, apri il file: `components/ContactSection.tsx`
6. Alla riga 20, sostituisci `YOUR_FORM_ID` con il tuo Form ID:
   ```typescript
   const response = await fetch('https://formspree.io/f/TUO_FORM_ID', {
   ```

## 🎯 Step 5: Avviare il Progetto

Nel terminale di VS Code, digita:

```bash
npm run dev
```

Vedrai un messaggio simile a:
```
> autofficina-supermario-roberto@1.0.0 dev
> next dev

  ▲ Next.js 14.2.13
  - Local:        http://localhost:3000
  - Ready in 2.3s
```

## 🌐 Step 6: Aprire nel Browser

1. Apri il tuo browser (Chrome, Firefox, Edge...)
2. Vai su: `http://localhost:3000`
3. Dovresti vedere la landing page dell'officina! 🎉

## 🛠️ Comandi Utili

### Avviare il progetto in sviluppo
```bash
npm run dev
```

### Creare la build di produzione
```bash
npm run build
```

### Avviare in modalità produzione
```bash
npm run build
npm start
```

### Verificare errori di codice
```bash
npm run lint
```

## 🔧 Estensioni VS Code Consigliate

Per un'esperienza di sviluppo ottimale, installa queste estensioni:

1. **ES7+ React/Redux/React-Native snippets**
2. **Tailwind CSS IntelliSense**
3. **Prettier - Code formatter**
4. **Auto Rename Tag**
5. **Path Intellisense**

Per installarle:
- Clicca sull'icona Extensions (quadrato con 4 quadratini) nella barra laterale
- Cerca il nome dell'estensione
- Clicca "Install"

## 📱 Testare su Mobile

Per testare su dispositivi mobili sulla stessa rete WiFi:

1. Trova l'IP del tuo computer (Windows: `ipconfig`, Mac/Linux: `ifconfig`)
2. Avvia il progetto con `npm run dev`
3. Sul telefono, apri il browser e vai su: `http://TUO_IP:3000`

Esempio: `http://192.168.1.100:3000`

## ❓ Problemi Comuni

### Errore: "npm not found"
**Soluzione**: Installa Node.js da [nodejs.org](https://nodejs.org)

### Porta 3000 già in uso
**Soluzione**: Il progetto userà automaticamente un'altra porta (es. 3001)

### Modifiche non si vedono
**Soluzione**: 
1. Salva il file (`Ctrl+S`)
2. Il browser si ricaricherà automaticamente
3. Se non funziona, riavvia il server (`Ctrl+C` poi `npm run dev`)

## 📝 Modificare i Contenuti

### Cambiare testi e informazioni
- Apri i file in `components/`
- Modifica i testi tra virgolette
- Salva e guarda le modifiche in tempo reale

### Cambiare colori
- Apri `tailwind.config.ts`
- Modifica i valori dei colori
- Oppure cambia le classi Tailwind nei componenti

### Aggiungere nuove sezioni
- Crea un nuovo file in `components/`
- Importalo in `app/page.tsx`
- Aggiungilo tra gli altri componenti

## 🚀 Deploy Online

### Opzione 1: Vercel (Consigliato)
1. Vai su [vercel.com](https://vercel.com)
2. Collega il tuo account GitHub
3. Importa il progetto
4. Deploy automatico! ✨

### Opzione 2: Netlify
1. Vai su [netlify.com](https://netlify.com)
2. Drag & drop della cartella `.next` dopo aver fatto `npm run build`

## 💡 Suggerimenti

1. **Auto Save**: Abilita il salvataggio automatico in VS Code
   - File → Preferences → Settings
   - Cerca "Auto Save"
   - Seleziona "afterDelay"

2. **Formattazione automatica**: Usa Prettier
   - Installa l'estensione Prettier
   - Clicca destro su un file → "Format Document"

3. **Split Editor**: Dividi lo schermo per vedere codice e browser insieme
   - Clicca destro sulla tab → "Split Right"

## 📞 Supporto

Se hai problemi, controlla:
1. Che Node.js sia installato: `node --version`
2. Che npm sia installato: `npm --version`
3. Che tutte le dipendenze siano installate: verifica la cartella `node_modules`

---

**Buon lavoro! 🎉**
