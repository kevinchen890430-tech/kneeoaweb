import React from 'react';
import { AlertTriangle, TrendingDown, Activity, UserX } from 'lucide-react';

const SymptomsRisks: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          症狀與潛在風險
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          忽視早期訊號可能導致不可逆的傷害。如果不進行適當的物理治療介入，退化速度將會加倍。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Symptoms List */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Activity className="text-blue-600 w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800">常見四大症狀</h3>
          </div>
          
          <div className="space-y-6">
            {[
              { title: '晨間僵硬', desc: '起床時關節卡卡，活動約30分鐘後才緩解。' },
              { title: '上下樓梯無力疼痛', desc: '膝蓋承受壓力時出現刺痛或腿軟無力感。' },
              { title: '關節腫脹積水', desc: '發炎期膝蓋外觀腫大，觸摸有熱感。' },
              { title: '關節變形 (O型腿)', desc: '長期內側軟骨磨損導致力線改變，外觀呈現O型。' }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 font-bold text-sm">
                  {idx + 1}
                </span>
                <div>
                  <h4 className="font-bold text-slate-900">{item.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risks List */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-2xl shadow-lg border border-red-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-red-100 rounded-lg">
              <AlertTriangle className="text-red-600 w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-red-900">若未做物理治療的惡化風險</h3>
          </div>

          <div className="space-y-6">
            <div className="bg-white/80 p-5 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                    <TrendingDown className="text-red-500 w-5 h-5"/>
                    <h4 className="font-bold text-slate-800">肌肉快速萎縮</h4>
                </div>
                <p className="text-slate-600 text-sm">
                    因為疼痛不敢動，導致股四頭肌在兩週內開始明顯萎縮，使膝蓋失去保護，造成「越痛越不動、越不動越痛」的惡性循環。
                </p>
            </div>

            <div className="bg-white/80 p-5 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                    <UserX className="text-orange-500 w-5 h-5"/>
                    <h4 className="font-bold text-slate-800">代償性傷害</h4>
                </div>
                <p className="text-slate-600 text-sm">
                    為了閃避膝蓋疼痛，身體會不自覺改變走路姿勢，導致髖關節、腰椎甚至另一隻腳出現代償性疼痛。
                </p>
            </div>

            <div className="bg-white/80 p-5 rounded-xl shadow-sm border-l-4 border-red-500">
                <h4 className="font-bold text-slate-800 mb-1">最終風險：人工關節置換</h4>
                <p className="text-slate-600 text-sm">
                    若錯過保守治療黃金期，軟骨磨損至第四期，將不可避免需要進行侵入性的人工關節置換手術。
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SymptomsRisks;