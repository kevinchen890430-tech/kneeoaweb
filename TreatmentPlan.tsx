import React from 'react';
import { ArrowRight, Zap, Dumbbell, Calendar, Clock, ShieldCheck, TrendingDown } from 'lucide-react';

const TreatmentPlan: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          最佳治療方案建議
        </h2>
        <p className="text-lg text-slate-600">
          結合科學儀器與專業徒手的完整康復旅程
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {/* Phase 1 */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-primary-500 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-primary-100 text-primary-600 rounded-xl">
              <Zap size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">第一階段：初期控制</h3>
              <p className="text-primary-600 font-medium">症狀緩解與抗發炎</p>
            </div>
          </div>
          <p className="text-slate-600 mb-6 leading-relaxed">
            此階段目標在於快速降低疼痛與消除水腫。治療師將運用<strong>高階儀器</strong>（如高能量雷射、聚焦式震波）搭配<strong>徒手治療</strong>（關節鬆動術），精準處理受傷軟組織，打破發炎循環。
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
              快速止痛
            </li>
            <li className="flex items-center gap-2 text-sm text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
              恢復關節活動度
            </li>
          </ul>
        </div>

        {/* Phase 2 */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-emerald-500 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
              <Dumbbell size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">第二階段：長期改善</h3>
              <p className="text-emerald-600 font-medium">醫療級運動處方</p>
            </div>
          </div>
          <p className="text-slate-600 mb-6 leading-relaxed">
            單靠被動治療容易復發。此階段重點在於<strong>矯正錯誤動作模式</strong>與<strong>增強身體耐受度</strong>。我們會設計專屬的運動菜單，強化膝蓋周圍肌群（如股四頭肌、臀中肌），讓肌肉成為最強的護膝。
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              建立正確生物力學
            </li>
            <li className="flex items-center gap-2 text-sm text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              達到長期穩定不復發
            </li>
          </ul>
        </div>
      </div>

      {/* Recommendation Card */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
        <div className="bg-white p-4 rounded-full shadow-sm">
          <Clock className="w-8 h-8 text-primary-600" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h4 className="text-lg font-bold text-slate-900 mb-2">建議治療頻率</h4>
          <p className="text-slate-600">
            一般建議每週進行 1 次治療，完整療程約需 6-10 次。實際狀況需視個人恢復進度與物理治療師評估而定。
          </p>
        </div>
        <div className="hidden md:flex items-center text-slate-300">
          <ArrowRight className="w-6 h-6" />
        </div>
        <div className="flex-1 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
           <div className="flex items-center gap-3 mb-2">
             <ShieldCheck className="text-emerald-500 w-5 h-5" />
             <span className="font-bold text-slate-800">預後指標</span>
           </div>
           <p className="text-sm text-slate-600">
             多數個案在 3-4 次治療後疼痛指數下降 50% 以上，功能活動度顯著改善。
           </p>
        </div>
      </div>
    </div>
  );
};

export default TreatmentPlan;