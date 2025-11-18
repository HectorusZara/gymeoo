export const DailyFinances = () => {
  return (
    <div className="flex-1 overflow-y-auto pb-28">
      <div className="flex flex-wrap gap-4 p-4">
        <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-5 bg-gradient-to-br from-primary/20 via-[#221010]/50 to-background-dark border border-white/10">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-green-400 text-xl">arrow_upward</span>
            <p className="text-white/80 text-base font-medium leading-normal">Recettes</p>
          </div>
          <p className="text-white tracking-light text-2xl font-bold leading-tight">1,250,000 F</p>
        </div>
        <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-5 bg-gradient-to-br from-primary/20 via-[#221010]/50 to-background-dark border border-white/10">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">arrow_downward</span>
            <p className="text-white/80 text-base font-medium leading-normal">Dépenses</p>
          </div>
          <p className="text-white tracking-light text-2xl font-bold leading-tight">475,000 F</p>
        </div>
      </div>
    </div>
  );
};
