const imgSparkles = "http://localhost:3845/assets/d8de09b3bdb0c848146ec11900dcfa6fc870c397.svg";
const imgPartnerFund = "http://localhost:3845/assets/2a766fc3993be1d6224f954745b4f3a5f98903ec.svg";
const imgForecasts = "http://localhost:3845/assets/3af8d2eb8db4965f0e8741bc9e39896d9c90ec5f.svg";
const imgPartners = "http://localhost:3845/assets/2c704f70abc1b9622e4a2d6abb53ff4e429a9063.svg";
const imgCase = "http://localhost:3845/assets/99bf26c28ef5ff75c6099598a0bee4acd9e93ab6.svg";
const imgApproval = "http://localhost:3845/assets/af2eb691f662e79b1c65aac68349934e53a2e6eb.svg";

function AgenticButton({ labelText, onClick }) {
  return (
    <div className="flex items-start relative h-8">
      <div className="bg-white flex gap-2 h-8 items-center justify-center px-4 py-0 relative rounded-full shrink-0 border border-[#5c5c5c] hover:bg-gray-50 cursor-pointer" onClick={onClick}>
        <div className="relative shrink-0 size-3.5 mr-1">
          <img alt="sparkles" className="block max-w-none size-full" src={imgSparkles} />
        </div>
        <div className="font-semibold text-[#0250d9] text-sm text-center text-nowrap relative shrink-0">
          <p className="whitespace-pre">{labelText}</p>
        </div>
      </div>
    </div>
  );
}

function BaseButton({ labelText, onClick }) {
  return (
    <div className="flex items-start relative h-8">
      <div className="flex gap-2 h-8 items-center justify-center px-0 py-0 relative rounded-full shrink-0 hover:bg-gray-50 cursor-pointer" onClick={onClick}>
        <div className="font-semibold text-[#0250d9] text-sm text-center text-nowrap relative shrink-0">
          <p className="whitespace-pre">{labelText}</p>
        </div>
      </div>
    </div>
  );
}

export default function ActionTable() {
  const actions = [
    {
      icon: { bg: "#06a59a", type: "fund" },
      title: "Action description to take",
      subtitle: "Data • Data",
      related: "Name of related record",
      primaryAction: "Approve",
      secondaryAction: "View Details"
    },
    {
      icon: { bg: "#3ba755", type: "forecast" },
      title: "Review Quarterly Sales Forecast", 
      subtitle: "Data • Data",
      related: "Name of related record",
      primaryAction: "Review & Submit Feedback",
      secondaryAction: "View Details"
    },
    {
      icon: { bg: "#06a59a", type: "partners" },
      title: "Renew Partner Agreement",
      subtitle: "Data • Data", 
      related: "Name of related record",
      primaryAction: "Renew",
      secondaryAction: "View Details"
    },
    {
      icon: { bg: "#ff538a", type: "case" },
      title: "Escalated Support Case Resolution",
      subtitle: "Data • Data",
      related: "Name of related record",
      primaryAction: "Assign", 
      secondaryAction: "View Details"
    },
    {
      icon: { bg: "#3ba755", type: "approval" },
      title: "Approve Special Pricing Request",
      subtitle: "Data • Data",
      related: "Name of related record",
      primaryAction: "Approve",
      secondaryAction: "View Details"
    }
  ];

  const getIcon = (type) => {
    const iconMap = {
      fund: <img alt="partner fund" className="w-4 h-4" src={imgPartnerFund} />,
      forecast: <img alt="forecasts" className="w-4 h-4" src={imgForecasts} />,
      partners: <img alt="partners" className="w-4 h-4" src={imgPartners} />,
      case: <img alt="case" className="w-4 h-4" src={imgCase} />,
      approval: <img alt="approval" className="w-4 h-4" src={imgApproval} />
    };
    return iconMap[type] || iconMap.fund;
  };

  return (
    <div className="bg-white flex flex-col items-start overflow-clip relative rounded-2xl size-full">
      {/* Header */}
      <div className="flex gap-2.5 items-center px-4 py-3 relative shrink-0 w-full">
        <div className="font-normal text-[#03234d] text-xl text-nowrap relative shrink-0">
          <p className="whitespace-pre">Actions for you</p>
        </div>
      </div>

      {/* Table Header */}
      <div className="flex items-center relative shrink-0 w-full">
        <div className="flex gap-2.5 items-center pl-2 py-2 relative shrink-0 w-128 border-b border-gray-300">
          <div className="font-semibold text-[#5c5c5c] text-xs text-nowrap relative shrink-0">
            <p className="whitespace-pre">Suggestion</p>
          </div>
        </div>
        <div className="basis-0 flex gap-2.5 grow items-center min-h-px min-w-px pl-2 py-2 relative shrink-0 border-b border-gray-300">
          <div className="font-semibold text-[#5c5c5c] text-xs text-nowrap relative shrink-0">
            <p className="whitespace-pre">Related</p>
          </div>
        </div>
        <div className="flex gap-2.5 items-center justify-end pl-3 pr-8.75 py-2 relative shrink-0 w-89.5 border-b border-gray-300">
          <div className="font-semibold text-[#5c5c5c] text-xs text-nowrap relative shrink-0">
            <p className="whitespace-pre">Your Action</p>
          </div>
        </div>
      </div>

      {/* Table Body */}
      <div className="flex flex-col items-start relative shrink-0 w-full">
        {actions.map((action, index) => (
          <div key={index} className="flex items-center pl-2 pr-7 py-2 relative shrink-0 w-full border-b border-gray-200">
            <div className="flex gap-3 items-center relative shrink-0 w-128">
              <div className="flex gap-1 items-center overflow-clip relative rounded-full shrink-0">
                <div className="relative shrink-0 size-6">
                  <div 
                    className="absolute inset-0 rounded"
                    style={{ backgroundColor: action.icon.bg }}
                  />
                  <div className="absolute inset-1 flex items-center justify-center">
                    {getIcon(action.icon.type)}
                  </div>
                </div>
              </div>
              <div className="basis-0 flex flex-col grow items-start min-h-px min-w-px relative shrink-0">
                <div className="font-semibold text-[#2e2e2e] text-sm w-full relative shrink-0">
                  <p>{action.title}</p>
                </div>
                <div className="flex font-normal gap-1 items-center text-[#5c5c5c] text-sm text-nowrap w-full relative shrink-0">
                  <div className="relative shrink-0">
                    <p className="text-nowrap whitespace-pre">{action.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="basis-0 flex grow items-center justify-between min-h-px min-w-px relative shrink-0">
              <div className="flex gap-2 items-center relative shrink-0 w-62.5">
                <div className="font-normal text-[#0250d9] text-sm text-nowrap relative shrink-0">
                  <p className="whitespace-pre">{action.related}</p>
                </div>
              </div>
              <div className="flex gap-4 items-center justify-end relative shrink-0">
                <AgenticButton labelText={action.primaryAction} onClick={() => console.log(`${action.primaryAction} clicked`)} />
                <BaseButton labelText={action.secondaryAction} onClick={() => console.log(`${action.secondaryAction} clicked`)} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
