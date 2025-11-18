export const MemberDetails = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col text-text-main-dark pb-28">
      <main className="flex flex-col gap-6 p-4">
        <section className="flex w-full flex-col items-center gap-4 text-center">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-28 w-28 border-2 border-primary" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUHV5GunfLts-o_wOEfRiKTW-__FyPK9jjI_g6ib5Ll5K2LG7BHGaOjs2aMZXZz3FiEDu9ioMeukf2XatIAEknwTfYiRdokR4SqX4Qwgq1a0Vitp-OPgUtOS0XsqSgx8aGIhtSob0ZsrfLulFBYr-E2cyhxRfJ5D2a58eRi6J5S0i8bNg3VmG2YnR8BrP3bFGbGTS9hklRFcEBFPNTbDoMZ7MYzzxRWFrh7dBXuNl2ATVqCSnL_BxyNYK6xV9TkVkMnAL_Woo2PsqW')"}}></div>
          <div className="flex flex-col items-center justify-center">
            <p className="text-2xl font-bold leading-tight tracking-[-0.015em]">Célia Monvoisin</p>
            <p className="text-text-secondary-dark text-base font-normal leading-normal">+228 91 23 45 67</p>
            <p className="text-text-secondary-dark text-sm font-normal leading-normal">ID: 75214</p>
          </div>
        </section>
        <section>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] mb-3">Abonnement actuel</h2>
          <div className="flex flex-col items-stretch justify-start rounded-xl border border-border-dark bg-surface-dark p-4" style={{background: 'linear-gradient(145deg, rgba(229, 9, 20, 0.2) 0%, rgba(18, 18, 18, 0) 40%)'}}>
            <div className="flex w-full flex-col items-stretch justify-center gap-1">
              <p className="text-text-main-dark text-lg font-bold leading-tight tracking-[-0.015em]">Abonnement Premium - 1 an</p>
              <div className="flex items-end justify-between gap-3 pt-2">
                <div className="flex flex-col gap-1">
                  <p className="text-text-secondary-dark text-sm font-normal leading-normal">Jours restants</p>
                  <p className="text-primary text-3xl font-extrabold leading-none">14</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-sm font-medium text-primary">
                  <span className="material-symbols-outlined text-base">warning</span>
                  <span>Expire bientôt</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] mb-3">Historique d’achats</h2>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4 rounded-lg bg-surface-dark p-3 min-h-[72px]">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-border-dark">
                <span className="material-symbols-outlined text-text-secondary-dark">credit_card</span>
              </div>
              <div className="flex flex-col justify-center flex-1">
                <p className="text-base font-medium leading-normal line-clamp-1">Abonnement Premium - 1 an</p>
                <p className="text-sm font-normal leading-normal text-text-secondary-dark line-clamp-2">15 juillet 2023</p>
              </div>
              <div className="shrink-0">
                <p className="text-base font-medium leading-normal">150 000 F</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-lg bg-surface-dark p-3 min-h-[72px]">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-border-dark">
                <span className="material-symbols-outlined text-text-secondary-dark">shopping_bag</span>
              </div>
              <div className="flex flex-col justify-center flex-1">
                <p className="text-base font-medium leading-normal line-clamp-1">Prot. Whey Isolate 1kg</p>
                <p className="text-sm font-normal leading-normal text-text-secondary-dark line-clamp-2">22 juin 2024</p>
              </div>
              <div className="shrink-0">
                <p className="text-base font-medium leading-normal">45 000 F</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="fixed bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-background-dark to-transparent p-4 pt-6">
        <button className="flex w-full items-center justify-center gap-3 rounded-full bg-primary py-4 px-6 text-base font-bold text-white shadow-lg shadow-primary/30 transition-transform duration-200 active:scale-95">
          <span className="material-symbols-outlined">add_shopping_cart</span>
          Faire une vente
        </button>
      </footer>
    </div>
  )
}
