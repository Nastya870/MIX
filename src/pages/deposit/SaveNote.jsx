const imgFrame = "https://www.figma.com/api/mcp/asset/1a7ff33e-dc1a-4607-b3ef-41a798cf8448";
const imgFrame1 = "https://www.figma.com/api/mcp/asset/e309bab6-63bf-4968-aa8a-10f7ccfe429d";
const imgFrame2 = "https://www.figma.com/api/mcp/asset/8ec26297-9ece-4167-89bd-4d2427a69309";
const imgFrame3 = "https://www.figma.com/api/mcp/asset/0a8eb39d-5323-4721-ac3d-8fd01471b8e6";
const imgFrame4 = "https://www.figma.com/api/mcp/asset/ee36a945-f68a-4bc7-9f1b-1b10c54f5fe5";

export default function SaveNote() {
  return (
    <div className="bg-white border border-[#e5e5e5] w-[760px] mx-auto">
      {/* Header */}
      <div className="border-b border-[#e5e5e5] px-8 py-6 flex items-center justify-between">
        <h2 className="text-2xl text-[#171717]">Save your receipt</h2>
        <button>
          <img src={imgFrame} alt="" className="w-8 h-8" />
        </button>
      </div>

      {/* Content */}
      <div className="px-8 py-6">
        {/* Warning Banner */}
        <div className="bg-[#fafafa] border border-[#e5e5e5] rounded px-4 py-3 flex items-start gap-3 mb-6">
          <img src={imgFrame1} alt="" className="w-[18px] h-[18px] mt-0.5" />
          <p className="text-sm text-[#171717]">
            If you lose this receipt, access may be permanently lost.
          </p>
        </div>

        <p className="text-sm text-[#525252] mb-6">
          Treat this receipt like a private key. Never share it.
        </p>

        {/* Receipt Code */}
        <div className="mb-6">
          <div className="bg-[#fafafa] border border-[#e5e5e5] rounded px-4 py-4 mb-4">
            <pre className="text-xs text-[#171717] whitespace-pre-wrap break-all font-mono">
              0x4f8a2b1c9e7d3a6f5b2c8e1a9d4f7b3c6e8a1d5f2b9c4e7a3d6f8b1c5e2a9d4f7b3c6e8a1d5f2b9c4e7a3d6f8b1c5e2a9d4f7b3c6e8a1d5f2b9c4e7a3d6f8b1c5e2a9d4f7b3c6e8a1d5f2b9c4e7a3d6f8b1c5e2a9d4f7b3c6e8a1d5f2b9c4e7a3d6f8b1c5e2a9d4f7b3c6e8a1d5f2b9c4e7a3d6f8b1c5e2a9d4f7b3c6e8a1d5f
            </pre>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex-1 bg-[#171717] text-white rounded py-3 flex items-center justify-center gap-2">
              <img src={imgFrame2} alt="" className="w-3 h-3" />
              <span className="text-sm">Copy</span>
            </button>
            <button className="flex-1 border border-[#d4d4d4] rounded py-3 flex items-center justify-center gap-2">
              <img src={imgFrame3} alt="" className="w-3 h-3" />
              <span className="text-sm text-[#171717]">Download .txt</span>
            </button>
            <p className="text-sm text-[#525252]">Save this note before continuing.</p>
          </div>
        </div>

        {/* Backup Options */}
        <div className="mb-6">
          <div className="flex items-start gap-3 mb-4">
            <input 
              type="checkbox" 
              className="w-4 h-4 mt-0.5 border-[0.5px] border-black rounded-sm"
            />
            <div>
              <label className="text-sm text-[#171717] block mb-1">
                Create encrypted on-chain backup
              </label>
              <p className="text-xs text-[#737373]">
                Requires an additional signature.
              </p>
            </div>
          </div>

          <div className="bg-[#fafafa] border border-[#e5e5e5] rounded px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={imgFrame4} alt="" className="w-[14px] h-[14px]" />
              <p className="text-sm text-[#171717]">
                Connect Internal Account to store receipts locally
              </p>
            </div>
            <button className="bg-[#525252] text-white rounded px-4 py-2 text-sm">
              Connect Internal Account
            </button>
          </div>
        </div>

        {/* Confirmation Checkbox */}
        <div className="border-t border-[#e5e5e5] pt-4">
          <div className="flex items-center gap-3">
            <input 
              type="checkbox" 
              className="w-4 h-4 border-[0.5px] border-black rounded-sm"
            />
            <label className="text-sm text-[#171717]">
              I saved this receipt
            </label>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-[#e5e5e5] px-8 py-6 flex justify-end gap-3">
        <button className="border border-[#d4d4d4] rounded px-6 py-3 text-sm text-[#171717]">
          Cancel
        </button>
        <button className="bg-[#d4d4d4] text-[#737373] rounded px-6 py-2.5 text-sm" disabled>
          Continue
        </button>
      </div>
    </div>
  );
}
