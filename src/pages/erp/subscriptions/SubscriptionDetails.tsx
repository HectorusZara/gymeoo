export const SubscriptionDetails = () => {
  return (
    <div className="w-full p-4 md:p-6 lg:p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6">
        <h1 className="text-white tracking-tight text-3xl md:text-4xl font-bold leading-tight">Abonnement Premium Annuel</h1>
        <button className="flex w-full md:w-auto min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
          <span className="material-symbols-outlined text-xl">edit</span>
          <span className="truncate">Modifier l'Abonnement</span>
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="bg-card-dark p-6 rounded-xl border border-white/10">
            <h3 className="text-white text-lg font-bold mb-4">Informations Générales</h3>
            <div className="space-y-4 text-text-light">
              <div>
                <p className="text-sm text-text-light/70 mb-1">Prix</p>
                <p className="text-base font-semibold">599,00 €</p>
              </div>
              <div>
                <p className="text-sm text-text-light/70 mb-1">Durée</p>
                <p className="text-base">Annuel</p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-card-dark p-6 rounded-xl border border-white/10">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-4">
              <h3 className="text-white text-lg font-bold">Membres Actuels (124)</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
