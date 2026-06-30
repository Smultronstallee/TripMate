import { FaCalendarAlt } from 'react-icons/fa';

interface TripCardProps {
  imageUrl: string;
  status: string;
  title: string;
  date: string;
  currentMembers: number;
  maxMembers: number;
  memberAvatars: string[];
}

const DestinationCard = ({ imageUrl, status, title, date, currentMembers, maxMembers, memberAvatars }: TripCardProps) => {
  const getStatusColor = () => {
    if (status.includes('Đã đủ')) {
      return 'bg-success'; // Xanh lá
    }
    if (status.includes('Sắp khởi hành')) {
      return 'bg-info'; // Xanh dương
    }
    if (status.includes('Đang tìm')) {
      return 'bg-primary'; // Cam
    }
    return 'bg-gray-500'; // Màu mặc định
  };
  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden flex flex-col border border-transparent hover:shadow-lg transition-all duration-300 h-full">
      {/* Image part */}
      <div className="relative h-48">
        <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        <span className={`absolute top-3 left-3 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md ${getStatusColor()}`}>
          {status}
        </span>
      </div>

      {/* Content part */}
      <div className="p-4 flex flex-col flex-grow">
        <div>
          <p className="font-bold text-base text-text-primary truncate" title={title}>{title}</p>
          <p className="flex items-center gap-2 text-sm text-text-secondary mt-1">
            <FaCalendarAlt />
            <span>{date}</span>
          </p>
        </div>

        <div className="mt-auto pt-3">
          <hr className="mb-3 border-[#DBC1B5]" />

          <div className="flex items-center justify-between">
            {/* Member Avatars */}
            <div className="flex items-center -space-x-2">
              {memberAvatars.slice(0, 2).map((avatar, index) => (
                <img key={index} src={avatar} alt={`Member ${index + 1}`} className="w-8 h-8 rounded-full border-2 border-white object-cover" />
              ))}
              {memberAvatars.length > 2 && (
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center">
                  <span className="text-xs font-semibold text-text-secondary">
                    +{memberAvatars.length - 2}
                  </span>
                </div>
              )}
            </div>

            {/* Member Count */}
            <span className="text-sm font-semibold text-text-secondary">
              {currentMembers}/{maxMembers} thành viên
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;