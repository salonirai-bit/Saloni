import SideNav from './SideNav';
import GlobalHeader from './GlobalHeader';
import SpotlightSection from './SpotlightSection';
import MetricCard from './MetricCard';
import ActionTable from './ActionTable';

export default function Dashboard() {
  const metrics = [
    {
      title: "Revenue Closed",
      value: "$4M",
      change: "+4%",
      period: "Aug vs Sept",
      dateRange: "Sept 1 to Sept 30",
      hasChart: true
    },
    {
      title: "Metric Name",
      value: "$54M", 
      change: "+4%",
      period: "Aug vs Sept",
      dateRange: "Sept 1 to Sept 30",
      hasChart: true
    },
    {
      title: "Partner Win Rate",
      value: "Value",
      change: "+4%", 
      period: "Aug vs Sept",
      dateRange: "Sept 1 to Sept 30",
      hasChart: false
    }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Side Navigation */}
      <div className="w-18 flex-shrink-0">
        <SideNav />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Global Header */}
        <div className="h-20 flex-shrink-0">
          <GlobalHeader />
        </div>

        {/* Global Navigation (simplified) */}
        <div className="h-10 bg-white border-b border-gray-200 flex items-center px-6">
          <div className="flex gap-6 text-sm">
            <button className="text-blue-600 font-medium border-b-2 border-blue-600 pb-2">Home</button>
            <button className="text-gray-600 hover:text-gray-900 pb-2">Accounts</button>
            <button className="text-gray-600 hover:text-gray-900 pb-2">Opportunities</button>
            <button className="text-gray-600 hover:text-gray-900 pb-2">Partners</button>
            <button className="text-gray-600 hover:text-gray-900 pb-2">Reports</button>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 max-w-[1440px] mx-auto">
            {/* Spotlight Section */}
            <div className="mb-8">
              <div className="h-60">
                <SpotlightSection />
              </div>
            </div>

            {/* Metrics Dashboard */}
            <div className="mb-8">
              <div className="mb-6">
                {/* Tabs */}
                <div className="flex gap-6 border-b border-gray-200">
                  <button className="text-blue-600 font-medium border-b-2 border-blue-600 pb-2">Sales Performance</button>
                  <button className="text-gray-600 hover:text-gray-900 pb-2">Partner Metrics</button>
                  <button className="text-gray-600 hover:text-gray-900 pb-2">Revenue Analytics</button>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {metrics.map((metric, index) => (
                  <div key={index} className={index === 2 ? "lg:col-span-1" : ""}>
                    <div className={index === 2 ? "h-48" : "h-84"}>
                      <MetricCard {...metric} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions Table */}
            <div className="mb-8">
              <div className="h-96">
                <ActionTable />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
