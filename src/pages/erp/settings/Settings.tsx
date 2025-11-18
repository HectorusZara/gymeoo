export const Settings = () => {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="rounded-xl border border-white/10 bg-black/30 p-6 shadow-lg">
        <h3 className="flex items-center gap-3 text-xl font-bold text-white mb-6">
          <span className="material-symbols-outlined text-[#FF0000]">storefront</span>
          Profil de la salle
        </h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col">
            <label className="pb-2 text-base font-medium leading-normal text-[#B0B0B0]" htmlFor="gym-name">Nom de la salle</label>
            <input className="form-input h-12 w-full flex-1 resize-none overflow-hidden rounded-lg border border-white/20 bg-white/5 p-3 text-base font-normal leading-normal text-white placeholder:text-[#9da6b8] focus:border-[#FF0000] focus:outline-0 focus:ring-2 focus:ring-[#FF0000]/50" id="gym-name" placeholder="Ex: Lomé Fitness Club" type="text"/>
          </div>
        </div>
        <div className="mt-8 flex justify-end">
          <button className="flex h-12 cursor-pointer items-center justify-center rounded-lg bg-[#FF0000] px-6 text-base font-bold text-white transition-transform duration-200 ease-in-out hover:scale-105">Enregistrer les informations</button>
        </div>
      </section>
      <section className="rounded-xl border border-white/10 bg-black/30 p-6 shadow-lg">
        <h3 className="flex items-center gap-3 text-xl font-bold text-white mb-6">
          <span className="material-symbols-outlined text-[#FF0000]">palette</span>
          Branding
        </h3>
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
          <div className="flex flex-col items-center">
            <p className="text-base font-medium text-[#B0B0B0] mb-2">Logo actuel</p>
            <div className="flex h-24 w-24 items-center justify-center rounded-lg border border-dashed border-white/20 bg-white/5">
              <span className="material-symbols-outlined text-4xl text-gray-500">image</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
