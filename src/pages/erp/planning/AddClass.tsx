export const AddClass = () => {
  return (
    <main className="flex-1 flex flex-col">
      <header className="flex items-center p-4 sticky top-0 bg-[#330000]/80 backdrop-blur-sm z-40">
        <div className="flex-1 flex items-center gap-2">
          <button className="text-white flex size-10 shrink-0 items-center justify-center hover:bg-white/10 rounded-full transition-colors duration-200">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">Créer un nouveau cours</h1>
        </div>
      </header>
      <div className="flex-1 px-4 py-6 md:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <section className="bg-black/20 p-6 rounded-lg">
            <h2 className="text-white font-bold text-lg mb-6">Informations générales</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col flex-1">
                <p className="text-[#BDBDBD] text-sm font-medium leading-normal pb-2">Nom du cours</p>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-md text-white focus:outline-0 focus:ring-2 focus:ring-primary/80 border border-white/20 bg-white/5 focus:border-primary/80 h-12 placeholder:text-gray-500 px-4 text-base font-normal leading-normal transition-all duration-200" placeholder="Ex: Crossfit WOD" value=""/>
              </label>
              <label className="flex flex-col flex-1">
                <p className="text-[#BDBDBD] text-sm font-medium leading-normal pb-2">Coach</p>
                <select className="form-select flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-md text-white focus:outline-0 focus:ring-2 focus:ring-primary/80 border border-white/20 bg-white/5 focus:border-primary/80 h-12 px-4 text-base font-normal leading-normal transition-all duration-200">
                  <option className="bg-[#1e1e1e]" disabled selected value="">Sélectionner un coach</option>
                  <option className="bg-[#1e1e1e]" value="one">Jean Dupont</option>
                </select>
              </label>
            </div>
          </section>
          <div className="flex flex-col sm:flex-row items-center justify-end gap-4 pt-4 pb-8">
            <button className="w-full sm:w-auto px-6 py-3 rounded-full text-white font-semibold text-base leading-5 hover:bg-white/10 transition-colors duration-200">Annuler</button>
            <button className="w-full sm:w-auto px-8 py-3 rounded-full bg-primary text-white font-bold text-base leading-5 hover:bg-red-700 transition-colors duration-200 shadow-lg shadow-primary/30">Créer le cours</button>
          </div>
        </div>
      </div>
    </main>
  );
}
