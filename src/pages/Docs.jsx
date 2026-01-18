import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Docs() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Header />

      {/* Search Bar */}
      <div className="bg-[#fafafa] border-b border-[#e5e5e5] py-3">
        <div className="max-w-[1280px] mx-auto px-[104px] flex justify-between items-center">
          <div className="relative w-[672px]">
            <input
              type="text"
              className="w-full h-[42px] bg-white border border-[#d4d4d4] px-4 pr-12 text-base placeholder:text-[#adaebc]"
              placeholder="Search in documentation..."
            />
            <img
              src="https://www.figma.com/api/mcp/asset/a82fa515-185b-4fd7-b61d-c037810eed49"
              alt="Search"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4"
            />
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-sm text-[#525252]">Version:</span>
            <select className="h-[42px] w-[73px] bg-white border border-[#d4d4d4] px-3 text-sm text-black cursor-pointer">
              <option>v2.0</option>
              <option>v1.9</option>
              <option>v1.8</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-1 max-w-[1440px] mx-auto w-full">
        {/* Sidebar */}
        <aside className="w-[307px] bg-white border-r border-[#e5e5e5] px-[104px] pt-[67px] sticky top-0 h-fit">
          <nav className="py-6">
            <ul className="space-y-2">
              <li>
                <a href="#" className="block py-[7px] text-base text-[#404040] hover:text-[#171717]">
                  Introduction
                </a>
              </li>
              <li>
                <a href="#" className="block py-[7px] text-base text-[#404040] hover:text-[#171717]">
                  Protocol
                </a>
              </li>
              <li className="mb-4">
                <div className="flex items-center gap-2 py-2 cursor-pointer">
                  <img src="https://www.figma.com/api/mcp/asset/6688f6f8-c643-4854-b452-ac8ad1a42180" alt="Expand" className="w-4 h-4" />
                  <span className="text-base text-[#404040]">Smart contracts</span>
                </div>
                <ul className="pl-6 mt-2 space-y-1">
                  <li>
                    <a href="#" className="block py-[3px] text-base text-[#525252] hover:text-[#171717]">
                      Relayer Registry
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block py-[3px] text-base text-black font-medium">
                      Verifier.sol
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block py-[3px] text-base text-[#525252] hover:text-[#171717]">
                      Events
                    </a>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#" className="block py-[7px] text-base text-[#404040] hover:text-[#171717]">
                  Guides
                </a>
              </li>
              <li>
                <a href="#" className="block py-[7px] text-base text-[#404040] hover:text-[#171717]">
                  API reference
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 max-w-[1120px]">
          <article className="max-w-[896px] mx-auto">
            <h1 className="text-[30px] font-normal leading-9 text-black mb-[68px]">
              Verifier.sol
            </h1>

            <div className="space-y-6">
              <p className="text-base leading-[26px] text-[#404040]">
                The Verifier contract is responsible for validating zero-knowledge proofs submitted to the protocol. It implements the verification logic that ensures the mathematical correctness of proofs without revealing the underlying private data.
              </p>

              <p className="text-base leading-[26px] text-[#404040]">
                This contract serves as a critical security component in the MixerX protocol, providing cryptographic guarantees that deposits and withdrawals maintain privacy while preventing double-spending and other malicious activities.
              </p>

              <p className="text-base leading-[26px] text-[#404040]">
                The verifier uses Groth16 proof system and is deployed as an immutable contract to ensure the integrity of the verification process throughout the protocol's lifetime.
              </p>

              {/* Warning Block */}
              <div className="bg-[#fafafa] border border-[#d4d4d4] p-4 flex gap-3">
                <img src="https://www.figma.com/api/mcp/asset/0030e1f2-b59e-4b32-b70b-3ba98713a424" alt="Warning" className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-base text-[#262626] mb-2">WARNING BLOCK - Important</p>
                  <p className="text-base leading-6 text-[#404040]">
                    This section describes security-sensitive behavior. Make sure you understand the implications before deploying.
                  </p>
                </div>
              </div>

              {/* Note Block */}
              <div className="bg-[#fafafa] border border-[#d4d4d4] p-4 flex gap-3">
                <img src="https://www.figma.com/api/mcp/asset/7e58b6a2-65bb-486b-a3e1-40cc21593106" alt="Note" className="w-3 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-base text-[#262626] mb-2">NOTE BLOCK - Tip</p>
                  <p className="text-base leading-6 text-[#404040]">
                    You can reuse the same verifier across multiple pools if parameters match.
                  </p>
                </div>
              </div>

              {/* Code Block */}
              <div className="bg-[#171717]">
                <div className="px-4 py-4">
                  <p className="text-sm text-[#a3a3a3]">CODE BLOCK</p>
                </div>
                <pre className="px-4 pb-4 overflow-x-auto">
                  <code className="text-sm text-[#a3a3a3] font-mono leading-relaxed whitespace-pre">
{`function verifyProof(bytes calldata proof, bytes32 root) external returns (bool) {
    // example smart contract snippet
    require(proof.length == 256, "Invalid proof length");
    
    // Verify the zk-SNARK proof
    bool isValid = verifyingKey.verify(proof, root);
    
    return isValid;
}`}
                  </code>
                </pre>
              </div>

              {/* Diagram Placeholder */}
              <div className="bg-[#f5f5f5] border border-[#d4d4d4] p-8 text-center">
                <img src="https://www.figma.com/api/mcp/asset/f547c820-eafe-43c1-96e5-faa3e2c56160" alt="Diagram" className="w-9 h-9 mx-auto mb-3" />
                <p className="text-base text-[#525252]">
                  Diagram: deposit / proof / withdraw flow
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="border-t border-[#e5e5e5] pt-8 mt-14 flex justify-between">
              <a href="#" className="flex items-center gap-2 text-base text-[#525252] hover:text-[#171717]">
                <img src="https://www.figma.com/api/mcp/asset/31ab3d6e-aec4-4b3e-95b3-f1f1584bc0ad" alt="Previous" className="w-2.5 h-4" />
                Previous: Introduction to protocol
              </a>
              <a href="#" className="flex items-center gap-2 text-base text-[#525252] hover:text-[#171717]">
                Next: Relayer Registry
                <img src="https://www.figma.com/api/mcp/asset/84c0061b-039c-42fe-b107-5e4d247e1495" alt="Next" className="w-2.5 h-4" />
              </a>
            </div>
          </article>
        </main>
      </div>

      <Footer />
    </div>
  )
}
