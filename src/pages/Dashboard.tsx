import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Menu, Bell, ArrowRight, Plane, Car, HelpCircle, Home,
  ShieldCheck, ChevronRight, ShieldX, X, Shield, File,
  Settings, LogOut, FileText, ShoppingCart
} from 'lucide-react';
import {
  DashboardService,
  type DashboardModel,
} from '../services/dashboardService';
import {
  UOITimeoutError,
  UOIUnavailableError,
} from '../api/uoi';

const BANNER_SLIDES = [
  'https://s3-alpha-sig.figma.com/img/b174/518e/b937b0d57f4c2d0945d9af6744ea37cb?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=IgUA6SYvFf2bjGgsXM9J5LdtV64i7P4flXUmwMMHKPU2p-1U2k5xNVoMDLJGb36~0R9fhLA3-R4J8Oa6ZcLqag1QpNk-HKKxxuU-CGLDPXJ2bCTGjAYI75AgmPGXwCbFnru0pQrP17-RGZWVmZztqjrrj0iyzMaGAQi~e3rOYgP~wEvKIk~GREpl6aAlwcSxDSPWAwZ2HudtFnl80kbsFHUXAwYD7eLzdB1NQekU82kBZTpg1MxSE~pEY11CYUeEZ84SO-hyRPP68HVlYDyWBWmAFvksSIFj7q4WsTeptzmtxQeWEv2o2YTErSwcjm4BaJC1BmcmX7hfIVbtkZtFbw__',
  'https://s3-alpha-sig.figma.com/img/b174/518e/b937b0d57f4c2d0945d9af6744ea37cb?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=IgUA6SYvFf2bjGgsXM9J5LdtV64i7P4flXUmwMMHKPU2p-1U2k5xNVoMDLJGb36~0R9fhLA3-R4J8Oa6ZcLqag1QpNk-HKKxxuU-CGLDPXJ2bCTGjAYI75AgmPGXwCbFnru0pQrP17-RGZWVmZztqjrrj0iyzMaGAQi~e3rOYgP~wEvKIk~GREpl6aAlwcSxDSPWAwZ2HudtFnl80kbsFHUXAwYD7eLzdB1NQekU82kBZTpg1MxSE~pEY11CYUeEZ84SO-hyRPP68HVlYDyWBWmAFvksSIFj7q4WsTeptzmtxQeWEv2o2YTErSwcjm4BaJC1BmcmX7hfIVbtkZtFbw__',
  'https://s3-alpha-sig.figma.com/img/b174/518e/b937b0d57f4c2d0945d9af6744ea37cb?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=IgUA6SYvFf2bjGgsXM9J5LdtV64i7P4flXUmwMMHKPU2p-1U2k5xNVoMDLJGb36~0R9fhLA3-R4J8Oa6ZcLqag1QpNk-HKKxxuU-CGLDPXJ2bCTGjAYI75AgmPGXwCbFnru0pQrP17-RGZWVmZztqjrrj0iyzMaGAQi~e3rOYgP~wEvKIk~GREpl6aAlwcSxDSPWAwZ2HudtFnl80kbsFHUXAwYD7eLzdB1NQekU82kBZTpg1MxSE~pEY11CYUeEZ84SO-hyRPP68HVlYDyWBWmAFvksSIFj7q4WsTeptzmtxQeWEv2o2YTErSwcjm4BaJC1BmcmX7hfIVbtkZtFbw__',
];

