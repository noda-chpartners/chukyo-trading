import { companyInfo } from "@/mocks/home";

export default function Footer() {
  return (
    <footer className="bg-background-50 border-t border-background-300/30">
      <div className="w-full px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
            <div>
              <h4 className="text-primary-400 font-bold text-sm mb-4">買取サービス</h4>
              <div className="w-8 h-0.5 bg-primary-500/50 mb-4 rounded-full"></div>
              <ul className="space-y-3">
                <li>
                  <a href="#services" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    車両買取
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    重機・機械買取
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    出張査定
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    無料見積もり
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary-400 font-bold text-sm mb-4">販売サービス</h4>
              <div className="w-8 h-0.5 bg-primary-500/50 mb-4 rounded-full"></div>
              <ul className="space-y-3">
                <li>
                  <a href="#services" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    オークション代行
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    輸出サポート
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    業者間取引
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    コンテナ輸出
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary-400 font-bold text-sm mb-4">会社情報</h4>
              <div className="w-8 h-0.5 bg-primary-500/50 mb-4 rounded-full"></div>
              <ul className="space-y-3">
                <li>
                  <a href="#company" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    会社概要
                  </a>
                </li>
                <li>
                  <a href="#company" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    アクセス
                  </a>
                </li>
                <li>
                  <a href="#reasons" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    選ばれる理由
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary-400 font-bold text-sm mb-4">お問い合わせ</h4>
              <div className="w-8 h-0.5 bg-primary-500/50 mb-4 rounded-full"></div>
              <ul className="space-y-3">
                <li>
                  <a href="#contact" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    メールでのお問い合わせ
                  </a>
                </li>
                <li>
                  <a href={`tel:${companyInfo.phone}`} className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    電話でのお問い合わせ
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-foreground-500 hover:text-foreground-300 text-sm transition-colors">
                    LINEで簡単相談
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background-300/30 pt-8 md:pt-12">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
              <div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-foreground-50 text-2xl md:text-3xl font-black">
                    中京トレーディング
                  </span>
                  <span className="text-primary-400 text-lg font-light">株式会社</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-0.5 bg-primary-500 rounded-full"></div>
                  <p className="text-foreground-600 text-sm">{companyInfo.address}</p>
                </div>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-4">
                <div className="flex items-center gap-4">
                  <a
                    href={`tel:${companyInfo.phone}`}
                    className="w-10 h-10 rounded-full bg-background-200 border border-background-300/50 flex items-center justify-center text-primary-400 hover:bg-primary-500 hover:text-background-50 transition-all duration-200"
                    aria-label="電話"
                  >
                    <i className="ri-phone-line"></i>
                  </a>
                  <a
                    href="#contact"
                    className="w-10 h-10 rounded-full bg-background-200 border border-background-300/50 flex items-center justify-center text-primary-400 hover:bg-primary-500 hover:text-background-50 transition-all duration-200"
                    aria-label="メール"
                  >
                    <i className="ri-mail-line"></i>
                  </a>
                  <a
                    href="#contact"
                    className="w-10 h-10 rounded-full bg-background-200 border border-background-300/50 flex items-center justify-center text-primary-400 hover:bg-primary-500 hover:text-background-50 transition-all duration-200"
                    aria-label="LINE"
                  >
                    <i className="ri-chat-1-line"></i>
                  </a>
                </div>
                <p className="text-foreground-700 text-xs">
                  &copy; 2026 {companyInfo.name} All Rights Reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}