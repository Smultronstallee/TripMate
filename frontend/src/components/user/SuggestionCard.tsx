import React from 'react';

interface SuggestionCardProps {
    imageUrl: string;
    altText: string;
    tags: string[];
    title: string;
    duration: string;
    author: {
        initials: string;
        name: string;
        rating: string;
        color: string;
    };
}

const SuggestionCard: React.FC<SuggestionCardProps> = ({ imageUrl, altText, tags, title, duration, author }) => {
    // Hàm để lấy màu sắc dựa trên tên tag
    const getTagColor = (tag: string) => {
        switch (tag.toLowerCase()) {
            case '#camping':
                return 'bg-primary/20 text-secondary';
            case '#relax':
                return 'bg-[#D5E4CA] text-[#596752]';
            case '#trekking':
                return 'bg-button-text text-white';
            case '#adventure':
                return 'bg-primary/40 text-yellow-800'; // Thêm màu mới cho Adventure
            default:
                return 'bg-gray-200 text-gray-800';
        }
    };

    return (
        <div className="flex flex-col sm:flex-row bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all group">
            <div className="w-full sm:w-48 h-48 sm:h-auto overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={altText} src={imageUrl} />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                    <div className="flex gap-2 mb-3">
                        {tags.map(tag => (
                            <span key={tag} className={`${getTagColor(tag)} px-3 py-0.5 rounded-full font-label-sm text-label-sm`}>{tag}</span>
                        ))}
                    </div>
                    <h4 className="text-2xl text-text-primary mb-1">{title}</h4>
                    <p className="text-base text-text-secondary flex items-center gap-1 mb-4">
                        <span className="material-symbols-outlined text-sm">schedule</span> {duration}
                    </p>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full ${author.color} bg-[#95B577] flex items-center justify-center text-[10px] text-[#2C4614] font-semibold`}>{author.initials}</div>
                        <span className="text-label-sm text-text-secondary">{author.name} • {author.rating}</span>
                    </div>
                    <button className="text-secondary text-label-md flex items-center gap-1 group-hover:translate-x-1 transition-transform hover:text-primary duration-300">
                        Chi tiết <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SuggestionCard;