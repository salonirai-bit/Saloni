const placeholderAvatar = "data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='16' cy='16' r='16' fill='%236366f1'/%3E%3Ctext x='16' y='20' text-anchor='middle' fill='white' font-size='14' font-weight='600'%3ES%3C/text%3E%3C/svg%3E";

function Logo() {
  return (
    <div className="flex items-center px-1 py-0 relative size-full">
      <div className="h-10 relative shrink-0 w-15 flex items-center">
        <div className="text-2xl font-bold text-blue-600">Salesforce</div>
      </div>
    </div>
  );
}

export default function GlobalHeader() {
  return (
    <div className="bg-white flex items-center justify-between px-3 py-0 relative size-full border-b border-gray-200">
      <div className="flex items-center px-1 py-0 relative shrink-0 w-50">
        <Logo />
      </div>
      
      <div className="flex items-start relative shrink-0">
        <div className="bg-white flex items-start pb-1.5 pt-2 px-2 relative rounded-bl rounded-tl shrink-0 border border-gray-300">
          <div className="text-xs text-gray-600 text-nowrap relative shrink-0">
            <p className="leading-4.5 whitespace-pre">All</p>
          </div>
          <div className="relative shrink-0 size-4 ml-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        <div className="bg-white flex gap-2 items-start pb-1.5 pt-2 px-2 relative rounded-br rounded-tr shrink-0 w-87.5 border border-l-0 border-gray-300">
          <div className="relative shrink-0 size-4">
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <div className="text-xs h-4.5 text-gray-500 relative shrink-0 w-26.5">
            <p>Search Salesforce</p>
          </div>
        </div>
      </div>
      
      <div className="flex gap-4 items-center justify-end px-4 py-0 relative shrink-0">
        {/* Einstein Icon */}
        <div className="flex items-center justify-center relative rounded-full shrink-0">
          <div className="flex gap-2.5 items-center justify-center overflow-clip relative rounded-full shrink-0 size-6.5 hover:bg-gray-100 p-1">
            <div className="relative shrink-0 size-6">
              <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 items-center">
          <div className="flex items-center px-1 overflow-clip relative rounded-full shrink-0">
            <div className="bg-white relative rounded-full shrink-0">
              <div className="flex gap-0.5 items-center justify-center overflow-clip p-1.5 relative border border-gray-600 rounded-full">
                <div className="relative shrink-0 size-3.5">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center px-1 overflow-clip relative rounded-full shrink-0">
            <div className="bg-white relative rounded-full shrink-0">
              <div className="flex gap-0.5 items-center justify-center overflow-clip p-1.5 relative border border-gray-600 rounded-full">
                <div className="relative shrink-0 size-3.5">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Header Icons */}
        <div className="relative shrink-0 size-6 hover:bg-gray-100 p-1 rounded cursor-pointer">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="relative shrink-0 size-6 hover:bg-gray-100 p-1 rounded cursor-pointer">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="relative shrink-0 size-6 hover:bg-gray-100 p-1 rounded cursor-pointer">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="relative shrink-0 size-6 hover:bg-gray-100 p-1 rounded cursor-pointer">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="relative shrink-0 size-6 hover:bg-gray-100 p-1 rounded cursor-pointer">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5z"/>
          </svg>
        </div>

        {/* Avatar */}
        <div 
          className="bg-center bg-cover bg-no-repeat rounded-full shrink-0 size-8 cursor-pointer hover:ring-2 hover:ring-blue-300" 
          style={{ backgroundImage: `url('${placeholderAvatar}')` }} 
        />
      </div>
    </div>
  );
}
