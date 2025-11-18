export const Members = () => {
  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-30 flex items-center justify-between bg-[#3D0000]/50 backdrop-blur-md p-4 h-20 border-b border-white/10 -m-8 mb-0">
        <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em] flex-1 lg:ml-0 ml-4">Membres</h2>
        <button className="flex cursor-pointer items-center justify-center rounded-full h-12 w-12 bg-primary text-white hover:bg-red-700 transition-colors">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </header>
      <div className="px-4 py-4 sticky top-20 z-20 bg-gradient-to-b from-[#3D0000] via-[#3D0000]/80 to-transparent -mx-8 -mt-1">
        <div className="relative w-full">
          <span className="material-symbols-outlined text-[#B0B0B0] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-2xl">search</span>
          <input className="form-input w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-black/30 h-14 placeholder:text-[#B0B0B0] pl-12 pr-4 text-base font-normal" placeholder="Rechercher un membre..." type="text"/>
        </div>
      </div>
      <div className="flex flex-col p-4 space-y-2 -mx-8">
        {/* Placeholder for member list */}
        <div className="flex items-center gap-4 bg-black/20 p-3 rounded-lg min-h-[72px] justify-between hover:bg-black/40 transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDaOKzU-WHtQnVI-Xl361wvHc3rFcjmb06Zi3tdApAqC2eC_QDcuTIh658y9mtq-G3-9RIINSriFRdMpaxaYxoeaL2Ws-4KjHoxfXb9h30jvISDmJVE7L0bpAx1GvUuAybXs3bJWf-2S0jumU5--dWPpJJch1RJ-B6k8QlcHRx1dxkdVcgWlsFPDwr-96GB4vCzvA5fEfIkqT3FX5coUWFoe9-q20xvOFVmZkLVMOmms-h446WcfrR5UVS27iUJOji1bpnl42kum12V')"}}></div>
            <div className="flex flex-col justify-center">
              <p className="text-white text-base font-semibold leading-normal line-clamp-1">Jean Dupont</p>
              <p className="text-[#B0B0B0] text-sm font-normal leading-normal line-clamp-2">+33 6 12 34 56 78</p>
            </div>
          </div>
          <div className="shrink-0">
            <div className="flex items-center justify-center"><div className="flex items-center gap-2 rounded-full bg-green-500/20 px-3 py-1 text-xs font-bold text-green-400"><div className="size-2 rounded-full bg-green-400"></div>Actif</div></div>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-black/20 p-3 rounded-lg min-h-[72px] justify-between hover:bg-black/40 transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAp-wxSVOFTVQzx7WSBMIVNseo-rW7hLb-weJNpxP4ZBhoO_Rlh8QW76ze6iuKSrqYjeLlFYVj9ZRzrQVxRVz5E94YCvb7vX-HxnIm5PCHekaEDvO5V00Hr5ZxZoLWigwIosz41YT_ZZGUcrzXIB89fmZreDWsvpgEZIc453sqy4sSw_s-PxSjmRT8GbwOMMdn-rzvY93iAbrosF44o8Fku6mniQwbWp0PucrTfj9YaSPXLc0l9Oy77MaRtcPrWze6zTb_DdJ33TVP6')"}}></div>
            <div className="flex flex-col justify-center">
              <p className="text-white text-base font-semibold leading-normal line-clamp-1">Marie Curie</p>
              <p className="text-[#B0B0B0] text-sm font-normal leading-normal line-clamp-2">+33 6 98 76 54 32</p>
            </div>
          </div>
          <div className="shrink-0">
            <div className="flex items-center justify-center"><div className="flex items-center gap-2 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-bold text-orange-400"><div className="size-2 rounded-full bg-orange-400"></div>À renouveler</div></div>
          </div>
        </div>
      </div>
    </div>
  )
}
