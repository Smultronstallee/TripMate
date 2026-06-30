import { useState } from 'react';
import TripCard from '../../components/user/TripCard'; // Import TripCard
import SuggestedItineraries from '../../components/user/SuggestedItineraries';

// Dữ liệu mẫu cho các chuyến đi đã yêu thích
// Trong thực tế, bạn sẽ lấy dữ liệu này từ API
const initialFavoriteTrips = [
    {
        id: 1,
        title: "Chinh phục cực Bắc Hà Giang",
        status: "Còn tuyển",
        statusIcon: "check_circle",
        statusColor: "bg-success text-white",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMSDilC1quTmqRkAn64BiW9GLKU0GIyE5vHQGW1PwIrT6aOWPC9p3RTNCJiZlEHFB2qSWt1UwnehNwR03_4JVjCwlNGlsLksc5WmLCA69PeA5EJLYsgh5So5DAu_3XLrmdhGrP0LJvMB5fH7154bOkneXHjlBIimjxpCDRFSJeYsf7XtJIqCL-e50I8WIOLjdzOzAi2a1MrQwonaHk8iAIk-d_mOS-AYffkYD1ofpHsjYKRCZ8kDKIuzdojMpDTZ6yP-EkwxPjTmRB",
        host: {
            name: "Nguyễn Minh",
            avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDzDzAQ2M3iSZ6hn4PaojQJ4pAgm3c08SLlmzpanp8P9MCe-kMnkPHjCvtneEbBway_b2KmYSD3-8_ky-qhFS1kup1gQB52Zb7k0cJLppPDWLZCaC1PcX5wf939D7oDRwTJzBTfyHaa1IUqytdyqcLzWclnRjCljkO6STBbLXpYxcWHW7Ib-_Ww8Klx4o99wcyNQ97IUhsEic-ke7gctFrsIKZYiw_ezI1-KNvV1a9G985pl6Le47PYJeT_MyMCw1cWYpjwnTiX9tH",
        },
        duration: "4 ngày 3 đêm",
        transport: "Ô tô",
        transportIcon: "directions_car",
        members: 8,
        maxMembers: 10,
        memberAvatars: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDvgKNnBc0VVI5OLxdUWOn4ze5FpeYs1_U4KC-xyuhgLcVoXhDELN7P3E5ppNllTlpUqkpcHY-tccgGTGc85esL1p4KhT0UaGAiydOrNr7B2ha26YTu79-x1rvtYF6S7RVls5KsWiYhOmXSsm5Yc9WcmXg7bDlnJb4ATeQ4-dT6AKuLZ5lUaW5rdupxWdknKWUa0PhLh5OxqJZ7FSv_SLkA3g2fn7CEd29iw-NmbcSdu-tpYibOgWsGe7Uz5zOLET6e5kCU_IeyjaVX",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAaUjUfPuk0GlNq0rmTnJMCp1x_YbOcqhr7vUMZqLqm6KHJCUN3NDuzOkRLgYll8TuVpi0F9hMTd7neltxJgJ0PWJwZ_ZvrZU8FCV52NTi60Fx9Hdx5Ov258kHHQ5_7_BGS03OftkfqwiuFtrTh_TV-3wKVQnd19J-WB9VFG1tWyqOuY_gJiFIzesi2PjlK85zsD8UGpMXgQvrqLxdwIjoame40PU15jwh5A8pR2Y5sx2Gu5G9C5ymoE7R0zr7C3G6keOSub_Gjz-Oj",
        ],
        cost: "3.500.000đ",
        isClosed: false,
    },
    // Bạn có thể thêm các chuyến đi yêu thích khác ở đây
];

const FavoriteTripPage = () => {
    // State để quản lý danh sách các chuyến đi yêu thích
    const [favoriteTrips, setFavoriteTrips] = useState(initialFavoriteTrips);

    // Hàm xử lý khi người dùng bỏ yêu thích một chuyến đi
    const handleToggleFavorite = (tripId: number) => {
        setFavoriteTrips(prevTrips => prevTrips.filter(trip => trip.id !== tripId));
    };

    return (
        <>
            <main className="max-w-max-width mx-auto pt-[100px] pb-12">
                {/* Header Section */}
                <div className="w-full px-4 sm:px-10 lg:px-12">
                    <div className="mb-12">
                        <h1 className="text-2xl text-secondary mb-2">Danh sách yêu thích của bạn</h1>
                        <p className="text-base text-text-secondary">Lưu trữ và quản lý những chuyến đi mơ ước của bạn tại một nơi duy nhất.</p>
                    </div>
                </div>
                {/* Section 1: Saved Trips */}
                <div className="w-full px-4 sm:px-10 lg:px-12">
                    <section className="mb-16">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-secondary text-3xl">bookmark_heart</span>
                                <h2 className="text-2xl text-text-primary">Chuyến đi đã lưu</h2>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {favoriteTrips.length > 0 ? (
                                favoriteTrips.map(trip => (
                                    <TripCard key={trip.id} {...trip} isFavorite={true} onToggleFavorite={handleToggleFavorite} />
                                ))
                            ) : (
                                <p className="col-span-full text-center text-on-surface-variant">Bạn chưa có chuyến đi yêu thích nào.</p>
                            )}
                        </div>
                    </section>
                </div>
                <SuggestedItineraries />
            </main>
        </>
    );
};

export default FavoriteTripPage;