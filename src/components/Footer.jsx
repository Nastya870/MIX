import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#d4d4d4] py-12">
      <div className="max-w-[1280px] mx-auto px-[104px]">
        <div className="grid grid-cols-3 gap-8 mb-8">
          {/* Protocol */}
          <div>
            <h3 className="text-base font-normal leading-6 text-[#171717] mb-4">
              Protocol
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/docs" className="text-[#525252] text-base hover:text-[#171717] transition-colors">
                  Docs
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-[#525252] text-base hover:text-[#171717] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <a href="#" className="text-[#525252] text-base hover:text-[#171717] transition-colors">
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-base font-normal leading-6 text-[#171717] mb-4">
              Community
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <img src="https://www.figma.com/api/mcp/asset/d4afaec6-ea7a-408e-976e-a41e6bccc43d" alt="Telegram" className="w-4 h-4" />
                <a href="#" className="text-[#525252] text-base hover:text-[#171717] transition-colors">
                  Telegram
                </a>
              </li>
              <li className="flex items-center gap-2">
                <img src="https://www.figma.com/api/mcp/asset/9d50d1be-4096-4762-a01b-ba98949f0a10" alt="Discord" className="w-4 h-4" />
                <a href="#" className="text-[#525252] text-base hover:text-[#171717] transition-colors">
                  Discord
                </a>
              </li>
              <li className="flex items-center gap-2">
                <img src="https://www.figma.com/api/mcp/asset/f67ce2b2-e556-4c1b-9ac6-fab5a77b9d1b" alt="Twitter" className="w-4 h-4" />
                <a href="#" className="text-[#525252] text-base hover:text-[#171717] transition-colors">
                  Twitter
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-base font-normal leading-6 text-[#171717] mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-[#525252] text-base hover:text-[#171717] transition-colors">
                  Terms of use
                </a>
              </li>
              <li>
                <a href="#" className="text-[#525252] text-base hover:text-[#171717] transition-colors">
                  Privacy policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-[#d4d4d4]">
          <p className="text-sm text-[#737373]">
            © 2025 MixerX Protocol. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
