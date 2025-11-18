export const StaffMobile = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      <div className="flex flex-col gap-2 p-4 pt-6">
        <a className="group flex items-center gap-4 rounded-xl bg-neutral-100/50 p-4 transition-colors duration-200 hover:bg-neutral-200/60 dark:bg-neutral-800/40 dark:hover:bg-neutral-800/80" href="#">
          <div className="flex shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary size-12">
            <span className="material-symbols-outlined">group</span>
          </div>
          <p className="flex-1 truncate text-base font-medium leading-normal text-neutral-800 dark:text-neutral-100">Gestion des Membres</p>
          <div className="shrink-0 text-neutral-500 dark:text-neutral-400">
            <span className="material-symbols-outlined">chevron_right</span>
          </div>
        </a>
        <a className="group flex items-center gap-4 rounded-xl bg-neutral-100/50 p-4 transition-colors duration-200 hover:bg-neutral-200/60 dark:bg-neutral-800/40 dark:hover:bg-neutral-800/80" href="#">
          <div className="flex shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary size-12">
            <span className="material-symbols-outlined">fitness_center</span>
          </div>
          <p className="flex-1 truncate text-base font-medium leading-normal text-neutral-800 dark:text-neutral-100">Gestion des Équipements</p>
          <div className="shrink-0 text-neutral-500 dark:text-neutral-400">
            <span className="material-symbols-outlined">chevron_right</span>
          </div>
        </a>
      </div>
    </div>
  )
};
