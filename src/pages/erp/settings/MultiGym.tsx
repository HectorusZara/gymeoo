export const MultiGym = () => {
  return (
    <div className="flex-1">
      <header className="sticky top-0 z-40 flex items-center bg-[#3D0000]/80 p-4 pb-3 backdrop-blur-sm justify-between">
        <button className="flex items-center justify-center p-2 rounded-full">
          <span className="material-symbols-outlined text-white text-3xl">menu</span>
        </button>
        <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">Mes Salles</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center rounded-full p-2 text-white">
            <span className="material-symbols-outlined text-3xl">search</span>
          </button>
        </div>
      </header>
      <div className="flex flex-col gap-4 p-4">
        <div className="flex flex-col gap-4 bg-black/20 p-4 rounded-xl border border-white/10 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-14 shrink-0" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD1U-AH6-yzMBlQvPQvbsKvIuoituRxtE_K1VPOzXUKtXm2yONhgeUCvui-N01e5uY4JKLbq8AfzWp2wrw_sViZYiseUgwL5dd51vG7NNYVFVTkfwHK54ajYxydA38m4n45ZzidFk_N3oM7WXPlPIK1p3fFSp7MrfNsIW-tT12n0belbYBvPRw8wdqwvakA0vz4Ezuvq5L4KXYzdSpbqWmRvcNebkjbuIH6Yf74UTFM88CjEcoF3MBl7285wvuiSzZ6Z8X2rs9zZdpB')"}}></div>
            <div className="flex flex-1 flex-col justify-center">
              <p className="text-white text-lg font-bold leading-tight">Dynamic Gym Paris</p>
              <p className="text-[#A0A0A0] text-sm font-normal leading-normal mt-1">123 Rue de Rivoli, 75001 Paris</p>
            </div>
            <div className="shrink-0">
              <button className="flex size-10 items-center justify-center rounded-full bg-[#FF1B1B]">
                <span className="material-symbols-outlined text-white text-2xl">qr_code_2</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <button className="fixed bottom-6 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF1B1B] text-white shadow-lg">
        <span className="material-symbols-outlined text-4xl">add</span>
      </button>
    </div>
  );
};
