export const Expenses = () => {
  return (
    <main className="flex-1 flex flex-col px-4 pt-4 pb-28">
      <div className="flex justify-end mb-6">
        <button className="flex h-12 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-6 text-white text-base font-bold leading-normal tracking-[0.015em] shadow-lg shadow-primary/30 transition-transform hover:scale-105">
          <span className="material-symbols-outlined text-white">add</span>
          <span className="truncate">Ajouter une dépense</span>
        </button>
      </div>
      <div className="w-full overflow-x-auto rounded-lg bg-surface-dark/80 backdrop-blur-sm">
        <table className="w-full min-w-[640px] text-left">
          <thead className="border-b border-white/10">
            <tr>
              <th className="p-4 text-sm font-semibold text-text-secondary-dark uppercase">Type</th>
              <th className="p-4 text-sm font-semibold text-text-secondary-dark uppercase">Montant (F.CFA)</th>
              <th className="p-4 text-sm font-semibold text-text-secondary-dark uppercase">Statut</th>
              <th className="p-4 text-sm font-semibold text-text-secondary-dark uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
              <td className="p-4 align-middle text-base font-medium text-text-primary-dark">Salaires - Coach Principal</td>
              <td className="p-4 align-middle text-base font-medium text-text-primary-dark">150 000</td>
              <td className="p-4 align-middle">
                <span className="inline-flex items-center rounded-full bg-green-500/20 px-3 py-1 text-sm font-medium text-green-400">Payé</span>
              </td>
              <td className="p-4 align-middle text-right">
                <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-text-secondary-dark">more_vert</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
};
