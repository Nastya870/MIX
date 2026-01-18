const imgEllipse1 = "https://www.figma.com/api/mcp/asset/614ae9a8-0c45-4cd2-b358-07181fd21cc0";
const imgEllipse2 = "https://www.figma.com/api/mcp/asset/f6481b7b-99c3-47bc-8465-205882e3b918";
const imgFrame = "https://www.figma.com/api/mcp/asset/6eb1c45e-e242-46d4-b7b6-44b4d1ee3487";
const imgFrame1 = "https://www.figma.com/api/mcp/asset/48055c87-d1f2-4360-ad35-7a024168e674";
const imgFrame2 = "https://www.figma.com/api/mcp/asset/990bc30e-41df-4822-96a9-75c47eb8594e";
const imgFrame3 = "https://www.figma.com/api/mcp/asset/8cc85b79-b4c3-4367-b16f-49aeab2a78e1";

export default function DepositHistory() {
  return (
    <div className="bg-white px-12 py-10 max-w-[540px] mx-auto">
      <div className="flex flex-col gap-8">
        {/* Deposit Form */}
        <div className="bg-white border border-[#e5e5e5] rounded-2xl p-6">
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
                    
                    <div className="absolute left-0 -top-0.5 w-3 h-3 bg-[#d4d4d4] rounded-full"></div>
                    <div className="absolute left-[133px] -top-0.5 w-3 h-3 bg-black rounded-full"></div>
                    <div className="absolute left-[265px] -top-0.5 w-3 h-3 bg-[#d4d4d4] rounded-full"></div>
                    <div className="absolute right-0 -top-0.5 w-3 h-3 bg-[#d4d4d4] rounded-full"></div>

                    <div className="absolute top-6 left-0 right-0 flex justify-between text-xs text-[#525252]">
                      <p className="translate-x-[-50%] ml-2">0.1</p>
                      <p className="translate-x-[-50%] ml-[139px]">1</p>
                      <p className="translate-x-[-50%] ml-[271px]">10</p>
                      <p className="mr-0">100</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1 text-xs text-[rgba(64,64,64,0.6)]">
                  <p>Fixed amounts only, to protect your privacy.</p>
                  <p>Your deposit will join other users in the same amount pool.</p>
                  <p>Keep your note safe — it's the only way to withdraw.</p>
                </div>
              </div>

              <button className="bg-black rounded-xl py-4 text-white text-base font-medium">
                Deposit
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Card */}
        <div className="bg-white border border-[#e5e5e5] rounded-2xl p-6">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <p className="text-base text-black">Statistic</p>
              <div className="bg-[#fafafa] px-4 py-2 rounded-xl flex gap-2 items-center">
                <img src={imgEllipse2} alt="" className="w-4 h-4" />
                <p className="text-xs text-[#404040]">0,1 ETH</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-xs text-[#404040]">Amount deposits (i)</p>
              <p className="text-sm text-black">53,530</p>
            </div>

            <div className="flex gap-2">
              {/* Column 1 */}
              <div className="flex-1 flex flex-col gap-1 text-xs">
                {[
                  { count: '53,530', time: '1h ago' },
                  { count: '53,529', time: '2h ago' },
                  { count: '53,528', time: '3h ago' },
                  { count: '53,527', time: '4h ago' },
                  { count: '53,526', time: '4h ago' },
                ].map((item, i) => (
                  <div key={i} className="bg-[#fafafa] rounded-xl p-3 flex items-center justify-between">
                    <span className="text-[#404040]">{item.count}</span>
                    <span className="text-[rgba(64,64,64,0.6)]">{item.time}</span>
                  </div>
                ))}
              </div>

              {/* Column 2 */}
              <div className="flex-1 flex flex-col gap-1 text-xs">
                {[
                  { count: '53,525', time: '6h ago' },
                  { count: '53,524', time: '6h ago' },
                  { count: '53,523', time: '7h ago' },
                  { count: '53,522', time: '8h ago' },
                  { count: '53,521', time: '9h ago' },
                ].map((item, i) => (
                  <div key={i} className="bg-[#fafafa] rounded-xl p-3 flex items-center justify-between">
                    <span className="text-[#404040]">{item.count}</span>
                    <span className="text-[rgba(64,64,64,0.6)]">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <section className="border border-[#d4d4d4] rounded-xl p-4">
          {/* Filters */}
          <div className="border-b border-[#e5e5e5] pb-4 mb-4">
            <p className="text-[10px] text-[#737373] mb-3 tracking-tight">Filter by</p>
            
            {/* Asset Filter */}
            <div className="flex items-center gap-2 mb-3">
              <p className="text-[10px] text-[#737373] w-16 tracking-tight">Asset</p>
              <div className="flex gap-2">
                <button className="bg-[#e5e5e5] rounded-full px-3 py-1 text-xs text-black tracking-tight">
                  ETH
                </button>
                <button className="bg-white border border-[#d4d4d4] rounded-full px-3 py-1 text-xs text-[#525252] tracking-tight">
                  DAI
                </button>
              </div>
            </div>

            <div className="h-px bg-[#e5e5e5] mb-3"></div>

            {/* Status Filter */}
            <div className="flex items-center gap-2 mb-3">
              <p className="text-[10px] text-[#737373] w-16 tracking-tight">Status</p>
              <div className="flex gap-2">
                <button className="bg-white border border-[#d4d4d4] rounded-full px-3 py-1 text-xs text-[#525252] tracking-tight">
                  Spent
                </button>
                <button className="bg-[#e5e5e5] rounded-full px-3 py-1 text-xs text-black tracking-tight">
                  Unspent
                </button>
              </div>
            </div>

            <div className="h-px bg-[#e5e5e5] mb-3"></div>

            {/* Type Filter */}
            <div className="flex items-center gap-2">
              <p className="text-[10px] text-[#737373] w-16 tracking-tight">Type</p>
              <div className="flex gap-2">
                <button className="bg-[#e5e5e5] rounded-full px-3 py-1 text-xs text-black tracking-tight">
                  Regular
                </button>
                <button className="bg-white border border-[#d4d4d4] rounded-full px-3 py-1 text-xs text-[#525252] tracking-tight">
                  Encrypted
                </button>
              </div>
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-1 mb-4">
            <p className="text-[10px] text-[#737373] tracking-tight">Time passed</p>
            <img src={imgFrame} alt="" className="w-1.5 h-2" />
          </div>

          {/* Transaction Cards */}
          <div className="flex flex-col gap-4">
            {[
              { time: '2 days ago', amount: '0.1 ETH', deposits: '7 deposits', hash: '0x6e942c53bd41f7e712d1890b83aaf…', status: 'Spent' },
              { time: '5 hours ago', amount: '0.1 ETH', deposits: '3 deposits', hash: '0x1a0f3c91e2b4a6d9c0f11d7e8a2c…', status: 'Unspent' },
              { time: 'Yesterday', amount: '1.0 ETH', deposits: '12 deposits', hash: '0x9c44b8d13a0e77f29b3f0a6d11aa…', status: 'Spent' },
              { time: '3 weeks ago', amount: '0.1 ETH', deposits: '0 deposits', hash: '0x7bd2a0c91e55f1a0b0c3e9d12f0b…', status: 'Unspent' },
            ].map((tx, i) => (
              <div key={i} className="border border-[#d4d4d4] rounded-xl p-3">
                <div className="flex items-center justify-between mb-3">
                  <button className="border border-[#a3a3a3] rounded p-1.5">
                    <img src={imgFrame1} alt="" className="w-2 h-2.5" />
                  </button>
                  <div className="flex items-center gap-2">
                    <button className={`border border-[#a3a3a3] rounded p-1.5 ${i === 1 ? 'bg-[rgba(0,0,0,0.14)]' : ''}`}>
                      <img src={imgFrame2} alt="" className="w-3 h-2.5" />
                    </button>
                    <button className="border border-[#a3a3a3] rounded p-1.5">
                      <img src={imgFrame3} alt="" className="w-2 h-2.5" />
                    </button>
                  </div>
                </div>

                <div className="text-[10px] tracking-tight space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#737373]">Time</span>
                    <span className="text-[#404040] text-xs">{tx.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#737373]">Amount</span>
                    <span className="text-black text-xs">{tx.amount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#737373]">Deposits</span>
                    <span className="text-[#404040] text-xs">{tx.deposits}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#737373]">Tx Hash</span>
                    <span className="text-[#525252] text-[10px] truncate ml-2">{tx.hash}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#737373]">Status</span>
                    <span className="text-[#404040] text-xs">{tx.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
