import { Outlet, Link } from 'react-router-dom';

export const ERPLayout = () => {
  return (
    <div className="relative flex min-h-screen w-full bg-gradient-to-b from-[#3D0000] to-[#0A0A0A]">
      <div className="flex h-full min-h-screen">
        <aside className="hidden w-64 flex-col gap-4 border-r border-white/10 bg-[#000000]/30 p-4 lg:flex">
          <div className="flex h-12 items-center gap-2 px-4">
            <span className="material-symbols-outlined text-primary text-3xl">exercise</span>
            <h1 className="text-xl font-bold text-white">Gyméoo ERP</h1>
          </div>
          <ul className="flex flex-col gap-2">
            <li>
              <Link to="/erp/dashboard" className="flex h-12 items-center gap-4 rounded-lg px-4 text-white/70 hover:bg-white/5 hover:text-white">
                <span className="material-symbols-outlined">dashboard</span>
                <p className="truncate text-base font-semibold leading-tight">Dashboard</p>
              </Link>
            </li>
            <li>
              <Link to="/erp/members" className="flex h-12 items-center gap-4 rounded-lg px-4 text-white/70 hover:bg-white/5 hover:text-white">
                <span className="material-symbols-outlined">group</span>
                <p className="truncate text-base font-semibold leading-tight">Membres</p>
              </Link>
            </li>
            <li>
              <Link to="/erp/articles" className="flex h-12 items-center gap-4 rounded-lg px-4 text-white/70 hover:bg-white/5 hover:text-white">
                <span className="material-symbols-outlined">inventory_2</span>
                <p className="truncate text-base font-semibold leading-tight">Articles</p>
              </Link>
            </li>
            <li>
              <Link to="/erp/planning" className="flex h-12 items-center gap-4 rounded-lg px-4 text-white/70 hover:bg-white/5 hover:text-white">
                <span className="material-symbols-outlined">calendar_month</span>
                <p className="truncate text-base font-semibold leading-tight">Planning</p>
              </Link>
            </li>
            <li>
              <Link to="/erp/stats" className="flex h-12 items-center gap-4 rounded-lg px-4 text-white/70 hover:bg-white/5 hover:text-white">
                <span className="material-symbols-outlined">bar_chart</span>
                <p className="truncate text-base font-semibold leading-tight">Statistiques</p>
              </Link>
            </li>
          </ul>
        </aside>
        <main className="flex-1">
          <header className="flex h-16 items-center justify-between border-b border-white/10 p-4">
            <div className="flex items-center gap-4">
              <button className="text-white lg:hidden">
                <span className="material-symbols-outlined text-2xl">menu</span>
              </button>
            </div>
            <button className="size-10 rounded-full bg-white/10">
              <span className="material-symbols-outlined text-white">person</span>
            </button>
          </header>
          <div className="p-4 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