const REWARD_CARDS = [
  {
    image: 'https://s3-alpha-sig.figma.com/img/3ccc/e6dc/76312628f87fe4b2face85c5785f97c9?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=GhaZPejTzke73Bac0TcIa9Ka8QfE1svJkJKAmX9vBmxuxClyX5GI605d2rWLR02X70oJAWg~aalQBukfGG7TAupVf84tGtC8uA3mFFdtu~CpDDoZ5Mds6AJuHjxSvF-aAU2s7q9cTSrC7J-hZ9Lud0ik~M9Kpl7AGE1nll7LSB0tXKhuyDrgHoQ0POfuhs766Iv7Bf6dFmdIQXNB0fDua5xyOuI7jUYQu3LyrFBt8--0QBFEi9TMQpLiszMlxmo2MYx7TnEVa7aAalfEuO81Uc9UoOQDZuS3jxs1umlWslzCFI32G7Z5NDCj5UhTMnQSRhIxjPOtQ9S6PftVMJW03g__',
    logo: 'https://s3-alpha-sig.figma.com/img/86bf/5a50/b8f3a3749921a7a5868d0591a840460d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=roDYZCuP6L95dqOCJWUcchZ3j2HP8gd~x9MbTBJCHBULbSAd3GRACaGNZVY5f2SBbAQ5~gPFsFBMqRfz~Wmpxl7Zza0ZpLgIX5D-zdEe1BVX7EPzQXCMs26Afyrz1A-k0-TDwjDGZZsfftsUINAIE~iOkoXjGMtgScU6xOOTHNW~JL6Ip4AgOGfElYKGOeHY--5sMXi6qw~KPrMS8JG~FYUqwiIZlSpEeul~A~FGVIiHHqBOi~ZO-i0OUtklAkZsjLb3iBV~NtHCeWGa6G4zy2x6cPzDyTRqHozLZSh05vQYxseV-o361MFESUfScUeQMPNGr5tIyjDkLY-BvqOaSA__',
    title: '10% off KITH by Casa Products',
    desc: 'Enter promo code UOIKITH10 at checkout on www.kith.sg to enjoy the offer.',
    btn: 'Shop Now',
  },
  {
    image: 'https://s3-alpha-sig.figma.com/img/85ca/0b3b/5576e86be97d861823edf673af1c11f8?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=a6Q-4PS8zNmSpAlOSoIJckd-Mt0qPamBFfQwVawVB17k1R2k9ZcuGq~PaW-ZT2ay39Qh8WjdKmxuuBYNPbv5lOgShBkXaAcv3ruXC9eMwKH9PX9v3fCc5~zoDXLOYJqxtDA5bhwtsvSPYkBzux3Zfy~SMuQp2xHuTup6mt6YBAU1v0fsvO~oTQz0m4ZSCJauehADpfMW1t~SGV9iRdMU9FyYMBzG6FSD0sQwyGelAAtRYF036ATKHMGRAGK-pCF1cZ51tzAsQ8QNn6bRnPHXXqc1inCVU4sS6iajgHw0dF1~ZtExq32bAJ-BvfBu3EMwZhHmbuih0NRGLGfmCXciyw__',
    logo: 'https://s3-alpha-sig.figma.com/img/0a97/bee0/ba771711c17f9b573620e9c39ee75371?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=AaIqBKwZJBxD-AYIr1D7d-Z-tU9A4QIBUyszzsTsVZizP~YcsLXaaYNg7RPa9KLFNbjlb6o1dlvRj4xnQvG8VIKpThOeQx1BpwcAA6dnnXi0Fy82kW4OkQPf4vdo8UU01vpg50tFd85zpcPGfYitrrXI7qRctA0f0cGceOhaYnBVVrLP2ALIEMUQ8otnv7v6hkXG7O~wtmP982yugkwlmjf0eSf155azufB4AmbUPrl8q1Jd6XRkHBCXFNmg03L7jtWSwFvpFl4gk2rNCoyQHU50~aWwtJmn0WqoGC-SyEjL6AMcU6FbN-OGFnwCFjfeKR76n2hGjcKMRC2-r0phng__',
    title: '10% off Cat & the Fiddle Cakes',
    desc: 'Enter promo code UOICATFIDDLE10 at checkout on www.catandthefiddle.',
    btn: 'Shop Now',
  },
  {
    image: 'https://s3-alpha-sig.figma.com/img/8287/f018/93dadb02e8922d16e90a39a645f04366?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=FvBJcOyMPYJHiTC4X9l8Vkx13O3GdrJe7wpaabFamd~EcJzIoVR3jvqG2QnO98WXacHJpRnCEAR9wgS5aRkeBPplVEFH9F6t2AS56pHoZxV498Os0MDS0UrLQaG-4rGLR7p2LOOQ4EEXMvv09A6st8XqSQMUGZSuV1J8vH27mPhK6-udbegy~TWKGmOZ7VDiVZgGVt9isDg7u5LTihrUGxbcKtABoSkFE0CaO36TjvHaRRwbgMesxCzovYOA~~utbTHg1RZiBZqTUFxDDUgxybvkMNkYLCoH9~uQGrAS~8fPPx-ljm8iDmFwEdLR-L0rzG-u-lR9g0HBGraZdeAajA__',
    logo: 'https://s3-alpha-sig.figma.com/img/3aa6/8189/82dafd597dffb5e00a3a6d89d162beec?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=TOw1O9cQBy-MGUjIPJVPwkDsmgJIL4PN5crLB9WM5I73zJiYN1UpUItZE1A6iz9GEBi-E6tJjUDsrH4nAjaRlDbhKLQ7lENfpvExbfAW6nlRTMUyJscu5BqxVgmO1bSq1xhwnJqwxKZSWwKspmbPRjudGhOnEL3qq4YTvu9CygBP~P8nUDXRTFj2a0LBGNoig~VmfFFxZzTVpkgAP0SqKBi4cI-fKJQOspOmYGSqozxVqXI66MvEFy4~dbIoCUOV68OvGqYh4yoploGPlWvii7by00kY6JHa3c~PaAWEMihmm2S9InzyDdfq7y0~-zJqdGjbe-qHdeqW-Iq6-kRMEg__',
    title: '$5 Credit Reward for HEYMAX New User Sign Up ',
    desc: 'Enter promo code UOIHEYMAX5 during registration to enjoy $5 credit.',
    btn: 'Sign Up',
  },
];

