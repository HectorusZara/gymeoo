import { useNavigate } from 'react-router-dom';

export const ForgotPassword = () => {
  const navigate = useNavigate();
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark group/design-root overflow-x-hidden">
      <div className="flex flex-col items-center gap-4 px-6 pt-16 pb-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg">
          <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1, 'wght' 600" }}>fitness_center</span>
        </div>
        <span className="text-2xl font-bold tracking-tight text-white">Gyméoo</span>
      </div>
      <div className="px-6 text-center">
        <h1 className="text-white tracking-tight text-3xl font-bold leading-tight font-display">Mot de passe oublié ?</h1>
        <p className="text-gray-400 text-base font-normal leading-normal pt-2 pb-8 font-display">Pas de souci ! Entrez votre numéro de téléphone pour recevoir un code de réinitialisation.</p>
      </div>
      <div className="flex w-full flex-col gap-4 px-6 py-3">
        <label className="flex flex-col w-full">
          <p className="text-gray-300 text-sm font-medium leading-normal pb-2 font-display">Téléphone (WhatsApp)</p>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-4 text-gray-500">call</span>
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-700 bg-black/30 focus:border-primary h-14 placeholder:text-gray-600 pl-12 pr-4 text-base font-normal leading-normal" placeholder="Saisissez votre numéro" type="tel" value="" />
          </div>
        </label>
      </div>
      <div className="flex-grow"></div>
      <div className="px-6 py-8 mt-4">
        <button onClick={() => navigate('/verify')} className="flex w-full items-center justify-center rounded-lg bg-primary h-14 text-white text-base font-bold leading-normal shadow-lg shadow-primary/30 transition-transform active:scale-95">Envoyer le code de réinitialisation</button>
      </div>
    </div>
  )
}
