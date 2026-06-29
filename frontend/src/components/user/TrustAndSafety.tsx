import { IoShieldCheckmarkOutline } from 'react-icons/io5';

const TrustAndSafety = () => {
  return (
    <section className="bg-accent/10 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-start">
          {/* Cột 1: Tiêu đề */}
          <div className="md:col-span-1">
            <IoShieldCheckmarkOutline className="text-primary" size={48} />
            <h5 className="text-lg font-bold text-text-primary mt-4">An tâm trải nghiệm cùng TripMate</h5>
            <p className="text-text-secondary text-sm mt-2">
              Chúng tôi ưu tiên sự an toàn của bạn với các biện pháp xác minh và hỗ trợ chuyên nghiệp.
            </p>
          </div>

          {/* Cột 2: Xác minh ID */}
          <div className="text-left md:text-center">
            <h6 className="text-2xl font-bold text-primary">100%</h6>
            <h6 className="text-sm font-semibold text-text-primary tracking-wider mt-1">XÁC MINH ID</h6>
          </div>

          {/* Cột 3: Hỗ trợ */}
          <div className="text-left md:text-center">
            <h6 className="text-2xl font-bold text-primary">24/7</h6>
            <h6 className="text-sm font-semibold text-text-primary tracking-wider mt-1">HỖ TRỢ KHẨN CẤP</h6>
          </div>

          {/* Cột 4: Cộng đồng */}
          <div className="text-left md:text-center">
            <h6 className="text-2xl font-bold text-primary">50k+</h6>
            <h6 className="text-sm font-semibold text-text-primary tracking-wider mt-1">CỘNG ĐỒNG TIN DÙNG</h6>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustAndSafety;