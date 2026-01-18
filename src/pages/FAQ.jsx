import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function FAQ() {
  const [expandedItem, setExpandedItem] = useState(0)
  const [activeTab, setActiveTab] = useState(0)

  const tabs = [
    'Protocol basics',
    'Using MixerX / Deposits',
    'Fees & timing',
    'Security & cryptography',
    'Troubleshooting'
  ]

  const faqs = [
    {
      question: 'How long does the mixing process take?',
      answer: 'Detailed answer about this topic, including explanation, timing and link to documentation. The mixing process typically takes 15-30 minutes depending on network congestion and the selected anonymity set size.'
    },
    {
      question: 'What fee do I pay for a deposit?',
      answer: ''
    },
    {
      question: 'What is a zero-knowledge proof and how does it work in MixerX?',
      answer: ''
    },
    {
      question: 'Can I withdraw to a different wallet address?',
      answer: ''
    },
    {
      question: 'What should I do if my transaction is stuck?',
      answer: ''
    }
  ]

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-[1024px] mx-auto px-[208px] mt-[76px]">
        {/* Hero Section */}
        <section className="py-16 px-6 text-center">
          <h1 className="text-4xl font-normal leading-10 text-[#171717] mb-0">
            Frequently Asked Questions (FAQ)
          </h1>
          <p className="text-xl font-normal leading-7 text-[#525252] mt-14 mb-[60px]">
            Find answers about the protocol, fees and how to use MixerX.
          </p>

          {/* Search Box */}
          <div className="max-w-[672px] mx-auto">
            <label className="block text-sm text-[#404040] text-left mb-2">
              Search FAQ
            </label>
            <div className="relative">
              <input
                type="text"
                className="w-full h-[50px] bg-white border border-[#d4d4d4] px-4 pr-12 text-base placeholder:text-[#adaebc]"
                placeholder="Type your question or a keyword"
              />
              <img
                src="https://www.figma.com/api/mcp/asset/1b6a46b7-2a49-4755-b4b3-7f834d8f7220"
                alt="Search"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4"
              />
            </div>
          </div>
        </section>

        {/* Category Tabs */}
        <section className="flex gap-4 px-6 mb-8 overflow-x-auto">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-5 py-6 text-base whitespace-nowrap transition-colors ${
                activeTab === index
                  ? 'bg-[#171717] border border-[#171717] text-white'
                  : 'bg-white border border-[#d4d4d4] text-[#404040] hover:bg-[#fafafa]'
              }`}
            >
              {tab}
            </button>
          ))}
        </section>

        {/* FAQ Items */}
        <section className="px-6 mb-16">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-[#e5e5e5] mb-4">
              <div
                className="bg-white px-6 py-6 flex justify-between items-center cursor-pointer min-h-[76px]"
                onClick={() => setExpandedItem(expandedItem === index ? -1 : index)}
              >
                <h3 className="text-lg font-normal text-[#171717] flex-1">
                  {faq.question}
                </h3>
                <img
                  src={expandedItem === index 
                    ? "https://www.figma.com/api/mcp/asset/80e06596-166b-4fae-994e-facff3591de7"
                    : "https://www.figma.com/api/mcp/asset/51597699-63e2-4935-9edd-8dadcd5eb52b"
                  }
                  alt="Toggle"
                  className="w-4 h-4 flex-shrink-0"
                />
              </div>
              {expandedItem === index && faq.answer && (
                <div className="bg-[#fafafa] px-6 pb-6">
                  <p className="text-base leading-6 text-[#404040]">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Contact Section */}
        <section className="bg-[#fafafa] border border-[#e5e5e5] px-6 py-12 text-center mb-16 mx-6">
          <h3 className="text-2xl font-normal text-[#171717] mb-4">
            Didn't find an answer?
          </h3>
          <p className="text-base text-[#525252] mb-6">
            If you still have questions, you can contact our team or ask the community.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-[#171717] border border-[#171717] text-white px-6 py-3 text-base min-w-[143px] h-[50px] hover:bg-[#404040] transition-colors">
              Contact us
            </button>
            <button className="bg-white border border-[#d4d4d4] text-[#404040] px-6 py-3 text-base min-w-[225px] h-[50px] hover:bg-[#fafafa] transition-colors">
              Visit community forum
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
