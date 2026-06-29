import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Cột 1: TripMate */}
          <div>
            <h5 className="text-lg font-bold">
              <span className="text-accent">Trip</span>
              <span className="text-primary">Mate</span>
            </h5>
            <p className="mt-4 text-text-secondary text-sm">
              Lưu trữ kỷ niệm và lên kế hoạch cho những chuyến đi tuyệt vời nhất cùng bạn bè và người thân.
            </p>
          </div>

          {/* Cột 2: Hỗ trợ */}
          <div>
            <h5 className="text-sm font-bold text-text-primary tracking-wider uppercase">Hỗ trợ</h5>
            <ul className="mt-4 space-y-3">
              <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">Trung tâm trợ giúp</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">Liên hệ chúng tôi</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">Câu hỏi thường gặp</a></li>
            </ul>
          </div>

          {/* Cột 3: Pháp lý */}
          <div>
            <h5 className="text-sm font-bold text-text-primary tracking-wider uppercase">Pháp lý</h5>
            <ul className="mt-4 space-y-3">
              <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">Chính sách bảo mật</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">Điều khoản sử dụng</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">Quy tắc cộng đồng</a></li>
            </ul>
          </div>

          {/* Cột 4: Theo dõi */}
          <div>
            <h5 className="text-sm font-bold text-text-primary tracking-wider uppercase">Theo dõi</h5>
            <div className="flex mt-4 space-x-4">
              <a href="#" className="text-text-secondary hover:text-primary transition-colors">
                <FaFacebook size={24} />
              </a>
              <a href="#" className="text-text-secondary hover:text-primary transition-colors">
                <FaInstagram size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Dòng bản quyền */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-sm text-text-secondary">
            © 2026 TripMate. Hành trình của bạn, niềm đam mê của chúng tôi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;