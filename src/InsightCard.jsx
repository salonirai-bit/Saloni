import React from 'react';

// Note: In a real implementation, these would be actual SVG assets or icon components
// For now, using placeholder SVGs from the Figma export
const img = "http://localhost:3845/assets/aeef439791842199ba4f2e3421876035ad169264.svg";
const imgIcon = "http://localhost:3845/assets/c098350469d8caacd93360bbaf240f6bcf7f0fdc.svg";
const imgIcon1 = "http://localhost:3845/assets/8c80b2362808c01711a8a4c51089a5b88937ef8b.svg";
const img1 = "http://localhost:3845/assets/dd5dba44a09c88a419b28c4d88f2ec2afd0cf1e6.svg";
const img2 = "http://localhost:3845/assets/e46ad1c23961abdb94a48795b2bdd0769feb6f79.svg";
const img3 = "http://localhost:3845/assets/7f2deb63626c2b3cc9c02a9e56625cd9a000504d.svg";
const img4 = "http://localhost:3845/assets/cc1bd372688d63f955b8e56c4fdd83f0d93dc1e3.svg";

// ButtonIconBare component
function ButtonIconBare({ swapIcon = null, showDropdownDefaultOnly = false, size = "Large", state = "Default" }) {
    return (
        <div className="content-stretch flex items-center justify-center relative rounded-[9999px] size-full" data-name="Size=Medium (default), State=Default" data-node-id="221:112198">
            <div className="content-stretch flex gap-[2px] h-[16px] items-center justify-center min-w-[16px] overflow-clip relative rounded-[9999px] shrink-0" data-name="Button icon container" data-node-id="221:112199">
                {swapIcon || (
                    <div className="relative shrink-0 size-[14px]" data-name="Icon" data-node-id="221:112200">
                        <div className="absolute inset-[3.89%_17.38%_3.81%_13.45%]" data-name="Icon" data-node-id="I221:112200;0:6748">
                            <img alt="" className="block max-w-none size-full" src={img}/>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// Sparkle icon component
function UtilityIconsSSparkle() {
    return (
        <div className="relative size-full" data-name="Utility Icons / S / sparkle" data-node-id="1351:234336">
            <div className="absolute inset-[3.86%_3.84%_3.86%_3.86%]" data-name="Icon" data-node-id="1351:234337">
                <img alt="" className="block max-w-none size-full" src={imgIcon}/>
            </div>
        </div>
    );
}

// Chevron down icon component
function UtilityIconsCChevrondown() {
    return (
        <div className="relative size-full" data-name="Utility Icons / C / chevrondown" data-node-id="1298:114409">
            <div className="absolute inset-[24.9%_7.74%_25.1%_7.6%]" data-name="Icon" data-node-id="1298:114410">
                <img alt="" className="block max-w-none size-full" src={imgIcon1}/>
            </div>
        </div>
    );
}

// Footer component
function Footer({ showSources = true, showBrandButton = true, showOutlineButton2 = false, showOutlineButton = true, showOverflowButton = false, type = "Default" }) {
    if (type === 'Long labels') {
        return (
            <div className="bg-white box-border content-stretch flex flex-col gap-[12px] items-start justify-start pb-[12px] pt-[8px] px-[16px] relative rounded-bl-[20px] rounded-br-[20px] size-full" data-name="Type=Long labels" data-node-id="2449:98506">
                <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-start relative shrink-0 w-full" data-name="Buttons + overflow" data-node-id="2449:98523">
                    {showBrandButton && (
                        <div className="content-stretch flex items-start justify-start relative shrink-0" data-name="Brand Button" data-node-id="2449:98524">
                            <div className="bg-[#066afe] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[16px] py-px relative rounded-[9999px] shrink-0" data-name="Button container" data-node-id="I2449:98524;23608:108713">
                                <div className="font-sf-pro leading-[0] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white" data-node-id="I2449:98524;23608:108716">
                                    <p className="leading-[19px] whitespace-pre">Accept</p>
                                </div>
                            </div>
                        </div>
                    )}
                    {showOutlineButton && (
                        <div className="content-stretch flex items-start justify-start relative shrink-0" data-name="Outline Button 1" data-node-id="2449:98525">
                            <div className="bg-white box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[16px] py-px relative rounded-[9999px] shrink-0" data-name="Button container" data-node-id="I2449:98525;18266:109618">
                                <div aria-hidden="true" className="absolute border border-[#5c5c5c] border-solid inset-0 pointer-events-none rounded-[9999px]"/>
                                <div className="font-sf-pro leading-[0] not-italic relative shrink-0 text-[#0250d9] text-[14px] text-center text-nowrap" data-node-id="I2449:98525;18266:109620">
                                    <p className="leading-[19px] whitespace-pre">Edit</p>
                                </div>
                            </div>
                        </div>
                    )}
                    {showOutlineButton2 && (
                        <div className="content-stretch flex items-start justify-start relative shrink-0" data-name="Outline Button 2">
                            <div className="bg-white box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[16px] py-px relative rounded-[9999px] shrink-0">
                                <div aria-hidden="true" className="absolute border border-[#5c5c5c] border-solid inset-0 pointer-events-none rounded-[9999px]"/>
                                <div className="font-sf-pro leading-[0] not-italic relative shrink-0 text-[#0250d9] text-[14px] text-center text-nowrap">
                                    <p className="leading-[19px] whitespace-pre">Dismiss</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Sources + secondary actions" data-node-id="2449:98528">
                    {showSources && (
                        <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start justify-end min-h-px min-w-px relative shrink-0" data-name="_Sources" data-node-id="2449:98529">
                            <div className="content-stretch flex gap-[8px] h-[20px] items-center justify-start relative shrink-0 w-full" data-name="Label" data-node-id="I2449:98529;88921:47926">
                                <div className="relative shrink-0 size-[12px]" data-name="Utility Icons / C / chevronright" data-node-id="I2449:98529;97034:912102">
                                    <div className="absolute inset-[7.74%_24.9%_7.6%_25.1%]" data-name="Icon" data-node-id="I2449:98529;97034:912102;0:6127">
                                        <img alt="" className="block max-w-none size-full" src={img1}/>
                                    </div>
                                </div>
                                <div className="basis-0 font-sf-pro grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#5c5c5c] text-[13px]" data-node-id="I2449:98529;88921:47928">
                                    <p className="leading-[18px]">Sources (3)</p>
                                </div>
                            </div>
                        </div>
                    )}
                    <div className="absolute content-stretch flex items-center justify-end right-0 top-[-2px]" data-name="_Secondary actions" data-node-id="2449:98530">
                        <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0" data-name="Button Icon - Container" data-node-id="I2449:98530;88921:47900">
                            <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9999px] shrink-0 size-[24px]" data-name="Button icon container" data-node-id="I2449:98530;88921:47900;1567:200122">
                                <div className="relative shrink-0 size-[14px]" data-name="Icon" data-node-id="I2449:98530;88921:47900;1567:200123">
                                    <div className="absolute inset-[7.692%]" data-name="Icon" data-node-id="I2449:98530;88921:47900;1567:200123;0:7206">
                                        <img alt="" className="block max-w-none size-full" src={img2}/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0" data-name="Button Icon - Container" data-node-id="I2449:98530;88921:47901">
                            <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9999px] shrink-0 size-[24px]" data-name="Button icon container" data-node-id="I2449:98530;88921:47901;1567:200122">
                                <div className="relative shrink-0 size-[14px]" data-name="Icon" data-node-id="I2449:98530;88921:47901;1567:200123">
                                    <div className="absolute inset-[7.692%]" data-name="Icon" data-node-id="I2449:98530;88921:47901;1567:200123;0:6449">
                                        <img alt="" className="block max-w-none size-full" src={img3}/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0" data-name="Button Icon - Container" data-node-id="I2449:98530;88921:47902">
                            <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9999px] shrink-0 size-[24px]" data-name="Button icon container" data-node-id="I2449:98530;88921:47902;1567:200122">
                                <div className="relative shrink-0 size-[14px]" data-name="Icon" data-node-id="I2449:98530;88921:47902;1567:200123">
                                    <div className="absolute inset-[26.92%_13.56%_26.92%_13.46%]" data-name="Icon" data-node-id="I2449:98530;88921:47902;1567:200123;0:6529">
                                        <img alt="" className="block max-w-none size-full" src={img4}/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
    
    // Default footer type
    return (
        <div className="bg-white box-border content-stretch flex flex-col gap-[12px] items-start justify-start pb-[12px] pt-[8px] px-[16px] relative rounded-bl-[20px] rounded-br-[20px] size-full">
            <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-start relative shrink-0 w-full">
                <button className="bg-[#066afe] text-white px-4 py-2 rounded-full text-sm font-sf-pro">Accept</button>
                <button className="bg-white text-[#0250d9] px-4 py-2 rounded-full text-sm border border-[#5c5c5c] font-sf-pro">Edit</button>
                <button className="bg-white text-[#0250d9] px-4 py-2 rounded-full text-sm border border-[#5c5c5c] font-sf-pro">Dismiss</button>
            </div>
        </div>
    );
}

// Main InsightCard component
export default function InsightCard({
    title = "Update Next Step",
    content = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla eget nisi velit. Ut auctor interdum ipsum, in euismod purus sagittis non. Donec eget felis libero. Integer et ante quis odio sollicitudin cursus non sit amet nunc. Suspendisse euismod sapien eu purus.",
    rationale = "Laura H expressed interest in seeing successful implementations. Send a curated set of case studies and a thank-you message for her time.",
    date = "11/30/2024",
    onAccept = () => {},
    onEdit = () => {},
    onDismiss = () => {}
}) {
    return (
        <div className="content-stretch flex flex-col items-start justify-start relative w-[364px] h-[330px]" data-name="Insight Card" data-node-id="6775:494269">
            <div className="bg-white box-border content-stretch flex flex-col items-start justify-start p-[16px] relative shrink-0 w-[364px] border border-[#c9c9c9]" data-name="insight-03" data-node-id="I6775:494269;6867:369143">
                <div className="content-stretch flex flex-col gap-[8px] items-start justify-start relative shrink-0 w-full" data-name="AI Card Body" data-node-id="I6775:494269;6867:369145">
                    {/* Timestamp header */}
                    <div className="content-stretch flex gap-[4px] items-center justify-start relative shrink-0 w-full" data-name="Timestamp" data-node-id="I6775:494269;6867:369146">
                        <div className="flex flex-col font-sf-pro justify-center leading-[0] not-italic relative shrink-0 text-[#5c5c5c] text-[0px] text-nowrap" data-node-id="I6775:494269;6867:369147">
                            <p className="leading-[18px] text-[13px] whitespace-pre">
                                <span className="font-bold not-italic">Agentforce</span>
                                <span className="">{`  ${date}`}</span>
                            </p>
                        </div>
                        <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0" data-name="Button Icon - Bare" data-node-id="I6775:494269;6867:369148">
                            <ButtonIconBare swapIcon={<UtilityIconsSSparkle />} size="Medium (default)"/>
                        </div>
                    </div>
                    
                    {/* Main content */}
                    <div className="box-border content-stretch flex flex-col items-start justify-start pb-[8px] pt-0 px-0 relative rounded-[12px] shrink-0 w-full" data-name="insight-updateRecord" data-node-id="I6775:494269;6867:369149">
                        {/* Title */}
                        <div className="content-stretch flex gap-[4px] h-[24px] items-center justify-center relative shrink-0 w-full" data-name="title" data-node-id="I6775:494269;6867:379534">
                            <div className="relative shrink-0 size-[16px]" data-name="Utility Icons / C / chevrondown" data-node-id="I6775:494269;6867:379535">
                                <UtilityIconsCChevrondown />
                            </div>
                            <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="titleName" data-node-id="I6775:494269;6867:379536">
                                <div className="font-bold font-sf-pro leading-[0] not-italic relative shrink-0 text-[#03234d] text-[16px] w-full" data-node-id="I6775:494269;6867:379537">
                                    <p className="leading-[22px]">{title}</p>
                                </div>
                            </div>
                        </div>
                        
                        {/* Content and reasoning */}
                        <div className="content-stretch flex flex-col font-sf-pro gap-[8px] items-center justify-center leading-[0] not-italic relative shrink-0 w-full" data-name="suggestion+reasoning" data-node-id="I6775:494269;6867:369151">
                            <div className="relative shrink-0 text-[#5c5c5c] text-[14px] tracking-[-0.196px] w-full" data-node-id="I6775:494269;6867:369152">
                                <p className="leading-[19px]">{content}</p>
                            </div>
                            <div className="relative shrink-0 text-[#2e2e2e] text-[0px] w-full" data-node-id="I6775:494269;6867:369153">
                                <p className="leading-[18px] text-[13px]">
                                    <span className="font-bold not-italic">Rationale:</span>
                                    <span className="">{` ${rationale}`}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Footer */}
                <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start justify-start min-h-[56px] pb-0 pt-[4px] px-0 relative rounded-bl-[20px] rounded-br-[20px] shrink-0 w-full" data-name="_Footer" data-node-id="I6775:494269;6867:369154">
                    <Footer showOutlineButton2={true} type="Long labels"/>
                </div>
            </div>
        </div>
    );
}
