export const AddSubscription = () => {
  return (
    <main className="flex-1 overflow-y-auto">
      <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-white/10 bg-[#200000]/50 px-4 py-4 backdrop-blur-sm sm:px-8">
        <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-white">Créer un abonnement</h2>
      </header>
      <div className="p-4 sm:p-8">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="space-y-6 rounded-lg border border-white/10 bg-[#111318]/50 p-6">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-white">Nom de l’abonnement</p>
              <input className="form-input h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded border border-white/20 bg-white/5 p-4 text-base font-normal leading-normal text-white placeholder:text-white/40 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/50" placeholder="Ex: Premium Annuel" value=""/>
            </label>
          </div>
          <div className="flex flex-col-reverse gap-4 sm:flex-row sm:justify-end">
            <button className="flex h-12 items-center justify-center rounded-full border border-primary/50 bg-transparent px-6 text-base font-bold text-primary transition-colors hover:bg-primary/10">Annuler</button>
            <button className="flex h-12 items-center justify-center rounded-full bg-primary px-6 text-base font-bold text-white transition-opacity hover:opacity-90">Enregistrer les modifications</button>
          </div>
        </div>
      </div>
    </main>
  );
};
