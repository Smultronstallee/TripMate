import { IoArrowForward } from "react-icons/io5";

interface HotDestination {
    name: string;
    rating: number;
    description: string;
    tag: string;
    imageUrl: string;
}

interface ExploreMapAndHotSpotsProps {
    hotDestinations: HotDestination[];
}

const ExploreMapAndHotSpots = ({ hotDestinations }: ExploreMapAndHotSpotsProps) => {
    return (
        <section className="py-12">
            <div className="w-full px-4 sm:px-10 lg:px-12">
                <div className="flex flex-col lg:flex-row gap-10 h-auto lg:h-[800px]">
                    {/* Side: Interactive Map */}
                    <div className="flex-[1.5] relative rounded-[32px] overflow-hidden shadow-xl border border-surface-container-highest group">
                        <div className="absolute inset-0 bg-[#E0E0E0]" data-location="Vietnam">
                            <img alt="Map Background" className="w-full h-full object-cover grayscale-[0.3] brightness-90 transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDFG5y3DcPd3FqrZ6Y1sXJgr6oq6y9SxP7vw_bffu2mmYHI58Y8Tw5y4F1y3kjUfYrFBRSlTkVpdyvrMZexVk58QgAUUHvkaJmpAxbyB8T5PzAKt8qDWthbd1QvFWcUeT4Ojz7_3OXjbuZ3kORrk_K0a-9g7MEUQr2nSwLRMNNjah6TQlyDmqS0-vCziGs5iwcbte-r4HbJldviLto3z0KYx5w0fX6K84fHtNIEGLBfJKloaWDRRBeJEsyHCrErrWyyCFJwutlMLgF" />
                            <div className="absolute top-[30%] left-[45%] group/pin cursor-pointer">
                                <div className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center shadow-lg transform -translate-y-1/2 -translate-x-1/2 border-4 border-white">
                                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                                </div>
                            </div>
                            <div className="absolute bottom-[20%] right-[30%] group/pin cursor-pointer">
                                <div className="w-10 h-10 bg-secondary text-white rounded-full flex items-center justify-center shadow-lg transform -translate-y-1/2 -translate-x-1/2 border-4 border-white">
                                    <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                                </div>
                            </div>
                        </div>
                        <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/50">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-label-md text-label-md text-secondary">Bản đồ tương tác</p>
                                    <h3 className="font-headline-md text-headline-md">Khám phá các điểm đến "hot"</h3>
                                </div>
                                <button className="w-12 h-12 flex items-center justify-center rounded-full bg-[#F9DFB3] hover:bg-primary-container transition-colors">
                                    <span className="material-symbols-outlined">zoom_out_map</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Side: Hot Destinations Grid */}
                    <div className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar h-[500px] lg:h-auto">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="font-headline-md text-2xl text-on-surface">Điểm đến Hot</h3>
                            <a className="text-secondary font-label-md text-sm flex items-center gap-1 hover:text-primary hover:font-semibold transition-colors" href="#">
                                <span>Xem tất cả</span>
                                <IoArrowForward />
                            </a>
                        </div>
                        {hotDestinations.map((dest, index) => (
                            <div key={index} className="group flex gap-4 bg-white p-4 rounded-3xl shadow-sm border border-[#F9DFB3] hover:shadow-md transition-all cursor-pointer hover:border-2">
                                <img alt={dest.name} className="w-32 h-32 rounded-2xl object-cover" src={dest.imageUrl} />
                                <div className="flex-1 py-1">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-headline-md text-xl font-bold">{dest.name}</h4>
                                        <span className="flex items-center text-secondary text-sm font-bold">
                                            <span className="material-symbols-outlined text-[18px] mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> {dest.rating}
                                        </span>
                                    </div>
                                    <p className="font-body-md text-sm text-on-surface-variant line-clamp-2 mt-1">{dest.description}</p>
                                    <div className="mt-3 flex gap-2">
                                        <span className="px-2 py-0.5 bg-[#D5E4CA] text-button-text text-[10px] font-bold rounded-full uppercase">{dest.tag}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExploreMapAndHotSpots;