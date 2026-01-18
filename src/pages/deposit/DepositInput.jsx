const imgEllipse1 = "https://www.figma.com/api/mcp/asset/3c8e3c4c-1f4c-449d-84e4-3d7b1b5fb20f";
const imgFrame = "https://www.figma.com/api/mcp/asset/7e924df3-4667-4a83-a866-5f0b19bcec35";

export default function DepositInput() {
  return (
    <div className="bg-white border border-[#e5e5e5] rounded-2xl w-[448px] p-6 mx-auto mt-10">
      <div className="flex flex-col gap-6">
        {/* Tabs */}
        <div className="border-b border-[#e5e5e5] h-10">
          <button className="border-b-2 border-black h-[38px] px-4">
            <p className="text-sm text-black">Deposit</p>
          </button>
          <button className="h-[38px] px-4">
            <p className="text-sm text-[#737373]">Withdraw</p>
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {/* Token Selector */}
          <div className="flex flex-col gap-2">
            <p className="text-xs text-[#404040]">Token</p>
            <div className="bg-[#fafafa] px-4 py-3 rounded-xl flex gap-2 items-center">
              <img src={imgEllipse1} alt="" className="w-5 h-5" />
              <p className="text-sm text-[#404040]">zkUSD</p>
            </div>
          </div>

          {/* Amount Input */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-xs text-[#404040]">Amount</p>
              <div className="relative">
                <textarea 
                  className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-sm text-[#171717] resize-none"
                  placeholder="0 zkUSD"
                  rows="1"
                ></textarea>
                <button className="absolute right-3 top-3">
                  <img src={imgFrame} alt="" className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Info Text */}
            <div className="flex flex-col gap-1 text-xs text-[rgba(64,64,64,0.6)]">
              <p>Fixed amounts only, to protect your privacy.</p>
              <p>Your deposit will join other users in the same amount pool.</p>
              <p>Keep your note safe — it's the only way to withdraw.</p>
            </div>
          </div>

          {/* Deposit Button */}
          <button className="bg-black rounded-xl py-4 text-white text-base font-medium">
            Deposit
          </button>
        </div>
      </div>
    </div>
  );
}
