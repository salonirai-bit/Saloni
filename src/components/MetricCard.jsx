export default function MetricCard({ 
  title = "Revenue Closed",
  value = "$4M", 
  change = "+4%",
  period = "Aug vs Sept",
  dateRange = "Sept 1 to Sept 30",
  hasChart = true 
}) {
  return (
    <div className="bg-white flex flex-col gap-4 items-start p-4 relative rounded-2xl size-full border border-gray-300 shadow-sm">
      {/* Header */}
      <div className="flex flex-col items-start justify-center pr-10 relative shrink-0 w-full">
        <div className="flex flex-col font-semibold justify-center overflow-ellipsis overflow-hidden relative shrink-0 text-[#2e2e2e] text-base text-nowrap w-64">
          <p className="overflow-ellipsis overflow-hidden">{title}</p>
        </div>
        <div className="flex font-normal gap-1 items-start text-[#5c5c5c] text-xs text-nowrap w-72 relative shrink-0">
          <div className="flex flex-col justify-center relative shrink-0">
            <p className="text-nowrap whitespace-pre">{dateRange}</p>
          </div>
          <div className="basis-0 flex flex-col grow justify-center min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0">
            <p className="overflow-ellipsis overflow-hidden text-xs text-nowrap">&nbsp;</p>
          </div>
        </div>
        <div className="absolute flex items-center justify-center right-0 rounded-full top-0">
          <div className="bg-white relative rounded-full shrink-0 size-6">
            <div className="flex items-center justify-center overflow-clip relative size-6">
              <div className="relative shrink-0 size-3.5">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="absolute border border-[#5c5c5c] inset-0 pointer-events-none rounded-full" />
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col gap-2 items-start justify-center relative shrink-0 w-full">
        <div className="flex gap-2 h-7 items-center relative shrink-0 w-full">
          <div className="font-normal text-[#2e2e2e] text-[32px] text-nowrap relative shrink-0">
            <p className="leading-10 whitespace-pre">{value}</p>
          </div>
        </div>
        <div className="flex flex-col gap-1 items-start justify-center relative shrink-0 w-full">
          <div className="flex font-normal gap-2 items-start justify-center text-xs text-nowrap relative shrink-0">
            <div className="flex flex-col justify-center relative shrink-0 text-[#056764]">
              <p className="text-nowrap whitespace-pre">{change}</p>
            </div>
            <div className="flex flex-col justify-center relative shrink-0 text-[#5c5c5c]">
              <p className="text-nowrap whitespace-pre">{period}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Area */}
      {hasChart && (
        <div className="bg-white flex h-31 items-start relative shrink-0 w-full">
          {/* Simple Chart Placeholder */}
          <div className="flex gap-1 h-full items-center justify-end pb-5.5 relative shrink-0">
            <div className="flex flex-col h-full items-end justify-between relative shrink-0">
              <div className="basis-0 flex gap-2 grow items-start min-h-px min-w-px relative shrink-0">
                <div className="flex items-center justify-end relative shrink-0">
                  <div className="flex h-4.5 items-center justify-end relative shrink-0">
                    <div className="flex flex-col font-normal justify-center text-[#2e2e2e] text-xs text-nowrap relative shrink-0">
                      <p className="whitespace-pre">$100M</p>
                    </div>
                  </div>
                </div>
                <div className="flex h-full items-start pb-0 pt-2 relative shrink-0">
                  <div className="bg-[#c9c9c9] h-full shrink-0 w-px" />
                </div>
              </div>
              <div className="basis-0 flex gap-2 grow items-end min-h-px min-w-px relative shrink-0">
                <div className="flex items-center justify-end relative shrink-0">
                  <div className="flex h-4.5 items-center justify-end relative shrink-0">
                    <div className="flex flex-col font-normal justify-center text-[#2e2e2e] text-xs text-nowrap relative shrink-0">
                      <p className="whitespace-pre">$8M</p>
                    </div>
                  </div>
                </div>
                <div className="flex h-full items-end pb-2 relative shrink-0">
                  <div className="bg-[#c9c9c9] h-full shrink-0 w-px" />
                </div>
              </div>
            </div>
          </div>
          <div className="basis-0 flex flex-col grow h-full items-start min-h-px min-w-px relative shrink-0">
            {/* Chart visualization area */}
            <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full bg-gradient-to-r from-blue-100 to-green-100 rounded">
              {/* Simple line representation */}
              <div className="absolute inset-4">
                <svg className="w-full h-full" viewBox="0 0 300 100">
                  <path
                    d="M 0,80 Q 50,60 100,45 T 200,30 T 300,20"
                    stroke="#2e844a"
                    strokeWidth="2"
                    fill="none"
                  />
                  <line x1="0" y1="45" x2="300" y2="45" stroke="#2e844a" strokeWidth="1" strokeDasharray="5,5" opacity="0.7" />
                </svg>
              </div>
            </div>
            <div className="flex flex-col items-start justify-end relative shrink-0 w-full">
              <div className="flex flex-col h-2.25 items-center justify-end relative shrink-0 w-full">
                <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full border-b border-gray-300" />
              </div>
              <div className="flex items-center justify-between pb-0 pt-3 relative shrink-0 w-full">
                <div className="flex items-end justify-center relative shrink-0">
                  <div className="flex flex-col font-normal justify-center text-[#2e2e2e] text-xs text-center text-nowrap relative shrink-0">
                    <p className="whitespace-pre">Sept 1</p>
                  </div>
                </div>
                <div className="flex items-end justify-center relative shrink-0">
                  <div className="flex flex-col font-normal justify-center text-[#2e2e2e] text-xs text-center text-nowrap relative shrink-0">
                    <p className="whitespace-pre">Sept 30</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 items-start overflow-clip relative shrink-0 w-full">
        <div className="flex items-start relative shrink-0">
          <div className="bg-white flex gap-2 h-8 items-center justify-center px-4 py-0 relative rounded-full shrink-0 border border-[#5c5c5c] hover:bg-gray-50 cursor-pointer">
            <div className="font-normal text-[#0250d9] text-xs text-center text-nowrap tracking-[-0.078px] relative shrink-0">
              <p className="whitespace-pre">Explore</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
