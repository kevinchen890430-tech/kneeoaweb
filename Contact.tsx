import React from 'react';
import { Instagram, Smartphone, CalendarCheck } from 'lucide-react';

const Contact: React.FC = () => {
  // Target URL for the QR code
  const bookingUrl = "https://url.alyp.in/JiBOZ5ItT";
  // Generate QR code image using a reliable public API
  const qrCodeApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(bookingUrl)}`;

  return (
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h2 className="text-4xl font-bold mb-6">開始您的康復計畫</h2>
      <p className="text-xl text-slate-300 mb-12">
        別讓疼痛限制了您的生活。立即預約評估，讓我們一起打造健康的膝蓋。
      </p>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-center gap-12 text-slate-800">
        
        {/* QR Code Section */}
        <div className="flex flex-col items-center space-y-4">
          <div className="relative group">
             <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
             <div className="relative bg-white p-2 rounded-xl border border-slate-200">
                <img 
                    src={qrCodeApiUrl}
                    alt="掃描預約 (Scan to Book)" 
                    className="w-48 h-48 md:w-56 md:h-56 object-contain"
                />
             </div>
          </div>
          <p className="text-sm font-bold text-slate-500 flex items-center gap-2">
            <Smartphone size={16} />
            掃描 QR Code 立即預約
          </p>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-64 bg-slate-200"></div>

        {/* IG Info */}
        <div className="flex flex-col items-center md:items-start space-y-6">
            <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2">Dr. Kevin Chen 陳暐昇 物理治療師</h3>
                <p className="text-slate-500">專研膝關節退化・術後復健・運動傷害</p>
            </div>

            <a 
                href="https://instagram.com/dr.kevinchen_official" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-4 bg-gradient-to-tr from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
                <Instagram size={24} />
                追蹤 Instagram 獲得更多衛教
            </a>

            <div className="flex items-center gap-3 text-slate-600 bg-slate-50 px-6 py-3 rounded-lg border border-slate-100">
                <CalendarCheck className="text-primary-600" />
                <span>門診採全預約制，請提前諮詢</span>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;