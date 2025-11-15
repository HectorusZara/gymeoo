import { useNavigate } from 'react-router-dom';

export const Verification = () => {
  const navigate = useNavigate();
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden pt-12">
      <div className="flex flex-col items-center gap-4 px-6 pt-4 pb-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg">
          <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1, 'wght' 600" }}>fitness_center</span>
        </div>
        <span className="text-2xl font-bold tracking-tight text-white">Gyméoo</span>
      </div>
      <h1 className="text-gray-900 dark:text-white tracking-tight text-3xl font-bold leading-tight px-6 text-center pb-1 pt-4 font-display">Vérifiez votre identité</h1>
      <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal pb-6 px-6 text-center font-display">Nous avons envoyé un code de vérification à 6 chiffres sur votre numéro WhatsApp.</p>
      <div className="flex w-full flex-col gap-8 px-6 py-3">
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-center gap-2.5 sm:gap-3">
            <input className="form-input flex aspect-square w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-gray-700 bg-gray-900 text-center text-2xl font-bold text-gray-200 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/50" maxLength={1} type="tel" />
            <input className="form-input flex aspect-square w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-gray-700 bg-gray-900 text-center text-2xl font-bold text-gray-200 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/50" maxLength={1} type="tel" />
            <input className="form-input flex aspect-square w-full min-w-0 flex-1 resize-none overflow-.hidden rounded-lg border border-gray-700 bg-gray-900 text-center text-2xl font-bold text-gray-200 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/50" maxLength={1} type="tel" />
            <input className="form-input flex aspect-square w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-gray-700 bg-gray-900 text-center text-2xl font-bold text-gray-200 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/50" maxLength={1} type="tel" />
            <input className="form-input flex aspect-square w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-gray-700 bg-gray-900 text-center text-2xl font-bold text-gray-200 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/50" maxLength={1} type="tel" />
            <input className="form-input flex aspect-square w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-gray-700 bg-gray-900 text-center text-2xl font-bold text-gray-200 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/50" maxLength={1} type="tel" />
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">
          <p className="text-sm text-gray-500 dark:text-gray-400">Vous n'avez pas reçu de code ?</p>
          <button className="text-sm font-medium text-primary hover:underline disabled:text-gray-500 disabled:no-underline disabled:cursor-not-allowed">Renvoyer</button>
          <span className="text-sm text-gray-400">(0:59)</span>
        </div>
      </div>
      <div className="mt-auto px-6 py-8">
        <button onClick={() => navigate('/login')} className="flex w-full items-center justify-center rounded-full bg-primary h-14 text-white text-base font-bold leading-normal shadow-lg shadow-primary/30 transition-transform active:scale-95">Vérifier</button>
      </div>
    </div>
  )
}
