export const SalesHistory = () => {
  return (
    <div className="flex flex-col gap-3 px-4 py-3">
      <div className="flex gap-4 bg-white/5 p-4 rounded-lg justify-between items-center transition-colors hover:bg-white/10">
        <div className="flex items-center gap-4">
          <div className="text-white flex items-center justify-center rounded-full bg-white/10 shrink-0 size-12">
            <span className="material-symbols-outlined">receipt</span>
          </div>
          <div className="flex flex-1 flex-col justify-center">
            <p className="text-white text-base font-bold leading-normal">VEN-00123</p>
            <p className="text-[#B0B0B0] text-sm font-normal leading-normal">Abonnement Annuel - Ami Folly</p>
            <p className="text-[#B0B0B0] text-xs font-normal leading-normal pt-1">Payé via T-Money</p>
          </div>
        </div>
        <div className="shrink-0">
          <p className="text-white text-base font-bold leading-normal">15.000 F.CFA</p>
        </div>
      </div>
    </div>
  );
};
