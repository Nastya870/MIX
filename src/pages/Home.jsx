import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white py-20 pb-[52px] min-h-[600px]">
          <div className="max-w-[1280px] mx-auto px-20">
            <div className="max-w-[896px] mx-auto text-center">
              <h1 className="text-5xl font-normal leading-[48px] text-[#171717] mb-0">
                Enabling financial privacy on Ethereum
              </h1>
              <p className="text-xl font-normal leading-7 text-[#525252] mt-[72px] mb-[76px]">
                A decentralized protocol for unlinkable private transactions.
              </p>

              {/* Deposit Form */}
              <div className="bg-[#fafafa] border border-[#d4d4d4] p-[33px] max-w-[448px] mx-auto">
                <div className="mb-4">
                  <label className="block text-sm text-[#404040] text-center mb-2">
                    Enter amount
                  </label>
                  <input
                    type="text"
                    className="w-full h-[50px] bg-white border border-[#d4d4d4] px-3 text-base text-[#171717] placeholder:text-[#adaebc]"
                    placeholder="0.0"
                  />
                </div>
                <button className="w-full h-12 bg-[#171717] text-white text-base mb-3 hover:bg-[#404040] transition-colors">
                  Mix / Deposit
                </button>
                <p className="text-sm text-[#737373] text-center">
                  Current fee: 0.05% | Est. confirmation: 2-5 minutes
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-[#fafafa] py-16">
          <div className="max-w-[1280px] mx-auto px-[104px]">
            <h2 className="text-lg font-normal leading-7 text-[#404040] text-center mb-[60px]">
              Protocol at a glance
            </h2>
            <div className="grid grid-cols-3 gap-8">
              <div className="bg-white border border-[#d4d4d4] p-6 text-center">
                <h4 className="text-sm font-normal text-[#404040] mb-2">
                  Total value mixed
                </h4>
                <div className="text-2xl font-normal text-[#171717]">
                  123,456,789 ETH
                </div>
              </div>
              <div className="bg-white border border-[#d4d4d4] p-6 text-center">
                <h4 className="text-sm font-normal text-[#404040] mb-2">
                  Users
                </h4>
                <div className="text-2xl font-normal text-[#171717]">
                  25,000+
                </div>
              </div>
              <div className="bg-white border border-[#d4d4d4] p-6 text-center">
                <h4 className="text-sm font-normal text-[#404040] mb-2">
                  Active pools
                </h4>
                <div className="text-2xl font-normal text-[#171717]">
                  0.1 / 1 / 10 / 100 ETH
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-white py-16">
          <div className="max-w-[1280px] mx-auto px-[104px]">
            <h2 className="text-2xl font-normal leading-8 text-[#171717] text-center mb-20">
              How the protocol preserves privacy
            </h2>
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#a3a3a3] mx-auto mb-4 flex items-center justify-center">
                  <img src="https://www.figma.com/api/mcp/asset/ecbbfbf9-2be5-4a1a-a570-a34003d75a8c" alt="Deposit" className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-normal leading-7 text-[#171717] mb-3">
                  Deposit
                </h3>
                <p className="text-base font-normal leading-6 text-[#525252] max-w-[407px] mx-auto">
                  Users deposit funds into smart contracts with predefined denominations, breaking the link between sender and recipient addresses.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#a3a3a3] mx-auto mb-4 flex items-center justify-center">
                  <img src="https://www.figma.com/api/mcp/asset/36a73a80-cc4d-4a9b-9d8c-91847d185809" alt="ZK proof" className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-normal leading-7 text-[#171717] mb-3">
                  ZK proof
                </h3>
                <p className="text-base font-normal leading-6 text-[#525252] max-w-[401px] mx-auto">
                  Zero-knowledge proofs verify ownership without revealing which specific deposit belongs to the user, ensuring complete anonymity.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#a3a3a3] mx-auto mb-4 flex items-center justify-center">
                  <img src="https://www.figma.com/api/mcp/asset/a5a0c4fe-2231-4e83-bfa4-a6beaf59b2f1" alt="Withdraw" className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-normal leading-7 text-[#171717] mb-3">
                  Withdraw
                </h3>
                <p className="text-base font-normal leading-6 text-[#525252] max-w-[399px] mx-auto">
                  Funds are withdrawn to a completely new address with no traceable connection to the original deposit, ensuring financial privacy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section className="bg-[#fafafa] py-16">
          <div className="max-w-[1280px] mx-auto px-[104px] text-center">
            <h2 className="text-2xl font-normal leading-8 text-[#171717] mb-16">
              Security and audits
            </h2>
            <div className="flex justify-center gap-12 mb-6">
              <div className="w-32 h-16 bg-[#a3a3a3] flex items-center justify-center text-white text-sm">
                Auditor Logo 1
              </div>
              <div className="w-32 h-16 bg-[#a3a3a3] flex items-center justify-center text-white text-sm">
                Auditor Logo 2
              </div>
              <div className="w-32 h-16 bg-[#a3a3a3] flex items-center justify-center text-white text-sm">
                Auditor Logo 3
              </div>
            </div>
            <a href="#" className="text-base text-[#404040] underline hover:text-[#171717] transition-colors">
              View full audit report
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
