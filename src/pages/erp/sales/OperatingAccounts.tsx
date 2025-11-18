export const OperatingAccounts = () => {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col sm:flex-row flex-wrap gap-4 p-4">
        <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl bg-white/5 p-6 backdrop-blur-sm ring-1 ring-white/10">
          <p className="text-[#B0B0B0] text-base font-medium leading-normal">Résultat Net</p>
          <p className="text-white tracking-light text-2xl font-bold leading-tight">12.500.000 XOF</p>
          <p className="text-[#00D27A] text-base font-semibold leading-normal">+15.2%</p>
        </div>
        <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl bg-white/5 p-6 backdrop-blur-sm ring-1 ring-white/10">
          <p className="text-[#B0B0B0] text-base font-medium leading-normal">Total Recettes</p>
          <p className="text-white tracking-light text-2xl font-bold leading-tight">45.000.000 XOF</p>
          <p className="text-[#00D27A] text-base font-semibold leading-normal">+8.5%</p>
        </div>
        <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl bg-white/5 p-6 backdrop-blur-sm ring-1 ring-white/10">
          <p className="text-[#B0B0B0] text-base font-medium leading-normal">Total Dépenses</p>
          <p className="text-white tracking-light text-2xl font-bold leading-tight">32.500.000 XOF</p>
          <p className="text-[#FF1B1B] text-base font-semibold leading-normal">-4.1%</p>
        </div>
      </div>
      <div className="flex flex-col gap-6 px-4 py-6">
        <div className="flex min-w-72 flex-1 flex-col gap-2 rounded-xl bg-white/5 p-4 backdrop-blur-sm ring-1 ring-white/10">
          <p className="text-white text-base font-semibold leading-normal">Évolution Recettes vs. Dépenses</p>
          <p className="text-[#B0B0B0] text-sm font-normal leading-normal">Année en cours</p>
        </div>
      </div>
    </div>
  );
};
