export const Equipments = () => {
  return (
    <main className="flex-1 px-4 py-4 space-y-6">
      <div className="flex gap-3 overflow-x-auto pb-2">
        <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-[#2C2C2C] pl-4 pr-3 border border-transparent hover:border-white/20 transition-colors">
          <p className="text-white text-sm font-medium leading-normal">Filtrer par Type</p>
          <span className="material-symbols-outlined text-white text-lg">expand_more</span>
        </button>
        <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-[#2C2C2C] pl-4 pr-3 border border-transparent hover:border-white/20 transition-colors">
          <p className="text-white text-sm font-medium leading-normal">Filtrer par État</p>
          <span className="material-symbols-outlined text-white text-lg">expand_more</span>
        </button>
      </div>
      <div className="space-y-3">
        <div className="flex items-center gap-4 bg-[#1A1A1A]/80 p-3 rounded-lg border border-[#2C2C2C]">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-14 shrink-0" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhXFSqisNUgF7sgzJdUnavdka_PJqTyGiER0IPmFHATiXMQcTor5MCc6VRtqNWNHEc5iLX2DzYQwMbkdVB_r6cTx4E8sUSTPJImkcUAfxEbGyZPrd0MJ6FHENeXDLXa5wnjB-74wCJtmfts9fVPcsNHbTdUsufgssTqkj8Jn9nHtXkNLkrCFs28R6lYtEaTZjxeik1I8d9V2f5FaP5BJPO-xINisBHWOoagbwRr__RLO8xiMXnsdzuruhRjF88QV_vIlmfQhtTZOUM')"}}></div>
          <div className="flex flex-col justify-center flex-1">
            <p className="text-white text-base font-semibold leading-normal line-clamp-1">Tapis de course TechnoGym 2.0</p>
            <p className="text-[#B0B0B0] text-sm font-normal leading-normal line-clamp-2">Type: Cardio</p>
          </div>
          <div className="shrink-0">
            <div className="flex items-center justify-center rounded-full bg-green-500/10 px-3 py-1">
              <div className="size-2 rounded-full bg-green-400 mr-2"></div>
              <p className="text-green-400 text-xs font-medium">Fonctionnel</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-[#1A1A1A]/80 p-3 rounded-lg border border-[#2C2C2C]">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-14 shrink-0" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDcP_OBcnOPD05CFQoAzn31TGQjLJpVGIWERvaeC3HvPjrDluQlA-Uy_RleDbKUqyQHon3RfD8xQd3uiVbNiXJXozZIRk_qYGTjPYff35mnG-2z4taK2ip36-o4DPiYVGznlndp5vkNB-M8iVqJl1X4dFn2wntWYKiTgF_qBrO3jYTWjgwoJpYt6vGf6sibDv0HphPTjaUbm7AMlkgvB5YmeWsAMXrWOAKgSGiqmCLXTNRXKSzzGetU7MYZ7XulcTOVPkSUqWUjhLuI')"}}></div>
          <div className="flex flex-col justify-center flex-1">
            <p className="text-white text-base font-semibold leading-normal line-clamp-1">Vélo elliptique Precor</p>
            <p className="text-[#B0B0B0] text-sm font-normal leading-normal line-clamp-2">Type: Cardio</p>
          </div>
          <div className="shrink-0">
            <div className="flex items-center justify-center rounded-full bg-orange-500/10 px-3 py-1">
              <div className="size-2 rounded-full bg-orange-400 mr-2"></div>
              <p className="text-orange-400 text-xs font-medium">À surveiller</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
