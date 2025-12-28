import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, AlertCircle, Bone } from 'lucide-react';

const HeroAnimation: React.FC = () => {
  const [stage, setStage] = useState<0 | 1 | 2>(0); // 0: Healthy, 1: Early OA, 2: Severe OA

  const stages = [
    {
      title: "健康膝關節 (Healthy)",
      desc: "軟骨平滑完整，關節間隙正常，活動時無摩擦疼痛。",
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      title: "初期退化 (Early OA)",
      desc: "軟骨開始磨損變薄，滑膜偶爾發炎，活動後感到痠軟。",
      color: "text-amber-600",
      bg: "bg-amber-50"
    },
    {
      title: "嚴重退化 (Severe OA)",
      desc: "軟骨幾乎磨盡，骨刺增生，骨頭直接摩擦，持續劇痛僵硬。",
      color: "text-red-600",
      bg: "bg-red-50"
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center gap-12">
      {/* Left Text Content */}
      <div className="w-full md:w-1/2 space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-4">
            物理治療衛教首頁
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            膝蓋退化性關節炎<br />
            <span className="text-primary-600">成因與機制解析</span>
          </h1>
          <p className="text-lg text-slate-600 mt-4 leading-relaxed">
            退化性關節炎並非單純的「老化」，而是關節軟骨過度磨損、修復不及所導致的慢性發炎結果。
            透過下方的互動模型，了解您的膝蓋發生了什麼事。
          </p>
        </motion.div>

        <div className="space-y-4 mt-8">
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                onClick={() => setStage(i as 0|1|2)}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                  stage === i 
                    ? 'bg-primary-600 text-white shadow-lg scale-105' 
                    : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {i === 0 ? '健康' : i === 1 ? '初期' : '嚴重'}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={stage}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className={`p-6 rounded-xl border ${stages[stage].bg} border-opacity-50`}
            >
              <h3 className={`text-xl font-bold mb-2 ${stages[stage].color}`}>
                {stages[stage].title}
              </h3>
              <p className="text-slate-700">
                {stages[stage].desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
              <AlertCircle size={18} className="text-primary-500" />
              常見危險因子
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-slate-600">
              <li className="flex items-center gap-1">• 體重過重 (BMI>24)</li>
              <li className="flex items-center gap-1">• 長期負重工作</li>
              <li className="flex items-center gap-1">• 肌力不足 (股四頭肌)</li>
              <li className="flex items-center gap-1">• 舊傷未癒</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Right Visual Animation */}
      <div className="w-full md:w-1/2 flex justify-center items-center relative h-[400px] md:h-[500px] bg-slate-50 rounded-3xl border border-slate-200 overflow-hidden">
        {/* Abstract Knee Visual */}
        <div className="relative w-64 h-96">
            {/* Femur (Upper Bone) */}
            <motion.div 
                className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-40 bg-slate-200 rounded-b-3xl border-4 border-slate-300 z-10"
                animate={{ rotate: stage === 2 ? 2 : 0 }}
            />
            
            {/* Cartilage Upper */}
            <motion.div 
                className={`absolute top-36 left-1/2 -translate-x-1/2 w-28 h-4 rounded-full z-20 transition-colors duration-500 ${
                    stage === 0 ? 'bg-blue-300' : stage === 1 ? 'bg-yellow-200' : 'bg-red-300 opacity-30'
                }`}
                animate={{ 
                    height: stage === 0 ? 16 : stage === 1 ? 10 : 4,
                }}
            />

            {/* Inflammation Glow */}
            {stage > 0 && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1.2 }}
                    className={`absolute top-36 left-1/2 -translate-x-1/2 w-40 h-20 rounded-full blur-xl z-0 ${
                        stage === 1 ? 'bg-yellow-400/30' : 'bg-red-500/40'
                    }`}
                />
            )}

            {/* Cartilage Lower */}
            <motion.div 
                className={`absolute top-44 left-1/2 -translate-x-1/2 w-28 h-4 rounded-full z-20 transition-colors duration-500 ${
                    stage === 0 ? 'bg-blue-300' : stage === 1 ? 'bg-yellow-200' : 'bg-red-300 opacity-30'
                }`}
                animate={{ 
                    top: stage === 2 ? 172 : 176, // Bones get closer
                    height: stage === 0 ? 16 : stage === 1 ? 10 : 4,
                }}
            />

            {/* Tibia (Lower Bone) */}
            <motion.div 
                className="absolute top-48 left-1/2 -translate-x-1/2 w-32 h-48 bg-slate-200 rounded-t-3xl border-4 border-slate-300 z-10"
                animate={{ 
                    y: stage === 2 ? -10 : 0 // Bone moves up
                }}
            >
                {/* Bone Spurs */}
                {stage === 2 && (
                    <>
                        <div className="absolute -left-2 top-2 w-4 h-4 bg-slate-300 rounded-full" />
                        <div className="absolute -right-2 top-2 w-4 h-4 bg-slate-300 rounded-full" />
                    </>
                )}
            </motion.div>

            {/* Labels */}
            <motion.div 
                className="absolute top-1/2 -right-24 md:-right-32 bg-white px-3 py-1 rounded shadow text-xs font-bold text-slate-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: -20 }}
            >
                <div className="flex items-center gap-1"><Bone size={12}/> 股骨 (大腿骨)</div>
            </motion.div>

            <motion.div 
                className="absolute top-1/2 -right-24 md:-right-32 bg-white px-3 py-1 rounded shadow text-xs font-bold text-slate-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: 60 }}
            >
                <div className="flex items-center gap-1"><Bone size={12}/> 脛骨 (小腿骨)</div>
            </motion.div>

            <AnimatePresence>
                {stage === 0 && (
                     <motion.div 
                     initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                     className="absolute top-1/2 -left-24 md:-left-32 bg-blue-100 text-blue-800 px-3 py-1 rounded shadow text-xs font-bold"
                 >
                     健康軟骨緩衝
                 </motion.div>
                )}
                {stage === 1 && (
                     <motion.div 
                     initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                     className="absolute top-1/2 -left-24 md:-left-32 bg-yellow-100 text-yellow-800 px-3 py-1 rounded shadow text-xs font-bold"
                 >
                     軟骨磨損發炎
                 </motion.div>
                )}
                {stage === 2 && (
                     <motion.div 
                     initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                     className="absolute top-1/2 -left-24 md:-left-32 bg-red-100 text-red-800 px-3 py-1 rounded shadow text-xs font-bold"
                 >
                     骨刺增生/硬骨摩擦
                 </motion.div>
                )}
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default HeroAnimation;