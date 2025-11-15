import { Link, useNavigate } from 'react-router-dom';

export const SignUp = () => {
  const navigate = useNavigate();
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden pt-12">
      <div className="flex flex-col items-center gap-4 px-6 pt-4 pb-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg">
          <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1, 'wght' 600" }}>fitness_center</span>
        </div>
        <span className="text-2xl font-bold tracking-tight text-white">Gyméoo</span>
      </div>
      <h1 className="text-gray-900 dark:text-white tracking-tight text-3xl font-bold leading-tight px-6 text-center pb-1 pt-4 font-display">Bienvenue sur Gyméoo</h1>
      <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal pb-6 px-6 text-center font-display">Créez votre compte pour commencer.</p>
      <div className="flex w-full flex-col gap-4 px-6 py-3">
        <label className="flex flex-col w-full">
          <p className="text-gray-800 dark:text-gray-300 text-sm font-medium leading-normal pb-2 font-display">Nom</p>
          <div className="relative flex items-center">
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-black/30 focus:border-primary h-14 placeholder:text-gray-500 dark:placeholder:text-gray-600 px-4 text-base font-normal leading-normal" placeholder="Votre nom de famille" type="text" value="" />
          </div>
        </label>
        <label className="flex flex-col w-full">
          <p className="text-gray-800 dark:text-gray-300 text-sm font-medium leading-normal pb-2 font-display">Prénoms</p>
          <div className="relative flex items-center">
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-black/30 focus:border-primary h-14 placeholder:text-gray-500 dark:placeholder:text-gray-600 px-4 text-base font-normal leading-normal" placeholder="Vos prénoms" type="text" value="" />
          </div>
        </label>
        <div className="flex flex-col w-full">
          <p className="text-gray-800 dark:text-gray-300 text-sm font-medium leading-normal pb-2 font-display">Téléphone (WhatsApp)</p>
          <div className="flex items-center gap-2">
            <input className="form-input flex w-1/4 min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-black/30 focus:border-primary h-14 placeholder:text-gray-500 dark:placeholder:text-gray-600 px-4 text-base font-normal leading-normal text-center" placeholder="+228" type="tel" value="" />
            <input className="form-input flex w-3/4 min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-black/30 focus:border-primary h-14 placeholder:text-gray-500 dark:placeholder:text-gray-600 px-4 text-base font-normal leading-normal" placeholder="90273531" type="tel" value="" />
          </div>
        </div>
        <label className="flex flex-col w-full">
          <p className="text-gray-800 dark:text-gray-300 text-sm font-medium leading-normal pb-2 font-display">Mot de passe</p>
          <div className="relative flex items-center">
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-black/30 focus:border-primary h-14 placeholder:text-gray-500 dark:placeholder:text-gray-600 pl-4 pr-12 text-base font-normal leading-normal" placeholder="Créez votre mot de passe" type="password" value="" />
            <button className="absolute right-4 text-gray-400 dark:text-gray-500 focus:outline-none">
              <span className="material-symbols-outlined">visibility_off</span>
            </button>
          </div>
        </label>
        <label className="flex flex-col w-full">
          <p className="text-gray-800 dark:text-gray-300 text-sm font-medium leading-normal pb-2 font-display">Répéter le mot de passe</p>
          <div className="relative flex items-center">
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-black/30 focus:border-primary h-14 placeholder:text-gray-500 dark:placeholder:text-gray-600 pl-4 pr-12 text-base font-normal leading-normal" placeholder="Confirmez votre mot de passe" type="password" value="" />
            <button className="absolute right-4 text-gray-400 dark:text-gray-500 focus:outline-none">
              <span className="material-symbols-outlined">visibility_off</span>
            </button>
          </div>
        </label>
      </div>
      <div className="px-6 py-4 mt-4">
        <button onClick={() => navigate('/verify')} className="flex w-full items-center justify-center rounded-full bg-primary h-14 text-white text-base font-bold leading-normal shadow-lg shadow-primary/30 transition-transform active:scale-95">Créer un compte</button>
      </div>
      <div className="flex items-center justify-center gap-2 px-6 pb-8 pt-2">
        <p className="text-sm text-gray-500 dark:text-gray-400">Déjà un compte ?</p>
        <Link to="/login" className="text-sm font-medium text-primary hover:underline">Se connecter</Link>
      </div>
    </div>
  )
}
