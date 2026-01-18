import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white border-b border-[#d4d4d4] h-[75px]">
      <div className="max-w-[1280px] mx-auto px-20">
        <div className="flex items-center justify-between h-[74px] px-6 py-4">
          {/* Logo */}
          <div className="mt-[5px]">
            <div className="bg-[#525252] text-white px-[14.17px] py-[5px] text-sm font-normal h-8 w-32 flex items-center">
              MixerX Protocol
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex gap-8 items-center">
            <Link to="/" className="text-[#404040] text-base font-normal hover:text-[#171717] transition-colors">
              About protocol
            </Link>
            <a href="#stats" className="text-[#404040] text-base font-normal hover:text-[#171717] transition-colors">
              Stats
            </a>
            <Link to="/docs" className="text-[#404040] text-base font-normal hover:text-[#171717] transition-colors">
              Docs
            </Link>
            <a href="#community" className="text-[#404040] text-base font-normal hover:text-[#171717] transition-colors">
              Community
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="bg-[#171717] text-white border border-[#171717] px-0 py-[10px] w-[136.36px] h-[42px] text-base font-normal hover:bg-[#404040] transition-colors">
              Launch App
            </button>
            <div className="w-8 h-8 bg-[#a3a3a3] flex items-center justify-center cursor-pointer">
              <img src="https://www.figma.com/api/mcp/asset/033173e3-f492-4c20-8991-97d9368e0b42" alt="Icon 1" className="w-[14px] h-[14px]" />
            </div>
            <div className="w-8 h-8 bg-[#a3a3a3] flex items-center justify-center cursor-pointer">
              <img src="https://www.figma.com/api/mcp/asset/b66d0b44-bc74-44af-9182-ceceb0a3075d" alt="Icon 2" className="w-[14px] h-[14px]" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
