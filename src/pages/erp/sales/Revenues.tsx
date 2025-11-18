export const Revenues = () => {
  return (
    <main className="flex flex-col gap-6 p-4 pt-2">
      <div className="flex gap-3 overflow-x-auto pb-2">
        <div className="flex h-9 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full bg-primary px-5 shadow-lg shadow-primary/30">
          <p className="text-white text-sm font-bold leading-normal">Ce Mois</p>
        </div>
      </div>
      <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-[#1A1A1A]">
        <p className="text-base font-medium leading-normal text-[#B0B0B0]">Total des Recettes</p>
        <p className="text-white tracking-light text-3xl font-bold leading-tight">1,250,000 FCFA</p>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-bold text-white px-2">Transactions Récentes</h3>
        <div className="flex flex-col rounded-xl bg-[#1A1A1A] overflow-hidden">
          <div className="grid grid-cols-3 gap-4 p-4 border-b border-white/10">
            <p className="text-sm font-bold text-[#B0B0B0] col-span-1">Date</p>
            <p className="text-sm font-bold text-[#B0B0B0] col-span-1">Description</p>
            <p className="text-sm font-bold text-right text-[#B0B0B0] col-span-1">Montant</p>
          </div>
          <div className="divide-y divide-white/10">
            <div className="grid grid-cols-3 gap-4 p-4 items-center">
              <p className="text-sm font-medium text-[#B0B0B0] col-span-1">25/07</p>
              <p className="text-sm font-medium text-white col-span-1 truncate">Abonnement - Jean Dupont</p>
              <p className="text-sm font-bold text-right text-white col-span-1">25,000</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
};
