export const Classes = () => {
  return (
    <div className="p-6 flex-1">
      <div className="mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-auto md:flex-1">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">search</span>
          <input className="w-full md:w-80 rounded-lg border-white/20 bg-black/20 py-2 pl-10 pr-4 text-gray-200 placeholder-gray-500 focus:border-primary focus:ring-primary focus:ring-opacity-50 transition-colors" placeholder="Rechercher un cours..." type="text"/>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-red-700 transition-colors duration-200">
            <span className="material-symbols-outlined">add</span>
            Ajouter un cours
          </button>
        </div>
      </div>
      <div className="overflow-x-auto rounded-lg border border-white/10 bg-black/20">
        <table className="w-full min-w-[800px] text-left">
          <thead className="border-b border-white/10">
            <tr>
              <th className="p-4 text-sm font-semibold text-gray-400">Nom du cours</th>
              <th className="p-4 text-sm font-semibold text-gray-400">Coach</th>
              <th className="p-4 text-sm font-semibold text-gray-400">Prix</th>
              <th className="p-4 text-sm font-semibold text-gray-400">Capacité</th>
              <th className="p-4 text-sm font-semibold text-gray-400">Planning</th>
              <th className="p-4 text-sm font-semibold text-gray-400">Disponibilité</th>
              <th className="p-4 text-sm font-semibold text-gray-400 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10 hover:bg-white/5 transition-colors duration-200">
              <td className="p-4 font-medium text-white">HIIT Cardio</td>
              <td className="p-4 text-gray-300">Alex Dupont</td>
              <td className="p-4 text-gray-300">15€ / séance</td>
              <td className="p-4 text-gray-300">15 / 20</td>
              <td className="p-4 text-gray-300">Lun 18h, Mer 19h</td>
              <td className="p-4">
                <span className="inline-flex items-center rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">Actif</span>
              </td>
              <td className="p-4">
                <div className="flex justify-center gap-2">
                  <button className="p-2 text-gray-400 hover:text-white"><span className="material-symbols-outlined">visibility</span></button>
                  <button className="p-2 text-gray-400 hover:text-white"><span className="material-symbols-outlined">edit</span></button>
                  <button className="p-2 text-gray-400 hover:text-primary"><span className="material-symbols-outlined">delete</span></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
