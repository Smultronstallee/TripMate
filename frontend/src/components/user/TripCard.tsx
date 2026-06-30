import { FaRegHeart, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

interface TripCardProps {
    id: number;
    title: string;
    status: string;
    statusIcon: string;
    statusColor: string;
    imageUrl: string;
    host: {
        name: string;
        avatarUrl: string;
    };
    duration: string;
    transport: string;
    transportIcon: string;
    members: number;
    maxMembers: number;
    memberAvatars: string[];
    cost: string;
    isClosed: boolean;
    isFavorite?: boolean;
    onToggleFavorite?: (id: number) => void;
}

const TripCard = (trip: TripCardProps) => {
    const isFull = trip.members >= trip.maxMembers;

    const handleFavoriteClick = (e: React.MouseEvent) => {
        // Ngăn chặn sự kiện click lan ra thẻ cha (tránh điều hướng không mong muốn)
        e.preventDefault();
        e.stopPropagation();
        // Gọi hàm callback nếu có
        if (trip.onToggleFavorite) {
            trip.onToggleFavorite(trip.id);
        }
    };

    return (
        <div key={trip.id} className={`bg-surface rounded-xl border border-[#FFEBCD] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:border-2  flex flex-col group ${trip.isClosed ? 'opacity-90' : ''}`}>
            <div className={`relative h-48 overflow-hidden ${trip.isClosed ? 'grayscale-[0.5]' : ''}`}>
                <button onClick={handleFavoriteClick} className="absolute top-4 left-4 bg-black/30 text-primary p-2 rounded-full hover:bg-black/50 transition-colors z-10">
                    {/* Hiển thị trái tim đầy hoặc rỗng dựa trên prop isFavorite */}
                    {trip.isFavorite ? <FaHeart size={18} className="text-red-500" /> : <FaRegHeart size={18} />}
                </button>
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={trip.imageUrl} alt={trip.title} />
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm flex items-center gap-1 ${trip.statusColor}`}>
                    <span className="material-symbols-outlined text-[14px]">{trip.statusIcon}</span>
                    {trip.status}
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/40 backdrop-blur-md p-2 rounded-lg text-white">
                    <img className="w-8 h-8 rounded-full border border-white/50" src={trip.host.avatarUrl} alt={trip.host.name} />
                    <div className="text-label-sm">
                        <p className="font-bold flex items-center gap-1">{trip.host.name} <span className="material-symbols-outlined text-[14px] text-[#60A5FA]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span></p>
                        <p className="text-[10px] opacity-80">Host chuyến đi</p>
                    </div>
                </div>
                {trip.isClosed && <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>}
            </div>
            <div className="p-5 flex-grow flex flex-col">
                <h3 className="text-base text-text-primary font-semibold leading-tight mb-2">{trip.title}</h3>
                <div className="flex gap-4 mb-4 text-on-surface-variant text-label-md">
                    <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-secondary">calendar_today</span>
                        <span className="text-[#55433A]">{trip.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-secondary">{trip.transportIcon}</span>
                        <span className="text-[#55433A]">{trip.transport}</span>
                    </div>
                </div>
                <div className="bg-[#FFF2E0] rounded-lg p-3 mb-4">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-label-sm font-medium text-[#55433A]">Thành viên: {trip.members}/{trip.maxMembers}</span>
                        <span className={`text-label-sm font-bold ${isFull ? 'text-[#55624E]' : 'text-secondary'}`}>{isFull ? 'Hoàn thành' : `${Math.round((trip.members / trip.maxMembers) * 100)}%`}</span>
                    </div>
                    <div className="w-full bg-[#DBC1B5] h-1.5 rounded-full overflow-hidden">
                        <div className={`h-full ${isFull ? 'bg-[#55624E]' : 'bg-primary'}`} style={{ width: `${(trip.members / trip.maxMembers) * 100}%` }}></div>
                    </div>
                    <div className="flex -space-x-2 mt-3">
                        {trip.memberAvatars.slice(0, 5).map((avatar, index) => (
                            <div key={index} className="w-8 h-8 rounded-full border-2 border-surface overflow-hidden">
                                <img className="w-full h-full object-cover" src={avatar} alt={`Member ${index + 1}`} />
                            </div>
                        ))}
                        {trip.memberAvatars.length > 5 && (
                            <div className="w-8 h-8 rounded-full border-2 border-surface bg-[#F9DFB3] flex items-center justify-center text-[10px] font-bold text-on-surface-variant">
                                +{trip.memberAvatars.length - 5}
                            </div>
                        )}
                    </div>
                </div>
                <div className="mt-auto flex justify-between items-center pt-4 border-t border-[#FFEBCD]">
                    <div>
                        <p className="text-label-sm text-[#887368] uppercase tracking-wider">Chi phí dự kiến</p>
                        <p className="text-headline-md font-bold text-secondary">{trip.cost}</p>
                    </div>
                    {trip.isClosed ? (
                        <button className="bg-[#FFEBCD] text-[#887368] px-5 py-2.5 rounded-lg font-bold cursor-not-allowed" disabled>Đã đóng</button>
                    ) : (
                        <Link to={`/trips/${trip.id}`} className="bg-[#F9DFB3] text-[#55433A] px-5 py-2.5 rounded-lg font-bold hover:bg-primary-container hover:text-on-primary-container transition-all text-center">Chi tiết</Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TripCard;