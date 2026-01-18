const imgEllipse1 = "https://www.figma.com/api/mcp/asset/de39c64c-693a-4229-a0a4-c47b1dd29378";
const imgFrame = "https://www.figma.com/api/mcp/asset/83b26177-31d2-427a-b550-e51fdfa69a26";
const imgFrame1 = "https://www.figma.com/api/mcp/asset/6157c45d-44c9-44dd-b626-a85c7cb5c740";
const imgFrame2 = "https://www.figma.com/api/mcp/asset/808204c1-5f65-435b-ac9a-0af95b36f21f";
const imgFrame3 = "https://www.figma.com/api/mcp/asset/310000d4-6778-477b-b144-67e777ce929c";
const imgFrame4 = "https://www.figma.com/api/mcp/asset/eeb0082d-175f-428a-bb7f-bff1acff58ea";
const imgFrame5 = "https://www.figma.com/api/mcp/asset/48e17c69-016c-4483-b1d2-8fe03f59806e";
const imgFill = "https://www.figma.com/api/mcp/asset/c82e7769-fbda-4646-9868-eddca309c2e9";

export default function PoolStatistic() {
  return (
    <div className="bg-white w-[800px] mx-auto flex flex-col min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-[#e5e5e5] px-5 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <p className="text-xl text-black">MixerX</p>
          <p className="text-sm text-[#525252]">Docs</p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-[#d4d4d4] border border-[#d4d4d4] rounded-xl px-2 py-3 flex items-center gap-2">
              <img src={imgEllipse1} alt="" className="w-5 h-5" />
              <span className="text-sm text-[#404040]">Ethereum</span>
            </div>
            <div className="border border-[#d4d4d4] rounded-xl px-2 py-3 flex items-center gap-2">
              <img src={imgEllipse1} alt="" className="w-5 h-5" />
              <span className="text-sm text-[#404040]">Connected</span>
            </div>
            <div className="border border-[#d4d4d4] rounded-xl px-2 py-3 flex items-center gap-2">
              <img src={imgEllipse1} alt="" className="w-5 h-5" />
              <span className="text-sm text-[#404040]">Metamask</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="border border-[#d4d4d4] rounded-xl px-2 py-3">
              <span className="text-sm text-[#404040]">Learn more</span>
            </div>
            <div className="border border-[#d4d4d4] rounded-xl px-2 py-3">
              <span className="text-sm text-[#404040]">Settings</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 px-5 py-8">
        <div className="mb-8">
          <h1 className="text-4xl text-[#171717] mb-2">Pool insights</h1>
          <p className="text-lg text-[#525252]">
            Live metrics and activity for a selected pool tier.
          </p>
        </div>

        {/* Controls */}
        <div className="border border-[#e5e5e5] rounded-lg p-6 mb-8">
          <div className="flex items-end gap-32 mb-3">
            <div className="flex items-end gap-11">
              <div className="flex flex-col gap-2">
                <label className="text-xs text-[#525252]">Tier</label>
                <button className="border border-[#d4d4d4] rounded-lg px-4 py-3 flex items-center justify-between w-[228px]">
                  <span className="text-sm text-[#171717]">10 zkUSD</span>
                  <img src={imgFrame} alt="" className="w-3 h-3" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-[#525252]">Time range</label>
                <div className="bg-[#f5f5f5] rounded-md p-0.5 flex w-[170px]">
                  <button className="px-4 py-2 text-xs text-[#525252] rounded">24h</button>
                  <button className="px-4 py-2 text-xs text-[#171717] bg-white rounded shadow-sm">7d</button>
                  <button className="px-4 py-2 text-xs text-[#525252] rounded">30d</button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="border border-[#d4d4d4] rounded-lg p-3">
                <img src={imgFrame1} alt="" className="w-4 h-4" />
              </button>
              <button className="border border-[#d4d4d4] rounded-lg px-4 py-3 text-sm text-[#171717]">
                Export CSV
              </button>
            </div>
          </div>
          <p className="text-xs text-[#737373]">
            Metrics update periodically and may be delayed.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="border border-[#e5e5e5] rounded-lg p-5">
            <p className="text-xs text-[#525252] mb-3">Total activity</p>
            <p className="text-3xl text-[#171717] mb-2">1,247</p>
            <p className="text-xs text-[#737373]">+12% vs previous period</p>
          </div>
          <div className="border border-[#e5e5e5] rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <p className="text-xs text-[#525252]">Active set</p>
              <img src={imgFrame2} alt="" className="w-3 h-3" />
            </div>
            <p className="text-3xl text-[#171717] mb-2">342</p>
            <p className="text-xs text-[#737373]">+8% vs previous period</p>
          </div>
          <div className="border border-[#e5e5e5] rounded-lg p-5">
            <p className="text-xs text-[#525252] mb-3">Pool liquidity</p>
            <p className="text-3xl text-[#171717] mb-2">$8.4M</p>
            <p className="text-xs text-[#737373]">+5% vs previous period</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="border border-[#e5e5e5] rounded-lg p-5">
            <p className="text-xs text-[#525252] mb-3">Avg confirmation</p>
            <p className="text-3xl text-[#171717] mb-2">2.3m</p>
            <p className="text-xs text-[#737373]">-0.4m vs previous</p>
          </div>
          <div className="border border-[#e5e5e5] rounded-lg p-5">
            <p className="text-xs text-[#525252] mb-3">Last activity</p>
            <p className="text-3xl text-[#171717] mb-2">3m ago</p>
            <p className="text-xs text-[#737373]">Updated continuously</p>
          </div>
          <div className="border border-[#e5e5e5] rounded-lg p-5">
            <p className="text-xs text-[#525252] mb-3">Success rate</p>
            <p className="text-3xl text-[#171717] mb-2">99.8%</p>
            <p className="text-xs text-[#737373]">Last 7 days</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="border border-[#e5e5e5] rounded-lg p-6">
            <h3 className="text-sm text-[#171717] mb-4">Activity over time</h3>
            <div className="bg-[#fafafa] rounded h-[200px] flex items-center justify-center">
              <p className="text-sm text-[#a3a3a3]">Chart placeholder</p>
            </div>
          </div>
          <div className="border border-[#e5e5e5] rounded-lg p-6">
            <h3 className="text-sm text-[#171717] mb-4">Active set over time</h3>
            <div className="bg-[#fafafa] rounded h-[200px] flex items-center justify-center">
              <p className="text-sm text-[#a3a3a3]">Chart placeholder</p>
            </div>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="border border-[#e5e5e5] rounded-lg p-5">
          <h3 className="text-lg text-[#171717] mb-6">Recent activity</h3>
          <div className="border border-[#e5e5e5] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#fafafa] border-b border-[#e5e5e5]">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-bold text-[#525252]">
                    <div className="flex items-center gap-1">
                      Time
                      <img src={imgFrame3} alt="" className="w-2 h-2.5" />
                    </div>
                  </th>
                  <th className="text-center px-4 py-3 text-xs font-bold text-[#525252]">Type</th>
                  <th className="text-center px-4 py-3 text-xs font-bold text-[#525252]">Tier</th>
                  <th className="text-center px-4 py-3 text-xs font-bold text-[#525252]">Tx hash</th>
                  <th className="text-center px-4 py-3 text-xs font-bold text-[#525252]">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { time: '3m ago', type: 'In', tier: '10 zkUSD', hash: '0x7a3f...9b2c' },
                  { time: '8m ago', type: 'Out', tier: '1 zkUSD', hash: '0x4c8d...1a7e' },
                  { time: '15m ago', type: 'In', tier: '10 zkUSD', hash: '0x9e2f...4d6b' },
                  { time: '23m ago', type: 'In', tier: '100 zkUSD', hash: '0x1b5c...8f3a' },
                  { time: '31m ago', type: 'Out', tier: '10 zkUSD', hash: '0x6d9a...2e4c' },
                  { time: '38m ago', type: 'In', tier: '1 zkUSD', hash: '0x3f7e...9c1b' },
                ].map((row, i) => (
                  <tr key={i} className="border-t border-[#e5e5e5]">
                    <td className="px-4 py-3 text-sm text-[#525252] text-center">{row.time}</td>
                    <td className="px-4 py-3 text-sm text-[#171717] text-center">{row.type}</td>
                    <td className="px-4 py-3 text-sm text-[#171717] text-center">{row.tier}</td>
                    <td className="px-4 py-3 text-sm text-[#525252] text-center">
                      <div className="flex items-center justify-center gap-2">
                        {row.hash}
                        <button>
                          <img src={imgFrame4} alt="" className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex items-center gap-1 bg-[#f5f5f5] rounded px-2 py-1">
                        <img src={imgFrame5} alt="" className="w-1.5 h-1.5" />
                        <span className="text-xs text-[#171717]">Confirmed</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e5e5e5] px-5 py-5 flex items-center justify-between">
        <p className="text-xs text-[#737373]">MixerX version: 38c4b44</p>
        
        <div className="flex items-center gap-3">
          {[1, 2, 3, 4, 5].map((_, i) => (
            <img key={i} src={imgEllipse1} alt="" className="w-5 h-5" />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <p className="text-xs text-[#737373]">EN</p>
          <img src={imgFill} alt="" className="w-4 h-4" />
        </div>
      </footer>
    </div>
  );
}
