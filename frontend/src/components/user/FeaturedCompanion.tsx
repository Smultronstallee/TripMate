import FeaturedCompanionCard from './FeaturedCompanionCard';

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
          <a href="#" className="text-secondary hover:font-semibold">Xem tất cả</a>
        </div>
        <div className="w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div className="flex flex-nowrap animate-infinite-scroll hover:[animation-play-state:paused]">
            {[...sampleCompanions, ...sampleCompanions].map((companion, index) => (
              <div key={`${companion.id}-${index}`} className="w-[340px] flex-shrink-0 mx-3">
                <FeaturedCompanionCard {...companion} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCompanion;