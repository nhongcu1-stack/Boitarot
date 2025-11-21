import React from 'react';
import StarDecoration from './StarDecoration';
import TarotCardIllustration from './TarotCardIllustration';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#0f0a1e] via-[#1a1533] to-[#251d3f] overflow-hidden">
      {/* Decorative stars scattered around */}
      <div className="absolute top-20 left-10 opacity-30">
        <StarDecoration size={80} />
      </div>
      <div className="absolute top-32 right-20 opacity-20">
        <StarDecoration size={100} />
      </div>
      <div className="absolute top-[60%] left-[15%] opacity-25">
        <StarDecoration size={60} />
      </div>
      <div className="absolute bottom-40 right-[10%] opacity-30">
        <StarDecoration size={90} />
      </div>

      {/* Main content container */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Text content */}
          <div className="text-white space-y-8 z-10">
            {/* Tagline */}
            <p className="text-sm md:text-base tracking-[0.3em] uppercase text-amber-400/90 font-light">
              GIẢI MÃ CUỘC SỐNG VỚI TAROT
            </p>

            {/* Main heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Bói bài Tarot online miễn phí và chính xác nhất- BoiTarot.vn
            </h1>

            {/* Description paragraphs */}
            <div className="space-y-5 text-gray-300 text-base md:text-lg leading-relaxed">
              <p>
                Tarot là phương pháp sử dụng những lá bài Tarot để xem bói và dự đoán về tương lai,
                tình yêu, công việc, tiền tài và sức khỏe,... bắt đầu xuất hiện tại Châu Âu vào cuối
                thế kỷ 14. Một cỗ bài Tarot bao gồm 78 lá bài, mỗi lá bài mang một ý nghĩa và biểu
                tượng riêng biệt, tương trưng cho những khía cạnh khác nhau của cuộc sống. Việc sử
                dụng bài Tarot để xem bói không chỉ giúp dự đoán tương lai mà còn mở ra những khám
                phá mới về bản thân. Điều này giúp bạn hướng tới một cuộc sống hạnh phúc và bình yên
                hơn, thấm chí làm sáng tỏ những điều bí ẩn, sâu thẳm trong cuộc sống của mình.
              </p>
              <p>
                Boitarot.vn là một website chuyên về bói Tarot nhằm giúp người dùng giải đáp thắc
                mắc, khám phá và hiểu sâu hơn về các khía cạnh khác nhau trong cuộc sống một cách
                chính xác nhất.
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-semibold px-8 py-4 rounded-full text-lg shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50">
                Bói Tarot Online
              </button>
            </div>
          </div>

          {/* Right column - Tarot card illustration */}
          <div className="relative flex justify-center lg:justify-end items-center">
            <TarotCardIllustration />
          </div>
        </div>
      </div>

      {/* Featured section heading */}
      <div className="relative text-center pb-20">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          Tính năng nổi bật
        </h2>
      </div>
    </section>
  );
}
