import { IoShieldCheckmarkOutline } from 'react-icons/io5';

const TrustAndSafety = () => {
  return (
    <section className="relative bg-[#55624E] py-16 overflow-hidden">
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-end">
        <IoShieldCheckmarkOutline className="text-white text-[250px] opacity-50 -rotate-12 -mr-16" />
      </div>

      {/* Content */}
      <div className="w-full px-4 sm:px-10 lg:px-12 relative">
        <div className="flex flex-col md:flex-row md:items-end md:gap-12">
          {/* Phần tiêu đề và mô tả */}
          <div className="flex-shrink-0 md:w-1/3 mb-8 md:mb-0">
            <div className="flex items-center gap-3 mb-2">
              <IoShieldCheckmarkOutline className="text-primary flex-shrink-0" size={28} />
              <p className="text-lg font-bold text-white">An tâm trải nghiệm cùng TripMate</p>
            </div>
            <p className="text-[#D8E7CD] text-sm">
              Chúng tôi ưu tiên sự an toàn của bạn với các biện pháp xác minh và hỗ trợ chuyên nghiệp.
            </p>
          </div>

          {/* Phần các chỉ số thống kê */}
          <div className="flex-grow grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Chỉ số 1: Xác minh ID */}
            <div className="text-left">
              <p className="text-2xl font-bold text-primary">100%</p>
              <p className="text-sm font-semibold text-white tracking-wider mt-1">XÁC MINH ID</p>
            </div>

            {/* Chỉ số 2: Hỗ trợ */}
            <div className="text-left">
              <p className="text-2xl font-bold text-primary">24/7</p>
              <p className="text-sm font-semibold text-white tracking-wider mt-1">HỖ TRỢ KHẨN CẤP</p>
            </div>

            {/* Chỉ số 3: Cộng đồng */}
            <div className="text-left">
              <p className="text-2xl font-bold text-primary">50k+</p>
              <p className="text-sm font-semibold text-white tracking-wider mt-1">CỘNG ĐỒNG TIN DÙNG</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustAndSafety;