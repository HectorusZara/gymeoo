export const AddMaintenance = () => {
  return (
    <main className="flex-1 flex-col">
      <header className="flex items-center justify-between border-b border-white/10 bg-transparent p-4">
        <div className="flex items-center gap-4">
          <button className="text-white md:hidden">
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
          <h1 className="text-xl font-bold leading-tight tracking-[-0.015em] text-white">Nouvelle Maintenance</h1>
        </div>
      </header>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <label className="flex flex-col">
            <p className="pb-2 text-base font-medium leading-normal text-white">Date de l'intervention <span className="text-[#E60000]">*</span></p>
            <div className="relative flex w-full items-stretch">
              <input className="form-input h-14 w-full flex-1 resize-none rounded-l-lg border border-[#3C3C3C] bg-[#1C1C1C] p-4 text-base font-normal leading-normal text-white placeholder:text-gray-400 focus:border-[#E60000] focus:outline-none focus:ring-1 focus:ring-[#E60000]" placeholder="Sélectionner une date" type="text"/>
              <div className="flex items-center justify-center rounded-r-lg border border-l-0 border-[#3C3C3C] bg-[#1C1C1C] px-4 text-gray-400">
                <span className="material-symbols-outlined">calendar_today</span>
              </div>
            </div>
          </label>
          <label className="flex flex-col">
            <p className="pb-2 text-base font-medium leading-normal text-white">Type de maintenance <span className="text-[#E60000]">*</span></p>
            <select className="form-select h-14 w-full appearance-none rounded-lg border border-[#3C3C3C] bg-[#1C1C1C] p-4 text-base font-normal leading-normal text-white focus:border-[#E60000] focus:outline-none focus:ring-1 focus:ring-[#E60000]">
              <option value="">Choisir un type</option>
              <option value="preventive">Préventive</option>
              <option value="corrective">Corrective</option>
              <option value="urgente">Urgente</option>
            </select>
          </label>
          <label className="flex flex-col">
            <p className="pb-2 text-base font-medium leading-normal text-white">Coût de l'intervention (F.CFA) <span className="text-[#E60000]">*</span></p>
            <input className="form-input h-14 w-full resize-none rounded-lg border border-[#3C3C3C] bg-[#1C1C1C] p-4 text-base font-normal leading-normal text-white placeholder:text-gray-400 focus:border-[#E60000] focus:outline-none focus:ring-1 focus:ring-[#E60000]" placeholder="Saisir le montant" type="number"/>
          </label>
          <div className="flex flex-col gap-4 pt-4 sm:flex-row-reverse">
            <button className="flex h-12 w-full items-center justify-center rounded-full bg-[#E60000] px-6 text-base font-bold text-white transition-opacity hover:opacity-80 sm:w-auto">
              Enregistrer
            </button>
            <button className="flex h-12 w-full items-center justify-center rounded-full border border-[#E60000] px-6 text-base font-bold text-[#E60000] transition-colors hover:bg-red-900/20 sm:w-auto">
              Annuler
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
