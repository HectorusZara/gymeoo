export const StaffDashboard = () => {
  return (
    <main className="flex-1 overflow-y-auto px-4 pt-2 pb-24">
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-1 flex-col gap-3 rounded-lg border border-white/10 bg-[#1E1E1E] p-4">
          <span className="material-symbols-outlined text-primary text-2xl">payments</span>
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-bold leading-tight text-white">150 000 F</h2>
            <p className="text-sm font-normal leading-normal text-[#B0B0B0]">Recettes du jour</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 rounded-lg border border-white/10 bg-[#1E1E1E] p-4">
          <span className="material-symbols-outlined text-primary text-2xl">group</span>
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-bold leading-tight text-white">45</h2>
            <p className="text-sm font-normal leading-normal text-[#B0B0B0]">Membres présents</p>
          </div>
        </div>
      </div>
      <div className="px-0 py-5">
        <button className="flex h-14 w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-primary to-black px-5 text-base font-bold leading-normal tracking-[0.015em] text-white transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined text-2xl">qr_code_scanner</span>
          <span className="truncate">Scanner un sportif</span>
        </button>
      </div>
    </main>
  );
};
