import { IoArrowForward } from "react-icons/io5";

interface Itinerary {
    title: string;
    duration: string;
    transports: string[];
    icons: string[];
    imageUrl: string;
}

interface ExploreItinerariesProps {
    itineraries: Itinerary[];
}

const ExploreItineraries = ({ itineraries }: ExploreItinerariesProps) => {
    return (
        <section className="py-12 border-t border-surface-container-highest">
            <div className="w-full px-4 sm:px-10 lg:px-12">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h2 className="font-display-lg text-2xl font-semibold text-text-primary">Gợi ý lịch trình mẫu</h2>
                        <p className="font-body-md text-base text-text-secondary mt-2">Bắt đầu chuyến đi nhanh chóng với các lịch trình được tối ưu hóa sẵn.</p>
                    </div>
                    <a className="text-secondary font-label-md flex items-center gap-1 hover:text-primary hover:font-semibold transition-colors" href="#">
                        <span>Khám phá thêm</span>
                        <IoArrowForward />
                    </a>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {itineraries.map((item, index) => (
                        <div key={index} className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-[#F9DFB3] flex flex-col bento-card hover:border-2">
                            <div className="h-48 relative">
                                <img alt={item.title} className="w-full h-full object-cover" src={item.imageUrl} />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs text-secondary">{item.duration}</div>
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h4 className="font-headline-md text-xl font-bold mb-3">{item.title}</h4>
                                <div className="flex items-center gap-4 mb-6">
                                    {item.transports.map((transport, i) => (
                                        <div key={i} className="flex items-center gap-1.5 text-on-surface-variant">
                                            <span className="material-symbols-outlined text-[20px]">{item.icons[i]}</span>
                                            <span className="text-xs uppercase tracking-wider">{transport}</span>
                                        </div>
                                    ))}
                                </div>
                                <button className="mt-auto w-full bg-primary text-[#6A2E00] py-3.5 rounded-2xl hover:opacity-90 transition-opacity">
                                    Tạo chuyến đi từ lịch trình này
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExploreItineraries;