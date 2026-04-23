import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Menu, Bell, ChevronDown, ChevronUp, ShieldCheck, ShieldX, Home, User, Car
} from 'lucide-react';

type PolicyView = 'list' | 'detail';

const POLICY_TABS = ['Policy Details', 'Contact Information', 'Document History', 'Payment History', 'Others'];

export default function Policies() {
  const navigate = useNavigate();
  const [view, setView] = useState<PolicyView>('list');
  const [activeDetailTab, setActiveDetailTab] = useState(0);
  const [travelExpanded, setTravelExpanded] = useState(true);
  const [homeExpanded, setHomeExpanded] = useState(true);
  const [motorExpanded, setMotorExpanded] = useState(false);
  const [hospitalExpanded, setHospitalExpanded] = useState(false);
  const [personalExpanded, setPersonalExpanded] = useState(false);
  const [policyFilter, setPolicyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [contactNumber, setContactNumber] = useState('91234567');
  const [emailAddress, setEmailAddress] = useState('chriswong@gmail.com');
  const [mailingAddress, setMailingAddress] = useState('BLK 123A #01-01 S.123456');

  if (view === 'detail') {
    return (
      <div className="min-h-screen w-full flex flex-col bg-white font-[Noto_Sans]">
        {/* NavBar */}
        <div className="w-full bg-white flex flex-row items-center justify-between px-[16px] py-[12px] z-10">
          <div className="flex flex-row items-center gap-[12px]">
            <button onClick={() => setView('list')} className="cursor-pointer">
              <Menu width={24} height={24} />
            </button>
            <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" width={59} height={30} alt="UOI Logo" className="object-contain" />
          </div>
          <div className="relative">
            <Bell width={24} height={24} />
            <span className="absolute -top-[3px] -right-[3px] w-[8px] h-[8px] rounded-full bg-[#dc3545]"></span>
          </div>
        </div>

        {/* Detail content */}
        <div className="flex-1 overflow-y-auto scrollbar-hide bg-white bg-[linear-gradient(to_bottom,_rgba(0,94,184,0.07)_0%,_rgba(92,85,235,0.07)_73%)] px-[16px] pt-[24px] pb-[24px] flex flex-col gap-[16px]">
          {/* Policy header */}
          <div className="flex flex-col gap-[12px]">
            <div className="flex flex-col gap-[8px]">
              <div className="flex flex-row items-center gap-[8px] flex-wrap">
                <span className="text-[22px] font-bold leading-[26.4px] text-[#212121]">InsureTravel (Annual Trip)</span>
                <ShieldCheck width={16} height={16} className="text-[#28a745]" />
                <span className="bg-[#e8f5e9] text-[#2e7d32] text-[11px] font-[500] px-[8px] py-[2px] rounded-full">In Force</span>
              </div>
              <span className="text-[14px] leading-[21px] text-[#212121]">Policy No: PNF320104124A23</span>
            </div>
            <button
              onClick={() => {}}
              className="w-full bg-[#005eb8] text-white text-[16px] font-[500] leading-[24px] py-[12px] px-[40px] rounded-[8px] text-center cursor-pointer"
            >
              Submit Claim
            </button>
          </div>

          {/* Tabs */}
          <div className="flex flex-col gap-[16px]">
            <div className="flex flex-row overflow-x-auto scrollbar-hide border-b border-[#e0e0e0]">
              {POLICY_TABS.map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => setActiveDetailTab(i)}
                  className={`shrink-0 px-[12px] py-[12px] text-[14px] leading-[21px] text-center cursor-pointer whitespace-nowrap ${
                    i === activeDetailTab
                      ? 'text-[#005eb8] border-b-[2px] border-[#005eb8] font-[500]'
                      : 'text-[#212121]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Policy Details Tab */}
            {activeDetailTab === 0 && (
              <div className="flex flex-col rounded-[8px] overflow-hidden">
                <div className="bg-white px-[16px] py-[16px] rounded-tl-[8px] rounded-tr-[8px] border border-[#000000]">
                  <span className="text-[16px] font-bold leading-[24px] text-[#212121]">Policy Details</span>
                </div>
                <div className="bg-white px-[16px] py-[16px] rounded-bl-[8px] rounded-br-[8px] border-r border-b border-l border-[#000000]">
                  <div className="grid grid-cols-2 gap-x-[16px] gap-y-[16px]">
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Insured Person(s)</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">Chris Wong</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Coverage Period</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">1/1/2026 - 31/12/2026</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Premium Amount</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">$265.20</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Premium Due Date</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">NA (Non-Renewal)</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Recurring Payment</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">No (Non-Renewal)</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Payment Method</span>
                      <div className="flex flex-row items-center gap-[8px]">
                        <div className="flex items-center justify-center">
                          <div className="relative w-[34px] h-[24px]">
                            <div className="absolute left-0 top-0 w-[20px] h-[20px] rounded-full bg-[#eb001b] opacity-90"></div>
                            <div className="absolute left-[14px] top-0 w-[20px] h-[20px] rounded-full bg-[#f79e1b] opacity-90"></div>
                          </div>
                        </div>
                        <span className="text-[14px] leading-[21px] text-[#212121]">****1234</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Product Name</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">InsureTravel</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Trip Type</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">Annual Trip</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Group Type</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">Individual/Group</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Plan Type</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">Value</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Destination Area</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">Area 2</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Number of Insured</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">1 Adult</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Contact Information Tab */}
            {activeDetailTab === 1 && (
              <div className="flex flex-col rounded-[8px] overflow-hidden">
                <div className="bg-white px-[16px] py-[16px] rounded-tl-[8px] rounded-tr-[8px] border border-[#000000]">
                  <span className="text-[16px] font-bold leading-[24px] text-[#212121]">Contact Information</span>
                  <p className="text-[14px] leading-[21px] text-[#6e6e6e] mt-[8px]">All policy documents will be sent to the contact information tied to this specific policy.</p>
                </div>
                <div className="bg-white px-[16px] py-[16px] border-r border-l border-[#000000] flex flex-col gap-[16px]">
                  <div className="flex flex-col gap-[12px]">
                    <span className="text-[14px] leading-[21px] text-[#212121]">Contact Number</span>
                    <input
                      type="text"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      className="w-full px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] text-[#212121] bg-white outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-[12px]">
                    <span className="text-[14px] leading-[21px] text-[#212121]">Email Address</span>
                    <input
                      type="email"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      className="w-full px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] text-[#212121] bg-white outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-[12px]">
                    <span className="text-[14px] leading-[21px] text-[#212121]">Mailing Address</span>
                    <input
                      type="text"
                      value={mailingAddress}
                      onChange={(e) => setMailingAddress(e.target.value)}
                      className="w-full px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] text-[#212121] bg-white outline-none"
                    />
                  </div>
                </div>
                <div className="bg-[#f9f9f9] px-[16px] py-[16px] rounded-bl-[8px] rounded-br-[8px] border border-[#000000] flex flex-row items-center gap-[12px]">
                  <span className="text-[12px] leading-[16.8px] text-[#8d8d8d] flex-1">Changes apply to this policy immediately.</span>
                  <button className="bg-[#f5f5f5] text-[#9e9e9e] text-[16px] font-[500] leading-[24px] px-[16px] py-[12px] rounded-[8px] cursor-pointer">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {/* Document History Tab */}
            {activeDetailTab === 2 && (
              <div className="flex flex-col rounded-[8px] overflow-hidden">
                <div className="bg-white px-[16px] py-[16px] rounded-tl-[8px] rounded-tr-[8px] border border-[#000000]">
                  <span className="text-[16px] font-bold leading-[24px] text-[#212121]">Document History</span>
                </div>
                <div className="bg-white px-[16px] py-[16px] rounded-bl-[8px] rounded-br-[8px] border-r border-b border-l border-[#000000] flex flex-col gap-[16px]">
                  {['Renewal Notice 1', 'Renewal Notice 2'].map((doc, i) => (
                    <div key={i} className="flex flex-row items-center gap-[8px] bg-[#f9f9f9] rounded-[8px] p-[12px]">
                      <div className="flex flex-col gap-[8px] flex-1">
                        <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">20 Jan 2026</span>
                        <div className="flex flex-row items-center gap-[8px]">
                          <span className="text-[16px] font-[500] leading-[24px] text-[#212121] flex-1">{doc}</span>
                          <ChevronDown width={16} height={16} className="rotate-[-90deg]" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Payment History Tab */}
            {activeDetailTab === 3 && (
              <div className="flex flex-col rounded-[8px] overflow-hidden">
                <div className="bg-white px-[16px] py-[16px] rounded-tl-[8px] rounded-tr-[8px] border border-[#000000]">
                  <span className="text-[16px] font-bold leading-[24px] text-[#212121]">Payment History</span>
                </div>
                <div className="bg-white px-[16px] py-[16px] rounded-bl-[8px] rounded-br-[8px] border-r border-b border-l border-[#000000] flex flex-col gap-[16px]">
                  {[
                    { date: '29 Jan 2026', status: 'Successful', statusBg: '#d8ffe2', statusColor: '#28a745', amount: '$265.20', type: 'AXS Bill Collection' },
                    { date: '29 Jan 2026', status: 'Unsuccessful', statusBg: '#ffdfe2', statusColor: '#dc3545', amount: '$265.20', type: 'AXS Bill Collection' },
                  ].map((tx, i) => (
                    <div key={i} className="bg-[#f9f9f9] rounded-[8px] p-[12px] flex flex-col gap-[8px]">
                      <div className="flex flex-row items-center gap-[8px]">
                        <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">{tx.date}</span>
                        <span
                          className="text-[12px] font-[500] leading-[16.8px] px-[8px] py-[2px] rounded-full"
                          style={{ backgroundColor: tx.statusBg, color: tx.statusColor }}
                        >
                          {tx.status}
                        </span>
                      </div>
                      <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">{tx.amount}</span>
                      <div className="flex flex-row gap-[8px]">
                        <div className="flex flex-col gap-[4px] flex-1">
                          <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Transaction Type</span>
                          <span className="text-[14px] leading-[21px] text-[#212121]">{tx.type}</span>
                        </div>
                        <div className="flex flex-col gap-[4px] flex-1">
                          <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Payment Method</span>
                          <div className="flex flex-row items-center gap-[8px]">
                            <div className="relative w-[34px] h-[24px]">
                              <div className="absolute left-0 top-[2px] w-[18px] h-[18px] rounded-full bg-[#eb001b] opacity-90"></div>
                              <div className="absolute left-[12px] top-[2px] w-[18px] h-[18px] rounded-full bg-[#f79e1b] opacity-90"></div>
                            </div>
                            <span className="text-[14px] leading-[21px] text-[#212121]">****1234</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Others Tab */}
            {activeDetailTab === 4 && (
              <div className="flex flex-col rounded-[8px] overflow-hidden">
                <div className="bg-white px-[16px] py-[16px] rounded-tl-[8px] rounded-tr-[8px] border border-[#000000]">
                  <span className="text-[16px] font-bold leading-[24px] text-[#212121]">Others</span>
                  <p className="text-[14px] leading-[21px] text-[#6e6e6e] mt-[12px]">If this policy is purchased via an agent, please contact agent-in-charge for any updates or changes to policy.</p>
                </div>
                <div className="bg-white px-[16px] py-[16px] rounded-bl-[8px] rounded-br-[8px] border-r border-b border-l border-[#000000] flex flex-col gap-[16px]">
                  <div className="flex flex-col gap-[4px]">
                    <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Agent-in-Charge (Agent ID)</span>
                    <span className="text-[16px] leading-[24px] text-[#212121]">Albert Tan (102434123)</span>
                  </div>
                  <div className="flex flex-col gap-[4px]">
                    <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Mobile Number</span>
                    <span className="text-[16px] leading-[24px] text-[#212121]">9812 32345</span>
                  </div>
                  <div className="flex flex-col gap-[4px]">
                    <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Email Address</span>
                    <span className="text-[16px] leading-[24px] text-[#212121]">albertan@aia.com</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer note */}
          <div className="flex flex-row items-center justify-center">
            <p className="text-[14px] leading-[21px] text-[#212121] text-center">For any amendments to your policy, please contact help@uoi.com.sg.</p>
          </div>
        </div>
      </div>
    );
  }

  // LIST VIEW
  return (
    <div className="min-h-screen w-full flex flex-col bg-white font-[Noto_Sans]">
      {/* NavBar */}
      <div className="w-full bg-white flex flex-row items-center justify-between px-[16px] py-[12px] z-10">
        <div className="flex flex-row items-center gap-[12px]">
          <button onClick={() => navigate('/dashboard')} className="cursor-pointer">
            <Menu width={24} height={24} />
          </button>
          <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" width={59} height={30} alt="UOI Logo" className="object-contain" />
        </div>
        <div className="relative">
          <Bell width={24} height={24} />
          <span className="absolute -top-[3px] -right-[3px] w-[8px] h-[8px] rounded-full bg-[#dc3545]"></span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide bg-white bg-[linear-gradient(to_bottom,_rgba(0,94,184,0.07)_0%,_rgba(92,85,235,0.07)_73%)] px-[16px] pt-[24px] pb-[24px] flex flex-col gap-[16px]">
        {/* Header row */}
        <div className="flex flex-row items-center justify-between gap-[16px]">
          <span className="text-[22px] font-bold leading-[26.4px] text-[#212121]">Policies</span>
          <button className="bg-[#005eb8] text-white text-[16px] font-[500] leading-[24px] px-[32px] py-[12px] rounded-[8px] cursor-pointer">
            Buy Policy
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-row gap-[12px]">
          <div className="flex-1 flex flex-row items-center justify-between px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000] cursor-pointer">
            <div className="flex flex-row items-center gap-[8px]">
              <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Policy:</span>
              <span className="text-[14px] leading-[21px] text-[#212121]">{policyFilter}</span>
            </div>
            <ChevronDown width={16} height={16} />
          </div>
          <div className="flex-1 flex flex-row items-center justify-between px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000] cursor-pointer">
            <div className="flex flex-row items-center gap-[8px]">
              <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Status:</span>
              <span className="text-[14px] leading-[21px] text-[#212121]">{statusFilter}</span>
            </div>
            <ChevronDown width={16} height={16} />
          </div>
        </div>

        {/* Travel Section */}
        <div className="flex flex-col bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden">
          <button
            onClick={() => setTravelExpanded(!travelExpanded)}
            className="flex flex-row items-center gap-[8px] px-[16px] py-[16px] cursor-pointer"
          >
            <div className="flex flex-row items-center gap-[8px] flex-1">
              <span className="text-[20px]">✈️</span>
              <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">Travel (3)</span>
            </div>
            {travelExpanded ? <ChevronUp width={24} height={24} /> : <ChevronDown width={24} height={24} />}
          </button>

          {travelExpanded && (
            <div className="flex flex-col gap-[16px] px-[12px] pb-[16px]">
              {/* Policy 1 - InsureTravel Annual */}
              <div className="flex flex-col bg-white rounded-[8px] border border-[#000000] p-[16px] gap-[24px]">
                <div className="flex flex-col gap-[16px]">
                  <div className="flex flex-col gap-[4px]">
                    <div className="flex flex-row items-center gap-[8px] flex-wrap">
                      <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">InsureTravel (Annual Trip)</span>
                      <span className="bg-[#e8f5e9] text-[#2e7d32] text-[11px] font-[500] px-[8px] py-[2px] rounded-full">In Force</span>
                    </div>
                    <span className="text-[14px] leading-[21px] text-[#212121]">Policy No: PNF320104124A23</span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-[16px] gap-y-[16px]">
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Insured Person(s)</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">Chris Wong</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Coverage Period</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">1/1/2026 - 31/12/2026</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Premium Amount</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">$265.20</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Premium Due Date</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">NA (Non-Renewal)</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Recurring Payment</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">No (Non-Renewal)</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Payment Method</span>
                      <div className="flex flex-row items-center gap-[8px]">
                        <div className="relative w-[34px] h-[24px]">
                          <div className="absolute left-0 top-[2px] w-[18px] h-[18px] rounded-full bg-[#eb001b] opacity-90"></div>
                          <div className="absolute left-[12px] top-[2px] w-[18px] h-[18px] rounded-full bg-[#f79e1b] opacity-90"></div>
                        </div>
                        <span className="text-[14px] leading-[21px] text-[#212121]">****1234</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-[12px]">
                  <button
                    onClick={() => {}}
                    className="w-full bg-[#005eb8] text-white text-[16px] font-[500] leading-[24px] py-[12px] px-[40px] rounded-[8px] text-center cursor-pointer"
                  >
                    Submit Claim
                  </button>
                  <button
                    onClick={() => setView('detail')}
                    className="w-full bg-white text-[#005eb8] text-[16px] font-[500] leading-[24px] py-[12px] px-[40px] rounded-[8px] text-center border border-[#005eb8] cursor-pointer"
                  >
                    View Policy
                  </button>
                </div>
              </div>

              {/* Policy 2 - UniTravel Single Expired */}
              <div className="flex flex-col bg-white rounded-[8px] border border-[#000000] p-[16px] gap-[24px]">
                <div className="flex flex-col gap-[16px]">
                  <div className="flex flex-col gap-[4px]">
                    <div className="flex flex-row items-center gap-[8px] flex-wrap">
                      <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">UniTravel (Single Trip)</span>
                      <span className="bg-[#fce4ec] text-[#c62828] text-[11px] font-[500] px-[8px] py-[2px] rounded-full">Expired</span>
                    </div>
                    <span className="text-[14px] leading-[21px] text-[#212121]">Policy No: PNF320104124A23</span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-[16px] gap-y-[16px]">
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Insured Person(s)</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">Chris Wong (Policyholder){"\n"}Jane Wong{"\n"}Joseph Wong{"\n"}Jennifer Wong</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Coverage Period</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">1/1/2026 - 31/12/2026</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Premium Amount</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">$265.20</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Premium Due Date</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">NA (Non-Renewal)</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Recurring Payment</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">No (Non-Renewal)</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Payment Method</span>
                      <div className="flex flex-row items-center gap-[8px]">
                        <div className="relative w-[34px] h-[24px]">
                          <div className="absolute left-0 top-[2px] w-[18px] h-[18px] rounded-full bg-[#eb001b] opacity-90"></div>
                          <div className="absolute left-[12px] top-[2px] w-[18px] h-[18px] rounded-full bg-[#f79e1b] opacity-90"></div>
                        </div>
                        <span className="text-[14px] leading-[21px] text-[#212121]">****1234</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-[12px]">
                  <button onClick={() => {}} className="w-full bg-[#005eb8] text-white text-[16px] font-[500] leading-[24px] py-[12px] px-[40px] rounded-[8px] text-center cursor-pointer">
                    Submit Claim
                  </button>
                  <button onClick={() => setView('detail')} className="w-full bg-white text-[#005eb8] text-[16px] font-[500] leading-[24px] py-[12px] px-[40px] rounded-[8px] text-center border border-[#005eb8] cursor-pointer">
                    View Policy
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Home Section */}
        <div className="flex flex-col bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden">
          <button
            onClick={() => setHomeExpanded(!homeExpanded)}
            className="flex flex-row items-center gap-[8px] px-[16px] py-[12px] cursor-pointer"
          >
            <div className="flex flex-row items-center gap-[8px] flex-1">
              <Home width={24} height={24} />
              <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">Home (1)</span>
            </div>
            {homeExpanded ? <ChevronUp width={24} height={24} /> : <ChevronDown width={24} height={24} />}
          </button>

          {homeExpanded && (
            <div className="flex flex-col gap-[16px] px-[12px] pb-[16px]">
              <div className="flex flex-col bg-white rounded-[8px] border border-[#000000] p-[16px] gap-[24px]">
                <div className="flex flex-col gap-[16px]">
                  <div className="flex flex-col gap-[4px]">
                    <div className="flex flex-row items-center gap-[8px] flex-wrap">
                      <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">UniHome</span>
                      <span className="bg-[#dcedff] text-[#0d6efd] text-[12px] font-[500] px-[8px] py-[2px] rounded-[12px]">Upcoming</span>
                    </div>
                    <span className="text-[14px] leading-[21px] text-[#212121]">Policy No: PNF320104124A23</span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-[16px] gap-y-[16px]">
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Insured Person(s)</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">Chris Wong</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Coverage Period</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">1/1/2026 - 31/12/2026</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Premium Amount</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">$265.20</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Premium Due Date</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">NA (Non-Renewal)</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Recurring Payment</span>
                      <span className="text-[14px] leading-[21px] text-[#212121]">No (Non-Renewal)</span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Payment Method</span>
                      <div className="flex flex-row items-center gap-[8px]">
                        <div className="relative w-[34px] h-[24px]">
                          <div className="absolute left-0 top-[2px] w-[18px] h-[18px] rounded-full bg-[#eb001b] opacity-90"></div>
                          <div className="absolute left-[12px] top-[2px] w-[18px] h-[18px] rounded-full bg-[#f79e1b] opacity-90"></div>
                        </div>
                        <span className="text-[14px] leading-[21px] text-[#212121]">****1234</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-[12px]">
                  <button onClick={() => {}} className="w-full bg-[#005eb8] text-white text-[16px] font-[500] leading-[24px] py-[12px] px-[40px] rounded-[8px] text-center cursor-pointer">
                    Submit Claim
                  </button>
                  <button onClick={() => setView('detail')} className="w-full bg-white text-[#005eb8] text-[16px] font-[500] leading-[24px] py-[12px] px-[40px] rounded-[8px] text-center border border-[#005eb8] cursor-pointer">
                    View Policy
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Motor Section */}
        <div className="flex flex-col bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden">
          <button
            onClick={() => setMotorExpanded(!motorExpanded)}
            className="flex flex-row items-center gap-[8px] px-[16px] py-[12px] cursor-pointer"
          >
            <div className="flex flex-row items-center gap-[8px] flex-1">
              <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">Motor (0)</span>
            </div>
            {motorExpanded ? <ChevronUp width={24} height={24} /> : <ChevronDown width={24} height={24} />}
          </button>
        </div>

        {/* Hospital Protection Section */}
        <div className="flex flex-col bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden">
          <button
            onClick={() => setHospitalExpanded(!hospitalExpanded)}
            className="flex flex-row items-center gap-[8px] px-[16px] py-[12px] cursor-pointer"
          >
            <div className="flex flex-row items-center gap-[8px] flex-1">
              <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">Hospital Protection (0)</span>
            </div>
            {hospitalExpanded ? <ChevronUp width={24} height={24} /> : <ChevronDown width={24} height={24} />}
          </button>
        </div>

        {/* Personal Accident Section */}
        <div className="flex flex-col bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden">
          <button
            onClick={() => setPersonalExpanded(!personalExpanded)}
            className="flex flex-row items-center gap-[8px] px-[16px] py-[12px] cursor-pointer"
          >
            <div className="flex flex-row items-center gap-[8px] flex-1">
              <User width={24} height={24} />
              <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">Personal Accident (0)</span>
            </div>
            {personalExpanded ? <ChevronUp width={24} height={24} /> : <ChevronDown width={24} height={24} />}
          </button>
        </div>
      </div>
    </div>
  );
}
