export const AddMember = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-gradient-to-b from-[#4B0000] to-background-dark text-white">
      <header className="flex shrink-0 items-center justify-between bg-transparent p-4 pb-2">
        <button className="flex size-12 items-center justify-center text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-white">Nouveau Membre</h1>
        <div className="size-12"></div>
      </header>
      <main className="flex flex-1 flex-col p-4">
        <div className="mx-auto flex w-full max-w-md flex-col items-center">
          <div className="flex w-full flex-col items-center gap-4 py-6">
            <div className="relative">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 border-2 border-white/20" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDRlrKGUr5HDw4-BobMY5FbdOmdB5qrBQb4-mT6mlgldXpZfg7GFVPRv4ah_xQ3QLEO3rrLfQL8owrV4SYsBjKHuDpJ5_mWpyZLV5LE2THs6ClKAGDy0pyBCsNIEnSPcNG8l2HfmkYjHGgASxKqFiMrc53aHcOHZDr9-aBVGekqcriHCxmS3f1DL2dUFzrYyloVXYotaGu7UwkOviDiGzL-ys3v8nxfUH6-03YEqLlgDZ8zB4l1GZ177uwMRY_Zbp7xG1wTUANXmufM')"}}></div>
              <div className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#1a1a1a] bg-[#333333] text-white">
                <span className="material-symbols-outlined text-lg">photo_camera</span>
              </div>
            </div>
          </div>
          <form className="flex w-full flex-col gap-5">
            <label className="flex flex-col w-full">
              <p className="text-[#B0B0B0] text-sm font-medium leading-normal pb-2">Nom de famille</p>
              <div className="flex w-full items-stretch rounded-lg border border-[#444] bg-[#1a1a1a] focus-within:border-primary">
                <div className="text-[#B0B0B0] flex items-center justify-center pl-4">
                  <span className="material-symbols-outlined text-xl">person</span>
                </div>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg bg-transparent text-white focus:outline-0 focus:ring-0 h-14 placeholder:text-[#666] p-4 text-base font-normal leading-normal" placeholder="Saisir le nom de famille" value=""/>
              </div>
            </label>
            <label className="flex flex-col w-full">
              <p className="text-[#B0B0B0] text-sm font-medium leading-normal pb-2">Prénom</p>
              <div className="flex w-full items-stretch rounded-lg border border-[#444] bg-[#1a1a1a] focus-within:border-primary">
                <div className="text-[#B0B0B0] flex items-center justify-center pl-4">
                  <span className="material-symbols-outlined text-xl">person</span>
                </div>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg bg-transparent text-white focus:outline-0 focus:ring-0 h-14 placeholder:text-[#666] p-4 text-base font-normal leading-normal" placeholder="Saisir le prénom" value=""/>
              </div>
            </label>
            <label className="flex flex-col w-full">
              <p className="text-[#B0B0B0] text-sm font-medium leading-normal pb-2">Numéro de téléphone</p>
              <div className="flex w-full items-stretch rounded-lg border border-[#444] bg-[#1a1a1a] focus-within:border-primary">
                <div className="text-[#B0B0B0] flex items-center justify-center pl-4">
                  <span className="material-symbols-outlined text-xl">phone</span>
                </div>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg bg-transparent text-white focus:outline-0 focus:ring-0 h-14 placeholder:text-[#666] p-4 text-base font-normal leading-normal" placeholder="+228 XX XX XX XX" value=""/>
              </div>
            </label>
            <label className="flex flex-col w-full">
              <p className="text-[#B0B0B0] text-sm font-medium leading-normal pb-2">Adresse e-mail</p>
              <div className="flex w-full items-stretch rounded-lg border border-[#444] bg-[#1a1a1a] focus-within:border-primary">
                <div className="text-[#B0B0B0] flex items-center justify-center pl-4">
                  <span className="material-symbols-outlined text-xl">mail</span>
                </div>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg bg-transparent text-white focus:outline-0 focus:ring-0 h-14 placeholder:text-[#666] p-4 text-base font-normal leading-normal" placeholder="exemple@email.com" type="email" value=""/>
              </div>
            </label>
          </form>
        </div>
      </main>
      <footer className="sticky bottom-0 mt-auto w-full bg-background-dark/80 p-4 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-md flex-col gap-3">
          <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-4 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Créer le Membre</span>
          </button>
          <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-4 border border-primary bg-transparent text-primary text-base font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Annuler</span>
          </button>
        </div>
      </footer>
    </div>
  )
}
