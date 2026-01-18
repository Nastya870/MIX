const imgFrame = "https://www.figma.com/api/mcp/asset/96fbf58d-9ae0-47cc-9fd0-9f03b54fdebb";
const imgFrame1 = "https://www.figma.com/api/mcp/asset/a5663656-64c7-4e92-9b75-96e1e57cf902";
const imgFrame2 = "https://www.figma.com/api/mcp/asset/b27c2c90-7e21-4c98-99e1-e61fdbe32c2a";
const imgFrame3 = "https://www.figma.com/api/mcp/asset/96d2976f-ef32-48cc-93b6-1cf2df62e9dd";
const imgFrame4 = "https://www.figma.com/api/mcp/asset/cf46e73b-0c1c-4cb6-84d2-bc6be16b4f23";

export default function AnonymitySet() {
  return (
    <div className="bg-white w-[800px] mx-auto p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl text-[#171717] font-normal mb-2">
          Token & Tier Selection
        </h1>
        <p className="text-sm text-[#525252]">
          Choose your deposit amount tier and view anonymity set details
        </p>
      </div>

      {/* Token Dropdown */}
      <div className="mb-6">
        <label className="text-xs text-[#525252] block mb-2">Token</label>
        <button className="w-full border border-[#d4d4d4] rounded-lg px-4 py-3 flex items-center justify-between">
          <span className="text-sm text-[#171717]">zkUSD</span>
          <img src={imgFrame} alt="" className="w-3 h-3" />
        </button>
      </div>

      {/* Tier Selection */}
      <div className="mb-6">
        <label className="text-xs text-[#525252] block mb-2">Tier</label>
        <div className="flex gap-2">
          <button className="flex-1 border border-[#d4d4d4] rounded-lg px-4 py-3 text-sm text-[#525252]">
            Basic
          </button>
          <button className="flex-1 bg-black text-white rounded-lg px-4 py-3 text-sm">
            Premium
          </button>
          <button className="flex-1 border border-[#d4d4d4] rounded-lg px-4 py-3 text-sm text-[#525252]">
            Enterprise
          </button>
        </div>
      </div>

      {/* Set Size Display */}
      <div className="mb-8 flex items-center gap-2">
        <span className="text-2xl text-[#171717] font-normal">43,775 entries</span>
        <button>
          <img src={imgFrame} alt="" className="w-4 h-4" />
        </button>
        <span className="text-sm text-[#737373] ml-auto">Updated 2m ago</span>
        <button>
          <img src={imgFrame1} alt="" className="w-4 h-4" />
        </button>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Data Analysis */}
        <div className="border border-[#e5e5e5] rounded-lg p-6">
          <h3 className="text-sm text-[#171717] font-medium mb-4">Data Analysis</h3>
          <div className="bg-[#fafafa] rounded h-48 flex items-center justify-center">
            <p className="text-sm text-[#a3a3a3]">Chart placeholder</p>
          </div>
        </div>

        {/* Insights */}
        <div className="border border-[#e5e5e5] rounded-lg p-6">
          <h3 className="text-sm text-[#171717] font-medium mb-4">Insights</h3>
          <div className="flex flex-col gap-4">
            {/* Set Size Card */}
            <div className="border border-[#e5e5e5] rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs text-[#525252]">Set size</span>
                <img src={imgFrame} alt="" className="w-3 h-3" />
              </div>
              <p className="text-xl text-[#171717] font-normal">43,775 entries</p>
            </div>

            {/* Active Users Card */}
            <div className="border border-[#e5e5e5] rounded-lg p-4">
              <div className="flex items-start gap-2 mb-2">
                <img src={imgFrame2} alt="" className="w-4 h-4" />
                <span className="text-xs text-[#525252]">Active Users</span>
              </div>
              <p className="text-xl text-[#171717] font-normal">2,847 online now</p>
            </div>

            {/* Success Rate Card */}
            <div className="border border-[#e5e5e5] rounded-lg p-4">
              <div className="flex items-start gap-2 mb-2">
                <img src={imgFrame3} alt="" className="w-4 h-4" />
                <span className="text-xs text-[#525252]">Success Rate</span>
              </div>
              <p className="text-xl text-[#171717] font-normal">98.2% last 24h</p>
            </div>
          </div>
        </div>
      </div>

      {/* Loading State Example */}
      <div className="border border-[#e5e5e5] rounded-lg p-6 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-4 h-4 bg-[#e5e5e5] rounded animate-pulse"></div>
          <div className="h-4 bg-[#e5e5e5] rounded flex-1 animate-pulse"></div>
        </div>
        <div className="h-8 bg-[#e5e5e5] rounded mb-2 animate-pulse"></div>
        <div className="h-4 bg-[#e5e5e5] rounded w-2/3 animate-pulse"></div>
      </div>

      {/* Error State Example */}
      <div className="border border-[#e5e5e5] rounded-lg p-6 mb-4">
        <p className="text-sm text-[#525252] mb-2">Set size unavailable</p>
        <button className="text-sm text-[#171717] underline">Retry</button>
      </div>

      {/* Delayed State Example */}
      <div className="border border-[#e5e5e5] rounded-lg p-6">
        <div className="flex items-center gap-2">
          <img src={imgFrame4} alt="" className="w-4 h-4" />
          <p className="text-sm text-[#525252]">Data may be delayed</p>
        </div>
      </div>
    </div>
  );
}
