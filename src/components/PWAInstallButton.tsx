import React, { useEffect, useState } from 'react';
import { MonitorDown, PlusSquare, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowIOSGuide(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIOSGuide]);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  const handleClick = () => {
    if (isInstallable) {
      void install();
      return;
    }
    if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Cài ứng dụng lên máy"
        title="Cài ứng dụng lên máy"
        className="flex items-center justify-center w-10 h-10 rounded-full text-[#52525B] hover:text-[#111111] hover:bg-[#F4F4F5] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111]"
      >
        <MonitorDown className="w-[19px] h-[19px]" strokeWidth={1.9} />
      </button>

      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-pwa-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/35 p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-[360px] rounded-2xl bg-white border border-[#E4E4E7] p-5 text-[#111111]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 id="ios-pwa-title" className="text-[16px] font-semibold tracking-tight">
                Cài Cydia lên màn hình chính
              </h2>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Đóng hướng dẫn"
                className="flex items-center justify-center w-9 h-9 rounded-full text-[#52525B] hover:text-[#111111] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>

            <ol className="space-y-3 text-[14px] text-[#3F3F46] leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#F4F4F5] text-[#111111] shrink-0">
                  <Share className="w-3.5 h-3.5" strokeWidth={2} />
                </span>
                <span>
                  Nhấn nút <strong className="font-semibold text-[#111111]">Chia sẻ</strong> trên
                  thanh công cụ Safari.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#F4F4F5] text-[#111111] shrink-0">
                  <PlusSquare className="w-3.5 h-3.5" strokeWidth={2} />
                </span>
                <span>
                  Chọn{' '}
                  <strong className="font-semibold text-[#111111]">Thêm vào MH chính</strong> để mở
                  như ứng dụng độc lập.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full h-10 rounded-xl bg-[#111111] text-white text-[14px] font-medium hover:bg-[#27272A] transition-colors cursor-pointer"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      )}
    </>
  );
}