const COVERAGE_TABS = ['Travel', 'Motor', 'Helper', 'Home', 'Hospital Prot', 'Personal Accident'];

export default function Dashboard() {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  const [model, setModel] = useState<DashboardModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    DashboardService.getSummary(ctrl.signal)
      .then((m) => setModel(m))
      .catch((e) => {
        if (e?.name === 'AbortError') return;
        if (e instanceof UOITimeoutError) setError('The service timed out. Please try again.');
        else if (e instanceof UOIUnavailableError) setError('The service is temporarily unavailable. Please try again shortly.');
        else setError('Something went wrong. Please try again.');
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, []);

  const handleRefresh = () => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    DashboardService.refreshSummary(ctrl.signal)
      .then(setModel)
      .catch(() => setError('Something went wrong. Please try again.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const t = setInterval(() => setCurrentSlide((p) => (p + 1) % BANNER_SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);

  const greetingText = model ? `${model.greeting}, ${model.userName}` : 'Good evening, Chris';

  return (
    <div className="min-h-screen w-full flex flex-col bg-white font-[Noto_Sans] overflow-hidden relative">
      {/* NavBar */}
      <div className="w-full bg-white flex flex-row items-center justify-between px-[16px] py-[12px] z-30 relative">
        <div className="flex flex-row items-center gap-[12px]">
          <button onClick={() => setDrawerOpen(true)} className="cursor-pointer">
            {drawerOpen ? <X width={24} height={24} /> : <Menu width={24} height={24} />}
          </button>
          <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" width={59} height={30} alt="UOI Logo" className="object-contain" />
        </div>
        <div className="relative">
          <Bell width={24} height={24} />
          <span className="absolute -top-[3px] -right-[3px] w-[8px] h-[8px] rounded-full bg-[#dc3545]"></span>
        </div>
      </div>

      {/* Main scrollable content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {/* Gradient background content */}
        <div className="w-full bg-white bg-[linear-gradient(to_bottom,_rgba(0,94,184,0.07)_0%,_rgba(92,85,235,0.07)_73%)] px-[16px] pt-[24px] pb-[24px] flex flex-col gap-[24px]">

          {/* Error banner */}
          {error && (
            <div className="w-full bg-[#ffdfe2] rounded-[8px] px-[16px] py-[12px] flex flex-row items-center justify-between gap-[12px]">
              <span className="text-[14px] text-[#dc3545] flex-1">{error}</span>
              <button onClick={handleRefresh} className="text-[14px] font-[500] text-[#005eb8] cursor-pointer">Retry</button>
            </div>
          )}

          {/* Greeting + Banner */}
          <div className="flex flex-col gap-[12px]">
            <div className="flex flex-col gap-[4px]">
              <p className="text-[28px] font-bold leading-[33.6px] text-[#212121]">
                {loading && !model ? 'Good evening, Chris 👋' : `${greetingText} 👋`}
              </p>
              <p className="text-[14px] leading-[21px] text-[#6e6e6e]">Here's an overview of your insurance policies and recent activities</p>
            </div>

            {/* Banner Carousel */}
            <div className="relative w-full rounded-[8px] overflow-hidden" style={{height: '200px'}}>
              <img
                src={BANNER_SLIDES[currentSlide]}
                alt="Marketing Banner"
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              {/* Dots */}
              <div className="absolute bottom-[10px] left-1/2 -translate-x-1/2 flex gap-[6px]">
                {BANNER_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`rounded-full transition-all ${
                      i === currentSlide ? 'w-[8px] h-[8px] bg-white' : 'w-[6px] h-[6px] bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col gap-[16px]">
            <p className="text-[16px] font-bold leading-[24px] text-[#212121]">Quick Actions</p>
            <div className="flex flex-row gap-[12px]">
              {/* Submit Claim */}
              <button
                onClick={() => navigate('/policies')}
                className="flex-1 bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[12px] flex flex-col items-center justify-center gap-[8px] cursor-pointer"
              >
                <div className="w-[32px] h-[32px] rounded-full bg-[#f5f5f5] flex items-center justify-center">
                  <FileText width={18} height={18} className="text-[#212121]" />
                </div>
                <p className="text-[14px] font-[500] leading-[21px] text-[#212121] text-center">Submit Claim</p>
              </button>
              {/* Buy New Policy */}
              <button
                onClick={() => {}}
                className="flex-1 bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[12px] flex flex-col items-center justify-center gap-[8px] cursor-pointer"
              >
                <div className="w-[32px] h-[32px] rounded-full bg-white bg-[linear-gradient(to_right,_rgba(0,94,184,0.10)_1%,_rgba(92,85,235,0.10)_100%)] flex items-center justify-center">
                  <ShoppingCart width={16} height={16} className="text-[#212121]" />
                </div>
                <p className="text-[14px] font-[500] leading-[21px] text-[#212121] text-center">Buy New Policy</p>
              </button>
              {/* Help & Support */}
              <button
                onClick={() => {}}
                className="flex-1 bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[12px] flex flex-col items-center justify-center gap-[8px] cursor-pointer"
              >
                <div className="w-[32px] h-[32px] rounded-full bg-white bg-[linear-gradient(to_right,_rgba(0,94,184,0.10)_1%,_rgba(92,85,235,0.10)_100%)] flex items-center justify-center">
                  <HelpCircle width={16} height={16} className="text-[#212121]" />
                </div>
                <p className="text-[14px] font-[500] leading-[21px] text-[#212121] text-center">Help & Support</p>
              </button>
            </div>
          </div>

          {/* Your Coverage */}
          <div className="flex flex-col gap-[12px]">
            <div className="flex flex-row items-center gap-[16px]">
              <div className="flex flex-row items-center gap-[4px] flex-1">
                <p className="text-[16px] font-bold leading-[24px] text-[#212121]">Your Coverage</p>
                <p className="text-[16px] leading-[24px] text-[#6e6e6e]">(5)</p>
              </div>
              <button
                onClick={() => navigate('/policies')}
                className="flex flex-row items-center gap-[4px] cursor-pointer"
              >
                <span className="text-[14px] font-[500] text-[#0d6efd]">View All</span>
                <ArrowRight width={16} height={16} className="text-[#0d6efd]" />
              </button>
            </div>

            {/* Coverage Tabs */}
            <div className="flex flex-col gap-[16px]">
              {/* Tab bar */}
              <div className="flex flex-row overflow-x-auto scrollbar-hide border-b border-[#000000]">
                {COVERAGE_TABS.map((tab, i) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(i)}
                    className={`shrink-0 px-[12px] py-[12px] text-[14px] leading-[21px] text-center cursor-pointer whitespace-nowrap ${
                      i === 0 ? 'text-[#005eb8] border-b-[2px] border-[#005eb8]' : 'text-[#212121]'
                    }`}
                  >
                    {tab === 'Travel' ? '✈️ Travel' : tab === 'Motor' ? '🚗 Motor' : tab === 'Helper' ? '❓ Helper' : tab === 'Home' ? '🏠 Home' : tab}
                  </button>
                ))}
              </div>

              {/* Coverage Card */}
              <div className="flex flex-col rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden">
                {/* Card Header */}
                <div className="bg-white rounded-tl-[8px] rounded-tr-[8px] px-[16px] py-[12px] border-b border-[#000000] flex flex-row items-center gap-[8px]">
                  <div className="flex flex-row items-center gap-[8px] flex-1">
                    <Plane width={24} height={24} />
                    <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">Travel</span>
                  </div>
                  <span className="bg-[#005eb8] text-white text-[10px] font-bold px-[10px] py-[3px] rounded-full uppercase tracking-wide">COVERED</span>
                </div>

                {/* Card Body */}
                <div className="bg-white rounded-bl-[8px] rounded-br-[8px] p-[12px] flex flex-col gap-[16px]">
                  {/* Repurchase Nudge */}
                  <div className="flex flex-row items-center gap-[12px] px-[12px] py-[8px] bg-white bg-[linear-gradient(to_bottom,_rgba(0,94,184,0.07)_0%,_rgba(92,85,235,0.07)_73%)] rounded-[8px] border border-[#000000]">
                    <div className="flex-1">
                      <span className="text-[14px] font-[500] leading-[21px] bg-gradient-to-r from-[#005eb8] to-[#5c55eb] bg-clip-text text-transparent">
                        New trip? Get covered in 2 mins.
                      </span>
                    </div>
                    <button className="bg-[#005eb8] text-white text-[14px] font-[500] leading-[21px] px-[16px] py-[8px] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer">
                      Buy Now
                    </button>
                  </div>

                  {/* Policy items */}
                  {loading && !model ? (
                    <div className="flex flex-col gap-[12px]">
                      {[1,2,3].map(i => (
                        <div key={i} className="bg-[#f9f9f9] rounded-[12px] p-[12px] h-[73px] animate-pulse" />
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col gap-[12px]">
                      <button
                        onClick={() => navigate('/policies')}
                        className="flex flex-row items-center gap-[4px] bg-[#f9f9f9] rounded-[12px] p-[12px] cursor-pointer text-left"
                      >
                        <div className="flex flex-col gap-[4px] flex-1">
                          <div className="flex flex-row items-center gap-[8px]">
                            <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">InsureTravel (Annual Trip)</span>
                            <ShieldCheck width={16} height={16} className="text-[#28a745] shrink-0" />
                          </div>
                          <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Policy No: PNF320104124A23</span>
                        </div>
                        <ChevronRight width={16} height={16} />
                      </button>
                      <button
                        onClick={() => navigate('/policies')}
                        className="flex flex-row items-center gap-[4px] bg-[#f9f9f9] rounded-[12px] p-[12px] cursor-pointer text-left"
                      >
                        <div className="flex flex-col gap-[4px] flex-1">
                          <div className="flex flex-row items-center gap-[8px]">
                            <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">UniTravel (Single Trip)</span>
                            <ShieldX width={16} height={16} className="text-[#dc3545] shrink-0" />
                          </div>
                          <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Policy No: PNF320104124A23</span>
                        </div>
                        <ChevronRight width={16} height={16} />
                      </button>
                      <button
                        onClick={() => navigate('/policies')}
                        className="flex flex-row items-center gap-[4px] bg-[#f9f9f9] rounded-[12px] p-[12px] cursor-pointer text-left"
                      >
                        <div className="flex flex-col gap-[4px] flex-1">
                          <div className="flex flex-row items-center gap-[8px]">
                            <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">UniTravel (Single Trip)</span>
                            <ShieldCheck width={16} height={16} className="text-[#28a745] shrink-0" />
                          </div>
                          <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Policy No: PNF320104124A23</span>
                        </div>
                        <ChevronRight width={16} height={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Rewards */}
          <div className="flex flex-col gap-[16px]">
            <div className="flex flex-row items-center gap-[16px]">
              <div className="flex flex-row items-center gap-[4px] flex-1">
                <p className="text-[16px] font-bold leading-[24px] text-[#212121]">Rewards</p>
              </div>
              <button className="flex flex-row items-center gap-[4px] cursor-pointer">
                <span className="text-[14px] font-[500] text-[#0d6efd]">View All</span>
                <ArrowRight width={16} height={16} className="text-[#0d6efd]" />
              </button>
            </div>

            {/* Rewards horizontal scroll */}
            <div className="flex flex-row gap-[20px] overflow-x-auto scrollbar-hide pb-[4px]">
              {REWARD_CARDS.map((card, idx) => (
                <div key={idx} className="shrink-0 w-[240px] flex flex-col shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] rounded-[8px] overflow-hidden relative">
                  <div className="relative">
                    <img src={card.image} alt={card.title} className="w-[240px] h-[135px] object-cover rounded-tl-[8px] rounded-tr-[8px]" />
                    <img src={card.logo} alt="logo" className="absolute top-[8px] left-[8px] w-[36px] h-[36px] rounded-full object-cover" />
                  </div>
                  <div className="bg-white rounded-bl-[8px] rounded-br-[8px] p-[12px] flex flex-col gap-[16px] flex-1">
                    <div className="flex flex-col gap-[8px] flex-1">
                      <p className="text-[16px] font-[500] leading-[24px] text-[#212121]">{card.title}</p>
                      <p className="text-[14px] leading-[21px] text-[#6e6e6e]">{card.desc}</p>
                    </div>
                    <button className="w-full bg-[#005eb8] text-white text-[16px] font-[500] leading-[24px] py-[12px] px-[40px] rounded-[8px] text-center cursor-pointer">
                      {card.btn}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Drawer Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setDrawerOpen(false)}
        >
          {/* Dark overlay on right side */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Drawer panel */}
          <div
            className="absolute top-0 left-0 w-[260px] h-full bg-white flex flex-col z-50"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer NavBar */}
            <div className="flex flex-row items-center justify-between px-[16px] py-[12px]">
              <div className="flex flex-row items-center gap-[12px]">
                <button onClick={() => setDrawerOpen(false)} className="cursor-pointer">
                  <X width={24} height={24} />
                </button>
                <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" width={59} height={30} alt="UOI Logo" className="object-contain" />
              </div>
              <div className="relative">
                <Bell width={24} height={24} />
                <span className="absolute -top-[3px] -right-[3px] w-[8px] h-[8px] rounded-full bg-[#dc3545]"></span>
              </div>
            </div>

            {/* Nav items */}
            <div className="flex-1 flex flex-col px-[12px] py-[16px] gap-[24px] overflow-y-auto">
              <div className="flex flex-col gap-[16px]">
                {/* Dashboard - active */}
                <button
                  onClick={() => { setDrawerOpen(false); navigate('/dashboard'); }}
                  className="flex flex-row items-center gap-[16px] px-[16px] py-[10px] rounded-[8px] bg-[linear-gradient(to_bottom,_rgba(0,94,184,0.10)_0%,_rgba(92,85,235,0.10)_100%)] cursor-pointer"
                >
                  <Home width={28} height={28} className="text-[#005eb8]" />
                  <span className="text-[16px] font-[500] leading-[24px] text-[#005eb8]">Dashboard</span>
                </button>
                {/* Policies */}
                <button
                  onClick={() => { setDrawerOpen(false); navigate('/policies'); }}
                  className="flex flex-row items-center gap-[16px] px-[16px] py-[10px] rounded-[8px] bg-white cursor-pointer"
                >
                  <Shield width={28} height={28} className="text-[#6e6e6e]" />
                  <span className="text-[16px] leading-[24px] text-[#212121]">Policies</span>
                </button>
                {/* Claims */}
                <button
                  onClick={() => { setDrawerOpen(false); }}
                  className="flex flex-row items-center gap-[16px] px-[16px] py-[10px] rounded-[8px] bg-white cursor-pointer"
                >
                  <File width={28} height={28} className="text-[#6e6e6e]" />
                  <span className="text-[16px] leading-[24px] text-[#212121]">Claims</span>
                </button>
                {/* Rewards */}
                <button
                  onClick={() => { setDrawerOpen(false); }}
                  className="flex flex-row items-center gap-[16px] px-[16px] py-[10px] rounded-[8px] bg-white cursor-pointer"
                >
                  <Settings width={28} height={28} className="text-[#6e6e6e]" />
                  <span className="text-[16px] leading-[24px] text-[#212121]">Rewards</span>
                </button>
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-[#e0e0e0]" />

              {/* Secondary links */}
              <div className="flex flex-col gap-[24px] px-[16px]">
                <button onClick={() => setDrawerOpen(false)} className="text-[14px] leading-[21px] text-[#212121] text-left cursor-pointer">Manage Account</button>
                <button onClick={() => setDrawerOpen(false)} className="text-[14px] leading-[21px] text-[#212121] text-left cursor-pointer">Help & Support</button>
                <button onClick={() => setDrawerOpen(false)} className="text-[14px] leading-[21px] text-[#212121] text-left cursor-pointer">Privacy Policy</button>
              </div>
            </div>

            {/* User footer */}
            <div className="flex flex-row items-center gap-[12px] px-[16px] py-[8px] border-t border-[#e0e0e0]">
              <div className="flex flex-row items-center gap-[12px] flex-1">
                <div className="w-[32px] h-[32px] rounded-full bg-[#b3d1ff] flex items-center justify-center">
                  <span className="text-[14px] font-[500] leading-[21px] text-[#212121]">CW</span>
                </div>
                <span className="text-[14px] leading-[21px] text-[#212121]">Chris Wong</span>
              </div>
              <button onClick={() => setDrawerOpen(false)} className="cursor-pointer">
                <LogOut width={24} height={24} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
