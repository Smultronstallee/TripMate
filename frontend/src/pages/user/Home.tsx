import { FaMapMarkerAlt, FaCalendarAlt, FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import UpcomingTrip from '../../components/user/UpcomingTrip';
import FeaturedCompanion from '../../components/user/FeaturedCompanion';
import TripHot from '../../components/user/TripHot';
import TrustAndSafety from '../../components/user/TrustAndSafety';

// Bạn có thể thay thế URL hình ảnh này bằng hình ảnh của riêng bạn
const backgroundImageUrl = 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop';

const HomePage = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center justify-center text-center bg-cover bg-center -mt-20"
        style={{ backgroundImage: `url(${backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 px-4 w-full">
          <h2 className="text-4xl md:text-5xl font-100 text-white mb-8 drop-shadow-lg">
            Khám phá thế giới cùng những người bạn mới
          </h2>

          {/* Search Bar */}
          <div className="bg-white/80 p-4 rounded-xl shadow-2xl flex flex-col md:flex-row items-center gap-4 max-w-4xl mx-auto">
            {/* Destination Input */}
            <div className="relative w-full bg-white rounded-xl">
              <FaMapMarkerAlt className="absolute left-5 top-1/2 -translate-y-1/2 text-secondary" />
              <input
                type="text"
                placeholder="Bạn muốn đi đâu?"
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-transparent outline-none text-text-primary placeholder:text-text-secondary placeholder:opacity-70"
              />
            </div>
            {/* Date Input */}
            <div className="relative w-full bg-white rounded-xl ">
              <FaCalendarAlt className="absolute left-5 top-1/2 -translate-y-1/2 text-secondary" />
              <input
                type="text"
                placeholder="Thời gian nào?"
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-transparent outline-none text-text-primary placeholder:text-text-secondary placeholder:opacity-70"
              />
            </div>

            {/* Search Button */}
            <button className="bg-secondary text-white rounded-xl hover:bg-opacity-90 transition-colors duration-300 flex-shrink-0 flex items-center gap-2 px-4 py-3">
              <FaSearch size={18} />
              <span className="text-white">Tìm kiếm</span>
            </button>
          </div>

          {/* Suggestions */}
          <div className="mt-6 flex items-center justify-center gap-2 flex-wrap">
            <span className="text-white font-semibold">Gợi ý:</span>
            {['Hà Giang', 'Phú Quốc', 'Tràng An', 'Đà Lạt'].map(tag => (
              <Link key={tag} to={`/explore?tag=${tag}`} className="text-white bg-white/20 hover:bg-white/40 px-3 py-1 rounded-full text-sm transition">#{tag}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Trips Section */}
      <UpcomingTrip />

      {/* Featured Companions Section */}
      <FeaturedCompanion />

      {/* Hot Destinations Section */}
      <TripHot />

      {/* Trust and Safety Section */}
      <TrustAndSafety />
    </>
  );
};

export default HomePage;