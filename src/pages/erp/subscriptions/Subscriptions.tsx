export const Subscriptions = () => {
  return (
    <div className="flex flex-col gap-2 px-4 pb-24">
      <div className="flex items-center gap-4 rounded-xl bg-[#1A1A1A]/50 p-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#2a2a2a]">
          <span className="material-symbols-outlined text-[#B3B3B3]">workspace_premium</span>
        </div>
        <div className="flex flex-1 flex-col justify-center">
          <p className="text-base font-medium leading-normal text-white">Premium Annuel</p>
          <p className="text-sm font-normal leading-normal text-[#B3B3B3]">12 Mois | 99,99 €</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="size-2 rounded-full bg-green-500"></span>
            <p className="text-xs font-normal leading-normal text-green-400">Actif</p>
          </div>
        </div>
        <button className="shrink-0 p-2 text-[#B3B3B3]">
          <span className="material-symbols-outlined">more_vert</span>
        </button>
      </div>
    </div>
  );
};
