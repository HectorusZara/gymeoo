export const UserManagement = () => {
  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h3 className="text-white text-lg font-bold tracking-tight">Liste des utilisateurs</h3>
        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#E50000] text-white gap-2 text-base font-bold leading-normal tracking-wide hover:bg-[#c00000] transition-colors">
          <span className="material-symbols-outlined">person_add</span>
          <span className="truncate">Inviter un utilisateur</span>
        </button>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 bg-black/20 rounded-xl p-4 border border-white/10">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="flex items-center gap-4">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBwic9XA2dWBIVCJQ9t2CxGDWwbAUjvVLYmopQWdKMIdmX5gF8Bwh8UfrD0OF7277bEfIlQObM3IRv_csEvqjiuKDVloPbu0Xm-Q2JajvqWS7RI7RL-EUBbWr7HDlmU1N2PSrRCxOWfyXoBLufLh1qyprcUGhQ1-z9JVpx2eSWK-NcC8dXW1ryBGtHHRFDAwuCeWukGe0ab9xfQNUnAXLIgcC2JXxOuQaYHhF55-dgQc_HcvgKVQSKgaQ-7IpJhJ35LGSSOsQruthkX')"}}></div>
              <p className="text-white text-lg font-medium leading-normal">Koffi Amegan</p>
            </div>
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative w-full md:w-48">
                <select className="w-full appearance-none bg-white/5 border border-white/20 rounded-lg py-2 px-3 text-white leading-tight focus:outline-none focus:border-[#E50000] focus:ring-1 focus:ring-[#E50000]">
                  <option className="bg-[#1A1A1A]">Admin</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white/70">
                  <span className="material-symbols-outlined text-xl">expand_more</span>
                </div>
              </div>
              <div className="flex gap-1">
                <button className="flex size-9 items-center justify-center text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors"><span className="material-symbols-outlined text-xl">edit</span></button>
                <button className="flex size-9 items-center justify-center text-[#E50000]/80 hover:text-[#E50000] hover:bg-[#E50000]/10 rounded-full transition-colors"><span className="material-symbols-outlined text-xl">delete</span></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
