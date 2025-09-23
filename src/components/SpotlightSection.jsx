export default function SpotlightSection() {
  const spotlightCards = [
    {
      title: "Loyalty Programs",
      description: "Strengthen partner relationships and drive growth with a clear, rewarding loyalty program.",
      iconColor: "#fe9339",
      iconBg: "#fe9339"
    },
    {
      title: "Partner Marketing Budget",
      description: "Effortlessly plan, allocate, track, and approve your MDF budgets in real-time.",
      iconColor: "#1b96ff",
      iconBg: "#1b96ff"
    },
    {
      title: "Joint Business Plans",
      description: "Campaign ROI trending below benchmark with high CPL.",
      iconColor: "#fe9339",
      iconBg: "#fe9339"
    },
    {
      title: "Referral Management",
      description: "Grow your business with a referral program that's simple to manage.",
      iconColor: "#1b96ff",
      iconBg: "#1b96ff"
    }
  ];

  return (
    <div className="bg-[#eaf5fe] flex flex-col gap-5 items-center overflow-clip relative rounded-2xl size-full">
      {/* Header */}
      <div className="absolute flex gap-3 items-center left-4.5 top-3.5 w-[1234px]">
        <div className="flex gap-1.5 items-center relative shrink-0">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-180">
              <div className="relative size-4">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="basis-0 flex gap-8 grow items-center min-h-px min-w-px px-9 py-0 relative shrink-0 w-full">
        {/* Left Side - Title */}
        <div className="flex flex-col gap-3 items-start text-black w-56 relative shrink-0">
          <div className="flex flex-col font-bold justify-center relative shrink-0 text-[28px] tracking-[0.1064px] w-56">
            <p className="leading-[34px]">Channel Leader Workspace</p>
          </div>
          <div className="flex flex-col font-normal justify-center relative shrink-0 text-base tracking-[-0.0416px] w-48">
            <p className="leading-[23px]">Susan, you have 6 actions requiring your attention</p>
          </div>
        </div>

        {/* Right Side - Cards */}
        <div className="basis-0 flex gap-4 grow h-45 items-center min-h-px min-w-px overflow-clip relative shrink-0">
          {spotlightCards.map((card, index) => (
            <div key={index} className="basis-0 bg-white flex flex-col gap-4.5 grow h-39.5 items-start justify-end min-h-px min-w-px p-4 relative rounded-xl shrink-0">
              <div className="basis-0 flex flex-col grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full">
                {/* Card Icon */}
                <div className="flex gap-2 items-start relative shrink-0 w-full">
                  <div 
                    className="relative rounded-3xl shrink-0 size-7.5"
                    style={{ backgroundColor: card.iconBg }}
                  >
                    <div className="absolute inset-2 flex items-center justify-center">
                      <div className="w-4 h-4 rounded bg-white opacity-80"></div>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-col h-19.75 items-start overflow-clip relative shrink-0 w-full">
                  <div className="flex flex-col font-bold justify-center relative shrink-0 text-[#0176d3] text-sm tracking-[-0.063px] w-full">
                    <p className="leading-6">{card.title}</p>
                  </div>
                  <div className="font-normal relative shrink-0 text-[#444444] text-xs tracking-[0.1944px] w-full">
                    <p className="leading-4.5">{card.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Prompt */}
      <div className="absolute bg-white bottom-[-157px] flex gap-3 items-center left-1/2 overflow-clip pl-3.5 pr-1 py-1 rounded-1.5 shadow-lg translate-x-[-50%] w-125">
        <div className="overflow-clip relative shrink-0 size-5">
          <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
        <div className="flex items-center relative shrink-0">
          <div className="flex flex-col font-normal justify-center text-[#444444] text-[15px] text-nowrap tracking-[-0.012px] relative shrink-0">
            <p className="leading-4.5 whitespace-pre">Ask me anything</p>
          </div>
        </div>
        <div className="basis-0 flex grow items-start min-h-px min-w-px relative shrink-0">
          <div className="basis-0 flex flex-col grow justify-center min-h-px min-w-px font-normal text-[#111111] text-xs tracking-[-0.0104px] relative shrink-0">
            <p className="leading-4.5"> </p>
          </div>
        </div>
        <div className="flex gap-2.5 items-center justify-center px-4 py-2 relative rounded shrink-0">
          <div className="overflow-clip relative shrink-0 size-4">
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
