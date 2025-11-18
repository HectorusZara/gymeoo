export const DebtsAndCredits = () => {
  return (
    <div className="px-4 py-2 font-display">
      <div className="bg-black/20 backdrop-blur-sm rounded-lg overflow-hidden">
        <h3 className="text-[#F0F0F0] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Dettes Enregistrées</h3>
        <div className="flex gap-4 px-4 py-3 justify-between items-center cursor-pointer hover:bg-white/5 border-t border-white/10">
          <div className="flex items-center gap-4">
            <div className="text-white flex items-center justify-center rounded-lg bg-white/10 shrink-0 size-12">
              <span className="material-symbols-outlined">fitness_center</span>
            </div>
            <div className="flex flex-1 flex-col justify-center">
              <p className="text-[#F0F0F0] text-base font-medium leading-normal">Équipements Fitness Lomé</p>
              <p className="text-[#A0A0A0] text-sm font-normal leading-normal">Montant: 250,000 XOF</p>
            </div>
          </div>
          <div className="shrink-0">
            <div className="flex items-center justify-center px-3 py-1 bg-[#1E90FF]/20 rounded-full">
              <p className="text-xs font-bold text-[#1E90FF]">En attente</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
