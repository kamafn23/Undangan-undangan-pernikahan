import { useState } from "react";
import { Copy, Check, Gift, Landmark, Send } from "lucide-react";

export default function GiftSection() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const bankAccounts = [
    {
      bankName: "Bank BCA",
      accountNumber: "8420918231",
      holderName: "AHMAD RIAN SAPUTRA",
    },
    {
      bankName: "Bank Mandiri",
      accountNumber: "1320098172635",
      holderName: "AMIRA JASMINE",
    },
  ];

  const handleCopy = (num: string, index: number) => {
    navigator.clipboard.writeText(num);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8">
      <div className="glass-card border border-white/50 rounded-[32px] p-6 md:p-8 text-center space-y-6 shadow-xl">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-100/50 text-wedding-rose mb-2 shadow-xs">
          <Gift className="w-6 h-6" />
        </div>
        
        <div className="space-y-2">
          <h4 className="font-serif text-2xl font-bold text-wedding-navy">
            Kirim Kado Digital (Amplop)
          </h4>
          <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
            Doa restu Anda adalah karunia terindah bagi kami. Namun jika Anda ingin memberikan tanda kasih secara digital, Anda dapat mengirimkannya melalui rekening berikut:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
          {bankAccounts.map((acc, index) => (
            <div
              key={index}
              className="glass-card-dense border border-white/60 p-5 rounded-[24px] relative shadow-md hover:border-wedding-rose/25 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-2 text-wedding-navy">
                  <Landmark className="w-4 h-4 text-wedding-rose" />
                  <span className="font-bold text-sm tracking-wider">{acc.bankName}</span>
                </div>
                <button
                  onClick={() => handleCopy(acc.accountNumber, index)}
                  className="text-[10px] font-semibold text-wedding-rose flex items-center space-x-1 bg-white/70 hover:bg-white/90 border-none px-3 py-1.5 rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  {copiedIndex === index ? (
                    <>
                      <Check className="w-3 h-3 text-green-600" />
                      <span className="text-green-600">Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              <p className="font-mono text-md font-bold text-gray-800 tracking-wider mb-1">
                {acc.accountNumber}
              </p>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                a.n. {acc.holderName}
              </p>
            </div>
          ))}
        </div>

        <div className="text-[10px] text-gray-400 border-t border-black/5 pt-4">
          <p>Terima kasih banyak atas ketulusan dan kebaikan Anda.</p>
          <p className="mt-0.5">Semoga Allah SWT membalas segala bentuk kebaikan Anda dengan berlipat ganda.</p>
        </div>
      </div>
    </div>
  );
}
