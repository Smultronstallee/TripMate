import { FaStar } from 'react-icons/fa';
import { RiUserSearchLine } from 'react-icons/ri';

interface CompanionCardProps {
  avatarUrl: string;
  tripCount: number;
  name: string;
  rating: number;
  reviewCount: number;
  gender: string;
  age: number;
  tags: string[];
  tripsTaken: number;
  reliability: number;
}

const FeaturedCompanionCard = ({ avatarUrl, tripCount, name, rating, reviewCount, gender, age, tags, tripsTaken, reliability }: CompanionCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-card p-3 flex flex-col gap-3 border border-transparent hover:shadow-lg transition-all duration-300 h-full">
      {/* Hàng 1 */}
      <div className="flex items-start gap-3">
        {/* Cột 1: Avatar */}
        <div className="relative flex-shrink-0">
          <img src={avatarUrl} alt={name} className="w-16 h-16 rounded-full object-cover" />
          <span className="absolute bottom-0 right-0 bg-success text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
            {tripCount}
          </span>
        </div>

        {/* Cột 2: Tên và đánh giá */}
        <div className="flex-grow">
          <h3 className="font-bold text-base text-text-primary">{name}</h3>
          <div className="flex items-center gap-1 text-sm text-text-secondary mt-1">
            <FaStar className="text-secondary" />
            <span className="font-semibold text-text-primary">{rating}</span>
            <span className="text-xs">({reviewCount})</span>
          </div>
        </div>

        {/* Cột 3: Giới tính và tuổi */}
        <div className="flex-shrink-0">
          <span className="bg-success text-white text-xs px-2.5 py-1 rounded-[10px]">
            {gender}, {age} tuổi
          </span>
        </div>
      </div>

      {/* Hàng 2: Tags */}
      <div className="flex flex-wrap gap-1.5">
        {tags.map(tag => (
          <span key={tag} className="bg-[#F9DFB3] text-text-secondary text-xs font-medium px-2 py-1 rounded-full">
            #{tag}
          </span>
        ))}
      </div>

      {/* Hàng 3: Số chuyến và độ tin cậy */}
      <div className="flex justify-center gap-12 text-xs mt-auto pt-2">
        <div className="text-center">
          <p className="font-bold text-base text-secondary">{tripsTaken}</p>
          <p className="text-text-secondary">Chuyến đã đi</p>
        </div>
        <div className="text-center">
          <p className="font-bold text-base text-secondary">{reliability}%</p>
          <p className="text-text-secondary">Tin cậy</p>
        </div>
      </div>

      {/* Hàng 4: Button xem hồ sơ */}
      <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white border border-[#55624E] text-[#55624E] font-semibold text-sm hover:bg-white hover:text-black hover:border-2 border-[#55624E] transition-colors duration-300">
        <span>Xem hồ sơ</span>
        <RiUserSearchLine />
      </button>
    </div>
  );
};

export default FeaturedCompanionCard;