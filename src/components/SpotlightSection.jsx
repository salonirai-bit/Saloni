const imgUp = "http://localhost:3845/assets/71a72d78eb9097c50422cde02c8f03680119646c.svg";
const imgEducation = "http://localhost:3845/assets/2750b8a51fab2605e2feff706e33958ccc0e6a88.svg";
const imgMarketing = "http://localhost:3845/assets/a3a279c04456c63bd4839817058812e3a629c736.svg";
const imgSparkles = "http://localhost:3845/assets/0d4b2c913aa01995758b3c49624379d77989fe3a.svg";
const imgMic = "http://localhost:3845/assets/f8dbb6552d6366149eafa20d603c6ac4c2bfc92d.svg";

export default function SpotlightSection() {
  const spotlightCards = [
    {
      title: "Loyalty Programs",
      description: "Strengthen partner relationships and drive growth with a clear, rewarding loyalty program.",
      iconColor: "#fe9339",
      iconBg: "#fe9339",
      iconImg: imgEducation
    },
    {
      title: "Partner Marketing Budget",
      description: "Effortlessly plan, allocate, track, and approve your MDF budgets in real-time.",
      iconColor: "#1b96ff",
      iconBg: "#1b96ff",
      iconImg: imgMarketing
    },
    {
      title: "Joint Business Plans",
      description: "Campaign ROI trending below benchmark with high CPL.",
      iconColor: "#fe9339",
      iconBg: "#fe9339",
      iconImg: imgEducation
    },
    {
      title: "Referral Management",
      description: "Grow your business with a referral program that's simple to manage.",
      iconColor: "#1b96ff",
      iconBg: "#1b96ff",
      iconImg: imgMarketing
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
                <img alt="up arrow" className="block max-w-none size-full" src={imgUp} />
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
                      <img alt={card.title} className="block max-w-none w-4 h-4" src={card.iconImg} />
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
          <img alt="sparkles" className="block max-w-none size-full" src={imgSparkles} />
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
            <img alt="microphone" className="block max-w-none size-full" src={imgMic} />
          </div>
        </div>
      </div>
    </div>
  );
}
