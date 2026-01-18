const imgFrame = "https://www.figma.com/api/mcp/asset/4e0c6e91-c741-490b-a3bc-5cfb8c8c15b7";
const imgFrame1 = "https://www.figma.com/api/mcp/asset/b5ba2c79-df11-4dc5-9992-a3a9fb59d6e8";
const imgFrame2 = "https://www.figma.com/api/mcp/asset/c84ddb63-fd4e-4a86-b29b-5dd98f4cf7d3";
const imgFrame3 = "https://www.figma.com/api/mcp/asset/32a1cc10-6ef8-41c7-ba27-51e8e4f0c16e";
const imgFrame4 = "https://www.figma.com/api/mcp/asset/d9ce32be-51ce-47f1-8db7-4cbba8e39aff";
const imgFrame5 = "https://www.figma.com/api/mcp/asset/d9ce32be-51ce-47f1-8db7-4cbba8e39aff";

export default function ApproveSpending() {
  return (
    <div className="bg-white w-[800px] mx-auto">
      {/* Header */}
      <div className="px-8 py-6">
        <h1 className="text-2xl text-[#171717] font-normal mb-2">
          Complete required steps
        </h1>
        <p className="text-sm text-[#525252]">
          Follow these steps to approve token spending and execute your transaction
        </p>
      </div>

      {/* Progress Steps */}
      <div className="px-8 mb-8">
        <div className="flex items-start gap-4 relative">
          {/* Connecting Line */}
          <div className="absolute left-6 top-12 bottom-12 w-0.5 bg-[#e5e5e5]"></div>

          <div className="flex flex-col gap-8 w-full relative z-10">
            {/* Step 1: Connect - Done */}
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-[#16a34a] flex items-center justify-center">
                  <img src={imgFrame} alt="" className="w-6 h-6" />
                </div>
                <span className="bg-[#16a34a] text-white text-xs px-2 py-1 rounded">Done</span>
              </div>
              <div className="flex-1 pt-3">
                <h3 className="text-base font-medium text-[#171717] mb-1">Connect wallet</h3>
                <p className="text-sm text-[#525252]">Wallet connection established</p>
              </div>
            </div>

            {/* Step 2: Approve - Pending */}
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
                  <span className="text-white text-lg">2</span>
                </div>
                <span className="bg-[#fafafa] border border-[#e5e5e5] text-[#171717] text-xs px-2 py-1 rounded flex items-center gap-1">
                  <img src={imgFrame2} alt="" className="w-3 h-3 animate-spin" />
                  Pending
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-medium text-[#171717] mb-4">Approve token spending</h3>
                
                {/* Approval Details Card */}
                <div className="border border-black rounded-lg p-6">
                  <table className="w-full text-sm mb-4">
                    <tbody>
                      <tr className="border-b border-[#e5e5e5]">
                        <td className="py-3 text-[#525252]">Token</td>
                        <td className="py-3 text-right text-[#171717]">USDC</td>
                      </tr>
                      <tr className="border-b border-[#e5e5e5]">
                        <td className="py-3 text-[#525252]">Required amount</td>
                        <td className="py-3 text-right text-[#171717]">1,500.00</td>
                      </tr>
                      <tr className="border-b border-[#e5e5e5]">
                        <td className="py-3 text-[#525252]">Current allowance</td>
                        <td className="py-3 text-right text-[#171717]">0.00</td>
                      </tr>
                      <tr>
                        <td className="py-3 text-[#525252]">Spender</td>
                        <td className="py-3 text-right text-[#171717] flex items-center justify-end gap-2">
                          0x742d...5e2A
                          <button>
                            <img src={imgFrame4} alt="" className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Toggle */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-[#171717]">Approve exact amount</span>
                    <div className="w-11 h-6 bg-black rounded-full relative">
                      <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                    </div>
                  </div>

                  {/* Waiting State */}
                  <div className="bg-[#fafafa] rounded-lg p-4 mb-4 flex items-center gap-3">
                    <img src={imgFrame5} alt="" className="w-5 h-5 animate-spin" />
                    <p className="text-sm text-[#525252]">
                      Waiting for wallet confirmation...
                    </p>
                  </div>

                  {/* Approving Button */}
                  <button className="w-full bg-[#d4d4d4] text-[#737373] rounded-lg py-3 text-sm" disabled>
                    Approving...
                  </button>
                </div>
              </div>
            </div>

            {/* Step 3: Execute - Required */}
            <div className="flex items-start gap-4 opacity-60">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-[#e5e5e5] flex items-center justify-center">
                  <span className="text-[#737373] text-lg">3</span>
                </div>
                <span className="bg-[#fafafa] border border-[#e5e5e5] text-[#737373] text-xs px-2 py-1 rounded">
                  Required
                </span>
              </div>
              <div className="flex-1 pt-3">
                <h3 className="text-base font-medium text-[#171717] mb-1">Execute transaction</h3>
                <p className="text-sm text-[#525252]">Complete the deposit transaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-[#e5e5e5] px-8 py-6 flex justify-end gap-3">
        <button className="border border-[#d4d4d4] rounded-lg px-6 py-3 text-sm text-[#171717]">
          Cancel
        </button>
        <button className="bg-[#171717] text-white rounded-lg px-6 py-3 text-sm">
          Close
        </button>
      </div>
    </div>
  );
}
