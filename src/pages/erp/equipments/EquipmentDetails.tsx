export const EquipmentDetails = () => {
  return (
    <main className="flex flex-col gap-6 p-4 pb-28">
      <section className="flex flex-col items-stretch justify-start rounded-xl bg-[#1C1C1E]">
        <div className="aspect-video w-full rounded-t-xl bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCENQYsxo7hWsr3lZcFbiRGne7tdyiWt137zrG1pmoy_Jp6tUZvozdn3PmgQkMZ3nxvNXgOtzJxq1MaRSnV14RvTf1QH2JI7GaqiHZv9toh5wxkvoR7HOjFIAIrycutfkQObkFqRS-8XsNUbNjZsmZ77dKhdb2OBnw1QUcCORXQ7jYy5AvCldHqx7UEc4Z9qItpmTMkpEPyo6M71EjOtlxvHM_IqbNcdYQY_85qVv_AmqZ3cH5U_TrMEZTWlCxeXC8j79AA-ZOoxdUF')"}}></div>
        <div className="flex w-full grow flex-col items-stretch justify-center gap-4 p-4">
          <p className="text-xl font-bold leading-tight tracking-[-0.015em] text-white">Tapis de course TechnoGym 2.0</p>
          <div className="flex gap-3">
            <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-green-500/20 px-3">
              <span className="material-symbols-outlined text-green-400" style={{fontSize: "20px"}}>check_circle</span>
              <p className="text-sm font-medium leading-normal text-green-300">Opérationnel</p>
            </div>
          </div>
          <div className="grid grid-cols-[35%_1fr] gap-x-4">
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-white/10 py-4">
              <p className="text-sm font-normal leading-normal text-[#A0A0A0]">Marque</p>
              <p className="text-right text-sm font-medium leading-normal text-[#E0E0E0]">TechnoGym</p>
            </div>
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-white/10 py-4">
              <p className="text-sm font-normal leading-normal text-[#A0A0A0]">Modèle</p>
              <p className="text-right text-sm font-medium leading-normal text-[#E0E0E0]">Run Excite 2.0</p>
            </div>
          </div>
        </div>
      </section>
      <section className="rounded-xl bg-[#1C1C1E] p-4">
        <h2 className="mb-4 text-lg font-bold text-white">Prochaine Maintenance</h2>
        <div className="flex items-center gap-4 rounded-lg bg-yellow-500/20 p-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-400/20">
            <span className="material-symbols-outlined text-yellow-300">calendar_month</span>
          </div>
          <div>
            <p className="text-lg font-bold text-yellow-200">25 Décembre 2024</p>
            <p className="text-sm text-[#A0A0A0]">Vérification annuelle et graissage</p>
          </div>
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-lg font-bold text-white">Historique des Interventions</h2>
        <div className="overflow-hidden rounded-xl bg-[#1C1C1E]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-white/10 bg-white/5">
                <tr>
                  <th className="p-4 font-semibold text-[#A0A0A0]">Date</th>
                  <th className="p-4 font-semibold text-[#A0A0A0]">Intervention</th>
                  <th className="p-4 font-semibold text-[#A0A0A0]">Technicien</th>
                  <th className="p-4 font-semibold text-[#A0A0A0]">Coût (XOF)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/5">
                  <td className="p-4 text-[#E0E0E0]">20 Juin 2024</td>
                  <td className="p-4 text-[#E0E0E0]">Remplacement courroie</td>
                  <td className="p-4 text-[#E0E0E0]">A. Kossi</td>
                  <td className="p-4 text-[#E0E0E0]">75 000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <div className="fixed bottom-0 left-0 z-30 w-full bg-gradient-to-t from-background-dark to-transparent p-4 pb-6">
        <button className="flex h-14 w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-primary text-lg font-bold text-white shadow-lg shadow-primary/30 hover:bg-red-700 active:scale-95">
          <span className="material-symbols-outlined">add</span>
          Ajouter une maintenance
        </button>
      </div>
    </main>
  );
};
