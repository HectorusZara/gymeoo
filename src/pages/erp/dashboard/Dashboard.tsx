export const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="flex min-w-[158px] flex-col gap-1 rounded-xl p-4 bg-[rgba(16,16,16,0.5)] border border-[rgba(255,255,255,0.1)]">
          <p className="text-gray-300 text-sm font-medium leading-normal">Membres actifs</p>
          <p className="text-white tracking-light text-3xl font-extrabold leading-tight">1,234</p>
        </div>
        <div className="flex min-w-[158px] flex-col gap-1 rounded-xl p-4 bg-[rgba(16,16,16,0.5)] border border-[rgba(255,255,255,0.1)]">
          <p className="text-gray-300 text-sm font-medium leading-normal">Recettes du jour</p>
          <p className="text-white tracking-light text-3xl font-extrabold leading-tight">850 €</p>
        </div>
        <div className="flex min-w-[158px] flex-col gap-1 rounded-xl p-4 bg-[rgba(16,16,16,0.5)] border border-[rgba(255,255,255,0.1)]">
          <p className="text-gray-300 text-sm font-medium leading-normal">CA du mois</p>
          <p className="text-white tracking-light text-3xl font-extrabold leading-tight">15,750 €</p>
        </div>
        <div className="flex min-w-[158px] flex-col gap-1 rounded-xl p-4 bg-[rgba(16,16,16,0.5)] border border-[rgba(255,255,255,0.1)]">
          <p className="text-gray-300 text-sm font-medium leading-normal">Abonnements expirant</p>
          <p className="text-white tracking-light text-3xl font-extrabold leading-tight">12</p>
        </div>
        <div className="flex min-w-[158px] flex-col gap-1 rounded-xl p-4 bg-[rgba(16,16,16,0.5)] border border-[rgba(255,255,255,0.1)] col-span-2 md:col-span-1">
          <p className="text-gray-300 text-sm font-medium leading-normal">Cours du jour</p>
          <p className="text-white tracking-light text-3xl font-extrabold leading-tight">8</p>
        </div>
      </div>

      {/* Charts */}
      <div className="flex flex-col lg:flex-row flex-wrap gap-4">
        <div className="flex min-w-72 flex-1 flex-col gap-2 rounded-xl p-6 bg-[rgba(16,16,16,0.5)] border border-[rgba(255,255,255,0.1)]">
          <p className="text-white text-base font-medium leading-normal">Évolution du CA (30 derniers jours)</p>
          <p className="text-white tracking-light text-4xl font-bold leading-tight truncate">15,750 €</p>
          <div className="flex gap-2 items-center">
            <span className="material-symbols-outlined text-green-500 text-lg">trending_up</span>
            <p className="text-green-500 text-base font-medium leading-normal">+5.2%</p>
            <p className="text-gray-400 text-base font-normal leading-normal">vs mois précédent</p>
          </div>
          <div className="flex min-h-[180px] flex-1 flex-col justify-end pt-4">
            {/* Chart SVG Placeholder */}
            <svg fill="none" preserveAspectRatio="none" viewBox="0 0 475 150" width="100%" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 109C18.2692 109 18.2692 21 36.5385 21C54.8077 21 54.8077 41 73.0769 41C91.3462 41 91.3462 93 109.615 93C127.885 93 127.885 33 146.154 33C164.423 33 164.423 101 182.692 101C200.962 101 200.962 61 219.231 61C237.5 61 237.5 45 255.769 45C274.038 45 274.038 121 292.308 121C310.577 121 310.577 149 328.846 149C347.115 149 347.115 1 365.385 1C383.654 1 383.654 81 401.923 81C420.192 81 420.192 129 438.462 129C456.731 129 456.731 25 475 25" stroke="#FF0000" stroke-linecap="round" stroke-width="3"></path>
            </svg>
          </div>
        </div>
        <div className="flex min-w-72 flex-1 flex-col gap-2 rounded-xl p-6 bg-[rgba(16,16,16,0.5)] border border-[rgba(255,255,255,0.1)]">
          <p className="text-white text-base font-medium leading-normal">Répartition des ventes</p>
          <div className="flex h-full min-h-[220px] items-center justify-center gap-8 py-4 flex-wrap">
            <div className="relative flex items-center justify-center size-40">
              <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                <circle className="stroke-current text-primary/20" cx="18" cy="18" fill="none" r="15.9155" stroke-width="3"></circle>
                <circle className="stroke-current text-primary" cx="18" cy="18" fill="none" r="15.9155" stroke-dasharray="65, 100" stroke-dashoffset="0" stroke-linecap="round" stroke-width="3"></circle>
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-white">65%</span>
                <span className="text-sm font-medium text-gray-300">Total</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="text-gray-300">Abonnements</span>
                <span className="text-white font-bold ml-auto">65%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <span className="text-gray-300">Boutique</span>
                <span className="text-white font-bold ml-auto">25%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-700"></div>
                <span className="text-gray-300">Services</span>
                <span className="text-white font-bold ml-auto">10%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="flex flex-col md:flex-row gap-4">
        <button className="flex flex-1 min-w-[84px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl h-14 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-red-700 transition-colors">
          <span className="material-symbols-outlined">add_shopping_cart</span>
          <span className="truncate">Nouvelle vente</span>
        </button>
        <button className="flex flex-1 min-w-[84px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl h-14 px-5 bg-[rgba(16,16,16,0.5)] border border-[rgba(255,255,255,0.1)] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined">qr_code_scanner</span>
          <span className="truncate">Scanner un sportif</span>
        </button>
        <button className="flex flex-1 min-w-[84px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl h-14 px-5 bg-[rgba(16,16,16,0.5)] border border-[rgba(255,255,255,0.1)] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined">person_add</span>
          <span className="truncate">Ajouter un membre</span>
        </button>
      </div>
    </div>
  );
};
