function AgenticButton({ labelText, onClick }) {
  return (
    <div className="flex items-start relative h-8">
      <div className="bg-white flex gap-2 h-8 items-center justify-center px-4 py-0 relative rounded-full shrink-0 border border-[#5c5c5c] hover:bg-gray-50 cursor-pointer" onClick={onClick}>
        <div className="relative shrink-0 size-3.5 mr-1">
          <svg className="w-3.5 h-3.5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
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
      fund: (
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM2 10v6a2 2 0 002 2h12a2 2 0 002-2v-6H2z" />
        </svg>
      ),
      forecast: (
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
        </svg>
      ),
      partners: (
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
        </svg>
      ),
      case: (
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
        </svg>
      ),
      approval: (
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      )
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
