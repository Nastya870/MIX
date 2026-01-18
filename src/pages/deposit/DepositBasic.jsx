const imgEllipse1 = "https://www.figma.com/api/mcp/asset/3c8e3c4c-1f4c-449d-84e4-3d7b1b5fb20f";

export default function DepositBasic() {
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

          {/* Amount Slider */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-xs text-[#404040]">Amount</p>
              <div className="relative h-10">
                <div className="absolute top-0.5 left-0 right-0 h-2 bg-[#e5e5e5] rounded-full"></div>
                <div className="absolute top-0.5 left-0 h-2 bg-black rounded-full w-[145px]"></div>
                
                {/* Slider Points */}
                <div className="absolute left-0 -top-0.5 w-3 h-3 bg-[#d4d4d4] rounded-full"></div>
                <div className="absolute left-[133px] -top-0.5 w-3 h-3 bg-black rounded-full"></div>
                <div className="absolute left-[265px] -top-0.5 w-3 h-3 bg-[#d4d4d4] rounded-full"></div>
                <div className="absolute right-0 -top-0.5 w-3 h-3 bg-[#d4d4d4] rounded-full"></div>

                {/* Labels */}
                <div className="absolute top-6 left-0 right-0 flex justify-between text-xs text-[#525252]">
                  <p className="translate-x-[-50%] ml-2">100</p>
                  <p className="translate-x-[-50%] ml-[139px]">1K</p>
                  <p className="translate-x-[-50%] ml-[271px]">10K</p>
                  <p className="mr-0">100K</p>
                </div>
              </div>
            </div>

            {/* Custom Button */}
            <button className="bg-white border border-[#e5e5e5] rounded-xl py-3 text-sm text-[#404040]">
              Custom
            </button>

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
