import TripCard from './DestinationCard';
import { IoArrowForward } from 'react-icons/io5';

// Dữ liệu mẫu - bạn có thể thay thế bằng dữ liệu từ API
const sampleTrips = [
  {
    id: 1,
    imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1974&auto=format&fit=crop',
    status: 'Đang tìm thành viên',
    title: 'Khám phá vẻ đẹp hoang sơ Hà Giang',
    date: '10/08 - 15/08/2026',
    currentMembers: 3,
    maxMembers: 5,
    memberAvatars: ['https://i.pravatar.cc/150?img=1', 'https://i.pravatar.cc/150?img=2', 'https://i.pravatar.cc/150?img=3'],
  },
  {
    id: 2,
    imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1974&auto=format&fit=crop',
    status: 'Sắp khởi hành',
    title: 'Chinh phục cung đường biển miền Trung',
    date: '20/07 - 25/07/2026',
    currentMembers: 8,
    maxMembers: 8,
    memberAvatars: ['https://i.pravatar.cc/150?img=4', 'https://i.pravatar.cc/150?img=5', 'https://i.pravatar.cc/150?img=6'],
  },
  {
    id: 3,
    imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1974&auto=format&fit=crop',
    status: 'Đang tìm thành viên',
    title: 'Săn mây và chill tại Đà Lạt mộng mơ',
    date: '01/09 - 04/09/2026',
    currentMembers: 2,
    maxMembers: 6,
    memberAvatars: ['https://i.pravatar.cc/150?img=7', 'https://i.pravatar.cc/150?img=8'],
  },
  {
    id: 4,
    imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1974&auto=format&fit=crop',
    status: 'Đã đủ thành viên',
    title: 'Nghỉ dưỡng tại đảo ngọc Phú Quốc',
    date: '15/09 - 19/09/2026',
    currentMembers: 4,
    maxMembers: 4,
    memberAvatars: ['https://i.pravatar.cc/150?img=9', 'https://i.pravatar.cc/150?img=10', 'https://i.pravatar.cc/150?img=11', 'https://i.pravatar.cc/150?img=12'],
  },
  {
    id: 5,
    imageUrl: 'https://images.unsplash.com/photo-1616334158343-5232247303e5?q=80&w=1974&auto=format&fit=crop',
    status: 'Đang tìm thành viên',
    title: 'Tràng An - Ninh Bình trong 2 ngày cuối tuần',
    date: '22/08 - 23/08/2026',
    currentMembers: 5,
    maxMembers: 10,
    memberAvatars: ['https://i.pravatar.cc/150?img=13', 'https://i.pravatar.cc/150?img=14', 'https://i.pravatar.cc/150?img=15'],
  },
];

const UpcomingTrip = () => {
  return (
    <section className="py-12 bg-background">
      <div className="w-full px-4 sm:px-10 lg:px-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h5 className="text-lg font-bold text-text-primary">Chuyến đi sắp tới</h5>
            <p className="mt-1 text-text-secondary">Tìm đồng đội cho những hành trình đầy cảm hứng.</p>
          </div>
          <a href="#" className="text-secondary hover:font-semibold flex items-center gap-1">
            <span>Xem tất cả</span>
            <IoArrowForward />
          </a>
        </div>
        <div className="w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div className="flex flex-nowrap animate-infinite-scroll hover:[animation-play-state:paused]">
            {/* Render the list twice for a seamless loop */}
            {[...sampleTrips, ...sampleTrips].map((trip, index) => (
              <div key={`${trip.id}-${index}`} className="w-[300px] mx-4">
                <TripCard {...trip} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingTrip;