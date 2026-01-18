const imgFrame = "https://www.figma.com/api/mcp/asset/da3b6e3f-729d-4495-ae1e-2c231fe7d8a9";
const imgFrame1 = "https://www.figma.com/api/mcp/asset/776936ea-2d34-4a89-a3e5-f1d0b0b777c1";
const imgFrame2 = "https://www.figma.com/api/mcp/asset/2b9d6cf6-9b9c-44e5-a325-5a996dc2b468";
const imgFrame3 = "https://www.figma.com/api/mcp/asset/1ecae5e9-efdb-4f88-9738-6cfdc265ed3e";

export default function SecureNote() {
  return (
    <div className="bg-white w-[800px] mx-auto">
      {/* Header */}
      <div className="border-b border-[#e5e5e5] px-6 py-6 flex items-center justify-between">
        <h2 className="text-xl text-[#171717]">Your secure note</h2>
        <button>
          <img src={imgFrame} alt="" className="w-[15px] h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Warning Box */}
        <div className="bg-[#fafafa] border border-[#e5e5e5] rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <img src={imgFrame1} alt="" className="w-4 h-4 mt-1" />
            <div className="text-sm">
              <p className="text-[#262626] font-medium mb-2">Important</p>
              <p className="text-[#404040] mb-2">
                If you lose this note, assets may be permanently lost. No one can recover it for you.
              </p>
              <p className="text-[#525252]">
                Treat this note like a private key. Never share it.
              </p>
            </div>
          </div>
        </div>

        {/* Note Display */}
        <div className="mb-6">
          <div className="bg-[#fafafa] border border-[#e5e5e5] rounded-lg p-4 mb-4">
            <p className="text-sm text-[#171717] font-mono break-all">
              secure-note-v1:eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex-1 bg-[#171717] text-white rounded-md py-3 flex items-center justify-center gap-2">
              <img src={imgFrame2} alt="" className="w-3 h-3" />
              <span className="text-sm">Copy</span>
            </button>
            <button className="flex-1 border border-[#d4d4d4] rounded-md py-3 flex items-center justify-center gap-2">
              <img src={imgFrame3} alt="" className="w-3 h-3" />
              <span className="text-sm text-[#171717]">Download .txt</span>
            </button>
            <p className="text-sm text-[#525252]">Save this note before continuing.</p>
          </div>
        </div>

        {/* Note Account Info */}
        <div className="bg-[#fafafa] border border-[#e5e5e5] rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#262626] mb-1">
                Note Account is not connected.
              </p>
              <p className="text-xs text-[#525252]">
                Connect to keep notes in your local vault.
              </p>
            </div>
            <button className="bg-[#525252] text-white rounded-md px-4 py-2 text-sm whitespace-nowrap">
              Connect Note Account
            </button>
          </div>
        </div>

        {/* Backup Option (Disabled) */}
        <div className="border border-[#e5e5e5] rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <input 
              type="checkbox" 
              className="w-[13px] h-[13px] mt-0.5 border-[0.5px] border-[#d6d6d6] rounded-sm bg-[#f8f8f8] opacity-50"
              disabled
            />
            <div className="opacity-60">
              <label className="text-sm text-[#737373] block mb-1">
                Create an encrypted on-chain backup with Note Account
              </label>
              <p className="text-xs text-[#a3a3a3] mb-2">
                Requires an additional signature.
              </p>
              <p className="text-xs text-[#525252]">
                Connect Note Account to enable backup.
              </p>
            </div>
          </div>
        </div>

        {/* Confirmation */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <input 
              type="checkbox" 
              className="w-[13px] h-[13px] border-[0.5px] border-black rounded-sm"
            />
            <label className="text-sm text-[#404040]">
              I have saved this note
            </label>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button className="border border-[#d4d4d4] rounded-md px-6 py-3 text-base text-[#404040]">
              Cancel
            </button>
            <button className="bg-[#d4d4d4] text-[#737373] rounded-md px-6 py-2.5 text-base" disabled>
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
