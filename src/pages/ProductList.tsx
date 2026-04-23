import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { DashboardService } from '../services/dashboardService';
import { UOITimeoutError, UOIUnavailableError } from '../api/uoi';

const PRODUCT_LABELS: Record<string, string> = {
  TR01: 'Travel',
  HM01: 'Home',
  MO01: 'Motor',
  DH01: 'Domestic Helper',
};

export default function ProductList() {
  const { productCode } = useParams<{ productCode: string }>();
  const navigate = useNavigate();
  const [items, setItems] = useState<Array<{ id: string; title: string; status?: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productCode) return;
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    DashboardService.listByProduct(productCode, ctrl.signal)
      .then((data: any) => {
        const arr = Array.isArray(data) ? data : [];
        setItems(arr);
      })
      .catch((e: any) => {
        if (e?.name === 'AbortError') return;
        if (e instanceof UOITimeoutError) setError('The service timed out. Please try again.');
        else if (e instanceof UOIUnavailableError) setError('The service is temporarily unavailable. Please try again shortly.');
        else setError('Something went wrong. Please try again.');
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [productCode]);

  const productLabel = productCode ? (PRODUCT_LABELS[productCode] ?? productCode) : 'Product';

  return (
    <div className="min-h-screen w-full flex flex-col bg-white font-[Noto_Sans]">
      {/* Header */}
      <div className="w-full bg-white flex flex-row items-center gap-[12px] px-[16px] py-[12px]">
        <button onClick={() => navigate('/dashboard')} className="cursor-pointer">
          <ArrowLeft width={24} height={24} />
        </button>
        <span className="text-[22px] font-bold leading-[26.4px] text-[#212121] flex-1">{productLabel} Policies</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide bg-white bg-[linear-gradient(to_bottom,_rgba(0,94,184,0.07)_0%,_rgba(92,85,235,0.07)_73%)] px-[16px] pt-[16px] pb-[24px] flex flex-col gap-[12px]">
        {error && (
          <div className="w-full bg-[#ffdfe2] rounded-[8px] px-[16px] py-[12px] flex flex-row items-center justify-between gap-[12px]">
            <span className="text-[14px] text-[#dc3545] flex-1">{error}</span>
            <button
              onClick={() => {
                const ctrl = new AbortController();
                setLoading(true);
                setError(null);
                DashboardService.listByProduct(productCode ?? '', ctrl.signal)
                  .then((data: any) => setItems(Array.isArray(data) ? data : []))
                  .catch(() => setError('Something went wrong. Please try again.'))
                  .finally(() => setLoading(false));
              }}
              className="text-[14px] font-[500] text-[#005eb8] cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {loading && !items.length && (
          <div className="flex flex-col gap-[12px]">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-[12px] p-[16px] h-[80px] animate-pulse shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]" />
            ))}
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-[48px] gap-[12px]">
            <span className="text-[16px] text-[#6e6e6e]">No {productLabel} policies found.</span>
            <button
              onClick={() => navigate('/policies')}
              className="bg-[#005eb8] text-white text-[14px] font-[500] px-[24px] py-[10px] rounded-[8px] cursor-pointer"
            >
              View All Policies
            </button>
          </div>
        )}

        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => navigate('/policies')}
            className="w-full flex flex-row items-center gap-[12px] bg-white rounded-[12px] p-[16px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer text-left"
          >
            <div className="flex flex-col gap-[4px] flex-1">
              <span className="text-[16px] font-[500] leading-[24px] text-[#212121]">{item.title}</span>
              {item.status && (
                <span
                  className={`text-[12px] font-[500] px-[8px] py-[2px] rounded-full w-fit ${
                    item.status === 'In Force' || item.status === 'Active'
                      ? 'bg-[#e8f5e9] text-[#2e7d32]'
                      : item.status === 'Expired' || item.status === 'Lapsed'
                      ? 'bg-[#fce4ec] text-[#c62828]'
                      : 'bg-[#fff8e1] text-[#e65100]'
                  }`}
                >
                  {item.status}
                </span>
              )}
            </div>
            <ChevronRight width={16} height={16} className="text-[#6e6e6e]" />
          </button>
        ))}
      </div>
    </div>
  );
}
