export const QuickSale = () => {
  return (
    <main className="flex-1 px-4 py-2">
      <section className="mb-6">
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-3">1. Choisir le sportif</h2>
        <div className="flex flex-col gap-3">
          <label className="flex flex-col min-w-40 h-14 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className="text-[#B0B0B0] flex border-none bg-[#1F1F1F] items-center justify-center pl-4 rounded-l-lg border-r-0">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#1F1F1F] h-full placeholder:text-[#B0B0B0] px-4 text-base font-normal leading-normal" placeholder="Rechercher par nom, téléphone..." value=""/>
            </div>
          </label>
        </div>
      </section>
      <section className="mb-6">
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-3">2. Choisir le produit ou service</h2>
        <div className="grid grid-cols-3 gap-2 bg-[#1F1F1F] p-1 rounded-lg">
          <button className="text-white text-sm font-bold py-3 px-2 rounded-md bg-primary">Abonnement</button>
          <button className="text-[#B0B0B0] text-sm font-bold py-3 px-2 rounded-md">Article/Boisson</button>
          <button className="text-[#B0B0B0] text-sm font-bold py-3 px-2 rounded-md">Cours</button>
        </div>
      </section>
      <div className="sticky bottom-0 bg-background-dark p-4 pt-2">
        <button className="w-full h-14 flex items-center justify-center rounded-lg bg-gradient-to-r from-primary to-black text-white text-lg font-bold">
          Confirmer la vente
        </button>
      </div>
    </main>
  );
};
