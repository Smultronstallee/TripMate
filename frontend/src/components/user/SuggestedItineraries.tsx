import SuggestionCard from "./SuggestionCard";

// Dữ liệu mẫu cho các thẻ gợi ý
const suggestions = [
    {
        id: 1,
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKTs1hhw5W8gQKbFaJj93zvgZMLrQKQpqZG4gM7ET3PPWu_4y4UMaAN4-4BM84I-Q6FTZlQvPOwotB72QcyWwDsj4SA_J0hnKQBj-HOekdMDx1gt7MxJ9V-5cPDhSNXbFOCne8Zw5OhkLeoOLbv_veKt-sIlUzkU51zB9IJfOtLO5tnM2NLex0STNZQTAM1ZzKCy6k4uc24jSS-FbWVH5Txe6_sULZJAahdtgRRKorBxsFVA4LJA5PvFUJuePAPCN8d4MfYHlYPz55",
        altText: "Camping tại Đà Lạt",
        tags: ["#Camping", "#Relax"],
        title: "Camping tại Đà Lạt",
        duration: "3 ngày 2 đêm",
        author: { initials: "DT", name: "Duy Tùng", rating: "4.9/5.0", color: "bg-tertiary-container" }
    },
    {
        id: 2,
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzN8b-ppqbVSwSr0ftpiHonORhfwigACm7l4JDLsjUQTKUthgn5lpxFhghnTHkFo64dF3qbfNapOK0kNuPWh9IQtGhmKs9JYVRgx2rw0pgUF-AL2QpR65FkwHXHJsfJT5Bf2yYCEkSfzgk3nX4JLrlzV17Aya7gS7DtQvXSZGTPlaVtceB3VXJXFMxaNO_ditqqi8xaE9AR8s3deedptROY9sgWWU5xJWoesnIxOnJb09SELIG4R_QR076q3u5EZrf6lQWllw8_R89",
        altText: "Trekking đỉnh Lảo Thẩn",
        tags: ["#Trekking", "#Adventure"],
        title: "Trekking đỉnh Lảo Thẩn",
        duration: "2 ngày 1 đêm",
        author: { initials: "MK", name: "Minh Khôi", rating: "5.0/5.0", color: "bg-primary-container" }
    }
];

const SuggestedItineraries = () => {
    return (
        <section className="bg-[#FFF2E0] rounded-3xl border border-surface-variant/30 py-12">
            <div className="w-full px-4 sm:px-10 lg:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="material-symbols-outlined text-button-text text-3xl">auto_awesome</span>
                            <h2 className="text-2xl text-text-primary font-semibold">Gợi ý lịch trình dựa trên sở thích</h2>
                        </div>
                        <p className="text-base text-text-secondary mb-4">Chúng tôi nhận thấy bạn thích những chuyến đi mang tính khám phá. Hãy thử những lịch trình được thiết kế riêng này!</p>
                    </div>
                    <div className="flex gap-2">
                        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-[#DBC1B5] hover:border-2 transition-colors">
                            <span className="material-symbols-outlined">chevron_left</span>
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-[#DBC1B5] hover:border-2 transition-colors">
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {suggestions.map((suggestion) => (
                        <SuggestionCard key={suggestion.id} {...suggestion} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SuggestedItineraries;