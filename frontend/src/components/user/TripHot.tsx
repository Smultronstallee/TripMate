import { useState } from 'react';
import TripHotCard from './TripHotCard';
import { IoArrowForward } from 'react-icons/io5';

// Dữ liệu mẫu - bạn có thể thay thế bằng dữ liệu từ API
const destinations = [
  { id: 1, name: 'Phú Quốc', description: 'Hòn đảo ngọc với những bãi biển cát trắng và làn nước trong xanh.', category: 'Biển đảo', imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1974&auto=format&fit=crop' },
  { id: 2, name: 'Sapa', description: 'Trải nghiệm văn hóa độc đáo và cảnh quan núi non hùng vĩ.', category: 'Vùng núi', imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1974&auto=format&fit=crop' },
  { id: 3, name: 'Hội An', description: 'Dạo bước trong khu phố cổ lung linh ánh đèn lồng.', category: 'Thành thị', imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1974&auto=format&fit=crop' },
  { id: 4, name: 'Vịnh Hạ Long', description: 'Kỳ quan thiên nhiên thế giới với hàng nghìn hòn đảo đá vôi.', category: 'Biển đảo', imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1974&auto=format&fit=crop' },
];

const filters = ['Tất cả', 'Biển đảo', 'Vùng núi', 'Thành phố'];

const TripHot = () => {
  const [activeFilter, setActiveFilter] = useState('Tất cả');

  const filteredDestinations = activeFilter === 'Tất cả'
    ? destinations
    : destinations.filter(d => d.category === activeFilter);

  return (
    <section className="py-12 bg-background">
      <div className="w-full px-4 sm:px-10 lg:px-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h5 className="text-lg font-bold text-text-primary">Điểm đến đang Hot</h5>
          </div>
          <a href="#" className="text-secondary hover:font-semibold flex items-center gap-1">
            <span>Xem tất cả</span>
            <IoArrowForward />
          </a>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-base transition-colors duration-300 ${
                activeFilter === filter
                  ? 'bg-secondary text-white'
                  : 'bg-gray-100 text-text-secondary border border-[#DBC1B5] hover:bg-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Cột 1: Thẻ lớn nhất */}
          {filteredDestinations[0] && (
            <div className="h-[500px]">
              <TripHotCard {...filteredDestinations[0]} />
            </div>
          )}

          {/* Cột 2: 3 thẻ còn lại */}
          {filteredDestinations[1] && (
            <div className="flex flex-col gap-8">
              {/* Hàng 1 của Cột 2 */}
              <div className="h-[234px]">
                <TripHotCard {...filteredDestinations[1]} />
              </div>
              {/* Hàng 2 của Cột 2 */}
              <div className="grid grid-cols-2 gap-8">
                {filteredDestinations.slice(2, 4).map(dest => <div key={dest.id} className="h-[234px]"><TripHotCard {...dest} /></div>)}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TripHot;