import FeaturedCompanionCard from './FeaturedCompanionCard';
import { IoArrowForward } from 'react-icons/io5';

// Dữ liệu mẫu - bạn có thể thay thế bằng dữ liệu từ API
const sampleCompanions = [
  {
    id: 1,
    avatarUrl: 'https://i.pravatar.cc/150?img=59',
    tripCount: 5,
    name: 'An Nguyễn',
    rating: 4.9,
    reviewCount: 12,
    gender: 'Nam',
    age: 26,
    tags: ['Leo núi', 'Nhiếp ảnh', 'Local Food'],
    tripsTaken: 15,
    reliability: 98,
  },
  {
    id: 2,
    avatarUrl: 'https://i.pravatar.cc/150?img=33',
    tripCount: 8,
    name: 'Bảo Châu',
    rating: 4.8,
    reviewCount: 25,
    gender: 'Nữ',
    age: 24,
    tags: ['Cắm trại', 'Đọc sách', 'Yoga'],
    tripsTaken: 22,
    reliability: 95,
  },
  {
    id: 3,
    avatarUrl: 'https://i.pravatar.cc/150?img=15',
    tripCount: 12,
    name: 'Minh Tuấn',
    rating: 4.9,
    reviewCount: 30,
    gender: 'Nam',
    age: 30,
    tags: ['Phượt', 'Lịch sử', 'Cà phê'],
    tripsTaken: 40,
    reliability: 99,
  },
  {
    id: 4,
    avatarUrl: 'https://i.pravatar.cc/150?img=45',
    tripCount: 3,
    name: 'Hà Linh',
    rating: 4.7,
    reviewCount: 8,
    gender: 'Nữ',
    age: 22,
    tags: ['Biển', 'Ẩm thực', 'Chụp ảnh'],
    tripsTaken: 10,
    reliability: 92,
  },
];

const FeaturedCompanion = () => {
  return (
    <section className="py-12 bg-[#FFF2E0]">
        <div className="w-full px-4 sm:px-10 lg:px-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h5 className="text-lg font-bold text-text-primary">Những người bạn đồng hành nổi bật</h5>
            <p className="mt-1 text-text-secondary">Kết nối với những người có cùng đam mê và tin cậy.</p>
          </div>
          <a href="#" className="text-secondary hover:font-semibold flex items-center gap-1">
            <span>Xem tất cả</span>
            <IoArrowForward />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sampleCompanions.map((companion) => (
            <FeaturedCompanionCard key={companion.id} {...companion} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCompanion;