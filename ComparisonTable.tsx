import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const ComparisonTable: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          健保 vs 自費物理治療
        </h2>
        <p className="text-lg text-slate-600">
          為什麼需要選擇自費治療？一分鐘看懂兩者差異。
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl shadow-xl border border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-3">
          
          {/* Header Column (Hidden on mobile, merged into cards) */}
          <div className="hidden md:block col-span-1 md:col-span-3 bg-slate-50 border-b border-slate-200">
            <div className="grid grid-cols-3">
              <div className="p-4 font-bold text-slate-500 text-center">比較項目</div>
              <div className="p-4 font-bold text-slate-700 text-center bg-white">健保物理治療 (NHI)</div>
              <div className="p-4 font-bold text-primary-700 text-center bg-primary-50">自費物理治療 (Self-pay)</div>
            </div>
          </div>

          {/* Data Rows */}
          {[
            {
              title: "單一病症花費",
              nhi: {
                main: "6000~8000 元起",
                sub: "易難根治，反覆治療花費不斷。包含掛號費與交通。",
                bad: true
              },
              self: {
                main: "約 10000~20000 元 / 6~10 次",
                sub: "中等症狀約 6-10 次，一週一次。雖然單次高，但總次數少。",
                good: true
              }
            },
            {
              title: "治療核心",
              nhi: {
                main: "初階儀器治療為主",
                sub: "電療、熱療、牽引 (被動治療)",
                bad: true
              },
              self: {
                main: "涵蓋徒手、運動與高階儀器",
                sub: "徒手治療、動作矯正、阻力訓練、聚焦式震波、高能量雷射 (主動+被動)",
                good: true
              }
            },
            {
              title: "時間成本",
              nhi: {
                main: "80~100 小時",
                sub: "幾乎每天復健，加上排隊候診時間。",
                bad: true
              },
              self: {
                main: "6~10 小時",
                sub: "一週一次，可提前預約，大幅節省寶貴時間。",
                good: true
              }
            },
            {
              title: "治療模式",
              nhi: {
                main: "一對多",
                sub: "一位治療師同時顧多位病人，無法專注。",
                bad: true
              },
              self: {
                main: "一對一",
                sub: "專屬治療師全程陪同與治療，隨時調整。",
                good: true
              }
            },
            {
              title: "問題評估",
              nhi: {
                main: "針對疼痛部位暫時緩解",
                sub: "痛哪裡醫哪裡，較少尋找源頭。",
              },
              self: {
                main: "全身性評估",
                sub: "尋找疼痛發生的根源，並針對根源治療。",
                good: true
              }
            },
            {
              title: "隱藏風險",
              nhi: {
                main: "身體代償、反覆慢性傷病",
                sub: "沒治療好，導致運動表現下降。",
                bad: true
              },
              self: {
                main: "有效解決根本問題",
                sub: "降低再次受傷風險，提升運動表現。",
                good: true
              }
            }
          ].map((row, idx) => (
            <React.Fragment key={idx}>
              {/* Mobile Card Header */}
              <div className="md:hidden col-span-1 bg-slate-100 p-3 font-bold text-center border-t border-slate-200 mt-4 first:mt-0">
                {row.title}
              </div>

              {/* Desktop Header Label */}
              <div className="hidden md:flex col-span-1 items-center justify-center p-6 bg-slate-50 border-b border-slate-100 font-bold text-slate-700">
                {row.title}
              </div>

              {/* NHI Content */}
              <div className="col-span-1 p-6 border-b border-slate-100 bg-white relative">
                 <div className="md:hidden text-xs font-bold text-slate-400 mb-1">健保物理治療</div>
                 <h4 className="text-lg font-bold text-slate-800 mb-2">{row.nhi.main}</h4>
                 <p className="text-sm text-slate-600">{row.nhi.sub}</p>
                 {row.nhi.bad && <XCircle className="absolute top-4 right-4 text-slate-200 w-5 h-5" />}
              </div>

              {/* Self-Pay Content */}
              <div className="col-span-1 p-6 border-b border-slate-100 bg-primary-50/30 relative">
                 <div className="md:hidden text-xs font-bold text-primary-500 mb-1">自費物理治療</div>
                 <h4 className="text-lg font-bold text-primary-700 mb-2">{row.self.main}</h4>
                 <p className="text-sm text-slate-700">{row.self.sub}</p>
                 {row.self.good && <CheckCircle2 className="absolute top-4 right-4 text-primary-500 w-5 h-5" />}
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
      
      <div className="mt-8 text-center">
         <div className="inline-block bg-yellow-50 border border-yellow-200 rounded-lg px-6 py-4">
            <p className="text-yellow-800 font-medium">
               💡 結論：雖然自費單次金額較高，但能用十分之一的時間，換取更根本的治療效果與生活品質。
            </p>
         </div>
      </div>
    </div>
  );
};

export default ComparisonTable;