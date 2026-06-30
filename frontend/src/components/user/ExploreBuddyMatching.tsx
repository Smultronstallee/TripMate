import { IoArrowForward } from "react-icons/io5";
interface Companion {
    name: string;
    age: number;
    gender: string;
    tags: string[];
    avatarUrl: string;
}

interface ExploreBuddyMatchingProps {
    companions: Companion[];
}

const ExploreBuddyMatching = ({ companions }: ExploreBuddyMatchingProps) => {
    return (
        <section className="bg-[#FFE5B9]/50 py-12 border-y border-surface-container-highest">
            <div className="w-full px-4 sm:px-10 lg:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
                    <div>
                        <h2 className="font-display-lg text-2xl font-semibold text-text-primary">Tìm bạn đồng hành theo sở thích</h2>
                        <p className="font-body-lg text-base text-text-secondary max-w-2xl mt-4">Kết nối với những người có cùng đam mê để hành trình thêm ý nghĩa.</p>
                    </div>
                    <a className="text-secondary font-label-md flex items-center gap-1 hover:text-primary hover:font-semibold transition-colors" href="#">
                        <span>Xem tất cả ứng viên</span>
                        <IoArrowForward />
                    </a>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {companions.map((user, index) => (
                        <div key={index} className="bg-white rounded-[40px] p-10 shadow-sm hover:shadow-xl transition-all border border-[#F9DFB3] flex flex-col items-center text-center bento-card hover:border-2">
                            <div className="relative mb-8">
                                <img alt={user.name} className="w-32 h-32 rounded-full object-cover ring-4 ring-primary" src={user.avatarUrl} />
                                <div className="absolute bottom-1 right-1 bg-button-text text-white w-10 h-10 rounded-full border-4 border-white flex items-center justify-center">
                                    <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                                </div>
                            </div>
                            <h4 className="font-headline-md text-2xl font-bold mb-1">{user.name}</h4>
                            <p className="text-on-surface-variant font-label-md mb-8">{user.age} tuổi, {user.gender}</p>
                            <div className="flex flex-wrap justify-center gap-3 mb-10">
                                {user.tags.map((tag, i) => (
                                    <span key={i} className="px-5 py-2 bg-[#97480E]/10 text-secondary text-sm font-extrabold rounded-full border-2 border-[#97480E]/20">{tag}</span>
                                ))}
                            </div>
                            <button className="w-full bg-primary text-[#6A2E00] py-4 rounded-2xl font-bold hover:scale-[1.02] transition-transform mt-auto">
                                Kết nối ngay
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExploreBuddyMatching;