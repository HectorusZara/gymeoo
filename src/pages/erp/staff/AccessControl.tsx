export const AccessControl = () => {
  return (
    <main className="flex-1 flex flex-col p-4">
      <div className="flex flex-col items-center gap-6 rounded-xl p-6 flex-1 justify-center">
        <div className="relative w-full max-w-sm">
          <div className="relative w-full pt-[100%] border-2 border-dashed border-gray-600 rounded-xl">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="material-symbols-outlined text-white/50" style={{fontSize: "80px"}}>qr_code_2</span>
            </div>
          </div>
        </div>
        <div className="flex max-w-[480px] flex-col items-center gap-2 mt-6">
          <p className="text-white text-lg font-bold leading-tight tracking-tight text-center">Scanner un QR Code</p>
          <p className="text-[#A0A0A0] text-sm font-normal leading-normal max-w-[300px] text-center">Placez le QR code du membre dans le cadre pour vérifier son accès.</p>
        </div>
      </div>
    </main>
  );
};
