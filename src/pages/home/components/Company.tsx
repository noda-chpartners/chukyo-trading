import { companyInfo } from "@/mocks/home";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Company() {
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimation();
  const { ref: rightRef, isVisible: rightVisible } = useScrollAnimation();
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();

  return (
    <section id="company" className="relative py-20 md:py-28 bg-background-100">
      <div className="w-full px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div
            ref={titleRef}
            className={`text-center mb-12 md:mb-16 transition-all duration-700 ${
              titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="flex items-center justify-center gap-4 md:gap-8 text-2xl md:text-4xl lg:text-5xl font-black font-heading text-foreground-50">
              <span className="w-16 md:w-52 h-px bg-gradient-to-l from-primary-500 to-transparent" />
              会社概要
              <span className="w-16 md:w-52 h-px bg-gradient-to-r from-primary-500 to-transparent" />
            </h2>
            <p className="text-primary-400 text-sm">COMPANY PROFILE</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div
              ref={leftRef}
              className={`bg-background-200 border border-background-300/30 rounded-xl p-6 md:p-8 lg:p-10 transition-all duration-700 ${
                leftVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
              }`}
            >
              <div className="space-y-6">
                <div className="border-b border-background-300/30 pb-6">
                  <h3 className="text-foreground-500 text-sm font-medium mb-2">会社名</h3>
                  <p className="text-foreground-50 text-lg font-bold">{companyInfo.name}</p>
                  <p className="text-foreground-600 text-sm">{companyInfo.englishName}</p>
                </div>

                <div className="border-b border-background-300/30 pb-6">
                  <h3 className="text-foreground-500 text-sm font-medium mb-2">所在地</h3>
                  <p className="text-foreground-50 text-base">{companyInfo.address}</p>
                  <p className="text-foreground-600 text-sm mt-1">
                    <i className="ri-train-line mr-1"></i>
                    {companyInfo.station}
                  </p>
                </div>

                <div className="border-b border-background-300/30 pb-6">
                  <h3 className="text-foreground-500 text-sm font-medium mb-2">電話番号</h3>
                  <a
                    href={`tel:${companyInfo.phone}`}
                    className="text-primary-400 text-lg font-bold hover:text-primary-300 transition-colors"
                  >
                    <i className="ri-phone-line mr-2"></i>
                    {companyInfo.phone}
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-foreground-500 text-sm font-medium mb-2">営業時間</h3>
                    <p className="text-foreground-50 text-base font-bold">{companyInfo.hours}</p>
                  </div>
                  <div>
                    <h3 className="text-foreground-500 text-sm font-medium mb-2">定休日</h3>
                    <p className="text-foreground-50 text-base font-bold">{companyInfo.holiday}</p>
                  </div>
                </div>
              </div>
            </div>

            <div
              ref={rightRef}
              className={`space-y-6 transition-all duration-700 ${
                rightVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
              }`}
            >
              <div className="bg-background-200 border border-background-300/30 rounded-xl p-6 md:p-8">
                <h3 className="text-foreground-50 text-xl font-bold mb-4">代表メッセージ</h3>
                <p className="text-foreground-400 text-sm md:text-base leading-relaxed">
                  {companyInfo.description}
                </p>
                <div className="mt-6 pt-6 border-t border-background-300/30">
                  <p className="text-foreground-500 text-sm font-bold">
                    {companyInfo.representative}
                  </p>
                </div>
              </div>

              <div className="bg-primary-500/10 border border-primary-500/20 rounded-xl p-6 md:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center">
                    <i className="ri-customer-service-2-line text-background-50 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-foreground-50 text-lg font-bold">24時間受付中</h3>
                    <p className="text-foreground-600 text-sm">いつでもお気軽にご連絡ください</p>
                  </div>
                </div>
                <p className="text-foreground-500 text-sm leading-relaxed">
                  お客様のご都合に合わせて対応いたします。深夜・早朝でもご相談可能です。
                  まずはお気軽にお問い合わせください。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}