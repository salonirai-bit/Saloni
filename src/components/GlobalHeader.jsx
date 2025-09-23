const imgAvatar = "http://localhost:3845/assets/bbcd7844c0cda5cbf86d19ff21f2a291f5db111c.png";
const imgIcon = "http://localhost:3845/assets/f9f9ea6611dac02e033f1a3eb13e578a48ff1e8e.svg";
const imgDown = "http://localhost:3845/assets/41b95fb1399982e86b9630a0e4346f9c0ae2c0d6.svg";
const imgSearch = "http://localhost:3845/assets/c2085f026de3fb0bca19cddac7e156241cc06d47.svg";
const imgEinstein = "http://localhost:3845/assets/cbaec055d42bbbf0be6057ffd29b6bf03a3ead20.svg";
const imgAdd = "http://localhost:3845/assets/bee632487740455c26bf89871e0da6c44e6d4fc2.svg";
const imgNew = "http://localhost:3845/assets/e854053ef664d4b872e3ee65530279bb46b56a04.svg";
const imgTrailhead = "http://localhost:3845/assets/79df33c70939a35deee5bc8f2e3b84411b227765.svg";
const imgQuestion = "http://localhost:3845/assets/41227e75f084eb6e4dcce1e49e0aeca48058d781.svg";
const imgSetup = "http://localhost:3845/assets/0752eaefd057e8acbb9097ca548dd445dd083382.svg";
const imgNotification = "http://localhost:3845/assets/bcc52940206e97c572f58798624119ecc840221b.svg";

function Logo() {
  return (
    <div className="flex items-center px-1 py-0 relative size-full">
      <div className="h-10 relative shrink-0 w-15 flex items-center">
        <img alt="Salesforce" className="block max-w-none size-full" src={imgIcon} />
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
            <img alt="dropdown" className="block max-w-none size-full" src={imgDown} />
          </div>
        </div>
        <div className="bg-white flex gap-2 items-start pb-1.5 pt-2 px-2 relative rounded-br rounded-tr shrink-0 w-87.5 border border-l-0 border-gray-300">
          <div className="relative shrink-0 size-4">
            <img alt="search" className="block max-w-none size-full" src={imgSearch} />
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
              <img alt="Einstein" className="block max-w-none size-full" src={imgEinstein} />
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
          <img alt="New" className="block max-w-none size-full" src={imgNew} />
        </div>
        <div className="relative shrink-0 size-6 hover:bg-gray-100 p-1 rounded cursor-pointer">
          <img alt="Trailhead" className="block max-w-none size-full" src={imgTrailhead} />
        </div>
        <div className="relative shrink-0 size-6 hover:bg-gray-100 p-1 rounded cursor-pointer">
          <img alt="Question" className="block max-w-none size-full" src={imgQuestion} />
        </div>
        <div className="relative shrink-0 size-6 hover:bg-gray-100 p-1 rounded cursor-pointer">
          <img alt="Setup" className="block max-w-none size-full" src={imgSetup} />
        </div>
        <div className="relative shrink-0 size-6 hover:bg-gray-100 p-1 rounded cursor-pointer">
          <img alt="Notification" className="block max-w-none size-full" src={imgNotification} />
        </div>

        {/* Avatar */}
        <div 
          className="bg-center bg-cover bg-no-repeat rounded-full shrink-0 size-8 cursor-pointer hover:ring-2 hover:ring-blue-300" 
          style={{ backgroundImage: `url('${imgAvatar}')` }} 
        />
      </div>
    </div>
  );
}
