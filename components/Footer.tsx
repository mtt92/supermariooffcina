export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2">
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Autofficina Supermario e Roberto - Tutti i diritti riservati
          </p>
          <p className="text-slate-500 text-xs">
            P.IVA: 01234567890 | Via Ramellina 110, 16157 Genova Pra' (GE)
          </p>
        </div>
      </div>
    </footer>
  );
}
