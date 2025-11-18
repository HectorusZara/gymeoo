export const Schedule = () => {
  return (
    <main className="flex-1 px-4 pb-8">
      <div className="flex items-center justify-between py-5">
        <button className="rounded-full bg-[#1C1C1C] p-2.5 text-white/80 hover:bg-white/20 transition-colors">
          <span className="material-symbols-outlined text-2xl">chevron_left</span>
        </button>
        <h1 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] text-center">18 - 24 Nov</h1>
        <button className="rounded-full bg-[#1C1C1C] p-2.5 text-white/80 hover:bg-white/20 transition-colors">
          <span className="material-symbols-outlined text-2xl">chevron_right</span>
        </button>
      </div>
      <div className="space-y-6">
        <div>
          <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-3 pt-4 border-b border-white/10">Lundi</h3>
          <div className="mt-4 space-y-3">
            <div className="bg-[#1C1C1C] rounded-lg p-4 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-shrink-0 font-bold text-white w-20">09:00</div>
              <div className="flex-grow">
                <h4 className="font-bold text-white">CrossFit HIIT</h4>
                <p className="text-[#B0B0B0] text-sm">Coach: Alex Dupont</p>
                <p className="text-[#B0B0B0] text-sm mt-1">
                  <span className="material-symbols-outlined text-sm align-middle mr-1">group</span>
                  12/20 participants
                </p>
              </div>
              <button className="w-full sm:w-auto flex-shrink-0 bg-primary text-white font-bold py-2.5 px-6 rounded-full text-sm leading-normal transition-transform hover:scale-105">Marquer présence</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
