const img = "http://localhost:3845/assets/1a7c28c357030c438c06e378fbcff741d97289c9.svg";
const img1 = "http://localhost:3845/assets/9c9e038f567a6a4d4c9af3551dd77ddf08bdcf41.svg";
const img2 = "http://localhost:3845/assets/aed7ba14993115cf424cda48cf796a6c9fbe3d1e.svg";
const img3 = "http://localhost:3845/assets/88da41590e0288eb42a2e87aded94b3b5847f511.svg";
const imgLayer1 = "http://localhost:3845/assets/5b6845d596144c5f929962b2a2ac3d2006dc3ee0.svg";
const img4 = "http://localhost:3845/assets/b0de54687bd85e7d4bcf760a15cb8ddf398b2b2b.svg";
const img5 = "http://localhost:3845/assets/6ba7ca52bb64088bd58bcc9c45a51e4c5aea2c89.svg";
const img6 = "http://localhost:3845/assets/5adc20f112466b1d8302a2f9936febf762c25817.svg";
const img7 = "http://localhost:3845/assets/b0c6adeaaf940e4b9af806ce39ae1f5c3dae378c.svg";
const img8 = "http://localhost:3845/assets/ab2d1088043dd8f453ed056d2dcfe3f8d141c68b.svg";

// Fallback placeholder for when external images fail to load
const placeholderIcon = "data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='24' height='24' rx='4' fill='%23ffffff'/%3E%3C/svg%3E";

function BaseIconsWhite({ item = "Home" }) {
  return (
    <div className="flex gap-2.5 items-center justify-center relative size-full">
      <div className="relative shrink-0 size-6">
        <div className="absolute inset-1">
          <img alt="" className="block max-w-none size-full" src={placeholderIcon} onError={(e) => { e.target.src = placeholderIcon; }} />
        </div>
      </div>
    </div>
  );
}

function NavElement({ name = "Home" }) {
  return (
    <div className="flex flex-col gap-1 items-center px-0 py-1 relative size-full">
      <div className="flex gap-2 items-center justify-center overflow-clip p-1.5 relative rounded border border-transparent hover:border-gray-200 shrink-0 size-9">
        <div className="flex gap-2 items-center justify-center relative rounded shrink-0 size-8">
          <div className="flex gap-2.5 items-center justify-center relative shrink-0">
            <BaseIconsWhite />
          </div>
        </div>
      </div>
      <div className="font-semibold text-[10px] text-center text-white min-w-full relative shrink-0">
        <p className="leading-3.5">{name}</p>
      </div>
    </div>
  );
}

export default function SideNav() {
  const navItems = [
    { name: "Home" },
    { name: "Contacts" },
    { name: "Accounts" },
    { name: "Sales" },
    { name: "Partners", isActive: true },
    { name: "Service" },
    { name: "Commerce" },
    { name: "Analytics" },
    { name: "Your Account" },
    { name: "Canvas" },
    { name: "More" }
  ];

  return (
    <div className="bg-[#002775] flex flex-col items-center px-1 py-4 relative size-full">
      {navItems.map((item, index) => (
        <div 
          key={index}
          className={`flex flex-col gap-1 items-center min-h-16 px-0 py-1 relative shrink-0 w-16 ${
            item.isActive ? 'bg-opacity-10 bg-white rounded' : ''
          }`}
        >
          {item.isActive ? (
            <div className="flex flex-col gap-1 items-center min-h-16 px-0 py-1 relative shrink-0 w-16">
              <div className="relative rounded border-2 border-white shrink-0 size-9">
                <div className="flex gap-2 items-center justify-center overflow-clip p-1.5 relative size-9">
                  <div className="flex gap-2 items-center justify-center relative rounded shrink-0 size-8">
                    <div className="h-5 overflow-clip relative shrink-0 w-6.5">
                      <div className="absolute inset-0">
                        <img alt="Partners" className="block max-w-none size-full" src={placeholderIcon} onError={(e) => { e.target.src = placeholderIcon; }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="font-semibold text-[10px] text-center text-white min-w-full relative shrink-0">
                <p className="leading-3.5">{item.name}</p>
              </div>
            </div>
          ) : (
            <NavElement name={item.name} />
          )}
        </div>
      ))}
    </div>
  );
}
