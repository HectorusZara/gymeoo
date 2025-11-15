import { Link } from 'react-router-dom';

export const Login = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden pt-12">
      <div className="flex flex-col items-center gap-4 px-6 pt-4 pb-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg">
          <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1, 'wght' 600" }}>fitness_center</span>
        </div>
        <span className="text-2xl font-bold tracking-tight text-white">Gyméoo</span>
      </div>
      <h1 className="text-gray-900 dark:text-white tracking-tight text-3xl font-bold leading-tight px-6 text-center pb-1 pt-4 font-display">Bienvenue sur Gyméoo</h1>
      <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal pb-6 px-6 text-center font-display">Prêt à dépasser vos limites ?</p>
      <div className="flex px-6 py-3">
        <div className="flex h-12 flex-1 items-center justify-center rounded-full bg-gray-200 dark:bg-black/40 p-1.5">
          <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 has-[:checked]:bg-primary has-[:checked]:shadow-lg has-[:checked]:shadow-primary/30 has-[:checked]:text-white text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal transition-colors duration-300">
            <span className="truncate">Se connecter</span>
            <input defaultChecked className="invisible w-0" name="auth-toggle" type="radio" value="Se connecter" />
          </label>
          <Link to="/signup" className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 has-[:checked]:bg-primary has-[:checked]:shadow-lg has-[:checked]:shadow-primary/30 has-[:checked]:text-white text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal transition-colors duration-300">
            <span className="truncate">Créer un compte</span>
          </Link>
        </div>
      </div>
      <div className="flex w-full flex-col gap-4 px-6 py-3">
        <label className="flex flex-col w-full">
          <p className="text-gray-800 dark:text-gray-300 text-sm font-medium leading-normal pb-2 font-display">Téléphone (WhatsApp)</p>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-4 text-gray-400 dark:text-gray-500">call</span>
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-black/30 focus:border-primary h-14 placeholder:text-gray-500 dark:placeholder:text-gray-600 pl-12 pr-4 text-base font-normal leading-normal" placeholder="Saisissez votre numéro" type="tel" value="" />
          </div>
        </label>
        <label className="flex flex-col w-full">
          <p className="text-gray-800 dark:text-gray-300 text-sm font-medium leading-normal pb-2 font-display">Mot de passe</p>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-4 text-gray-400 dark:text-gray-500">lock</span>
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-black/30 focus:border-primary h-14 placeholder:text-gray-500 dark:placeholder:text-gray-600 pl-12 pr-12 text-base font-normal leading-normal" placeholder="Saisissez votre mot de passe" type="password" value="" />
            <button className="absolute right-4 text-gray-400 dark:text-gray-500 focus:outline-none">
              <span className="material-symbols-outlined">visibility_off</span>
            </button>
          </div>
        </label>
        <div className="w-full flex justify-end pt-1">
          <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline">Mot de passe oublié ?</Link>
        </div>
      </div>
      <div className="px-6 py-4">
        <button className="flex w-full items-center justify-center rounded-lg bg-primary h-14 text-white text-base font-bold leading-normal shadow-lg shadow-primary/30 transition-transform active:scale-95">Se connecter</button>
      </div>
      <div className="flex items-center gap-4 px-6 py-4">
        <hr className="flex-grow border-t border-gray-300 dark:border-gray-700" />
        <p className="text-sm text-gray-500 dark:text-gray-400 font-display">ou continuer avec</p>
        <hr className="flex-grow border-t border-gray-300 dark:border-gray-700" />
      </div>
      <div className="flex justify-center gap-4 px-6 pb-8">
        <button className="flex h-14 w-14 items-center justify-center rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-black/30 transition-transform active:scale-95">
          <img alt="Google logo" className="h-6 w-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbjv5uzifqpD3kKX0DXqKXBL2wce2tRk-LOI-J0hBcggHks5KFJuulH7O8ZcoIu5I6FjzxgErPVD8ZTxkNh58INPZCs-MO71xpadIr7rONFKqn3MoO-zIJxJ7LLaGtaFu7na-TnHVE4h7pNvxJNyY_TP4s3H8xb8TiqCLnUk-nR7cxaajxK7D56MVePAeQs79Cc0oLr4Ra2qCv7_MRr8Xq2_o9lVZofQ5mh3CIFJfdIUUqap74JimbY5WsLvsuLRp59qMinWJV9pTt" />
        </button>
        <button className="flex h-14 w-14 items-center justify-center rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-black/30 transition-transform active:scale-95">
          <img alt="Apple logo" className="h-6 w-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdlJNKkmnxvu89FaGTzLdeJHeM570G_0s460c92G20od1jXS8oVPDgcva46LIWN2Gg9anxIUypu-OY8giOeD-WH66CdQE6RH4B4kN8iAvqgaS2D0dJ_l6ga40G-OxPssDAV73x8zWUsVTbvHM_xbiaaK6aKkWYrVUMG062ZPDu6HSj9_pFGGeSrT3gMZGZeOPbD7FslvunqsoLA5slJnsHVkdQoMsyav3TNQBAFIzRFcEJFol2qmvtF9q8xke6iu2pGJDnus9c8Lqs" />
        </button>
      </div>
    </div>
  )
}
