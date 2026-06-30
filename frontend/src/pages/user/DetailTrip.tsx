import React from 'react';
import TripTimeline from '../../components/user/TripTimeline';
import CostBreakdown from '../../components/user/CostBreakdown';

// Dữ liệu mẫu - bạn có thể thay thế bằng API
const tripData = {
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzz5_4Od_z0B3uTJOSNeFJDLTK-fEdyi224u_gmpXotNeqP5uYjrS09Mtfz-puHh1Rs3CJyxAy2djzkCmSnP_2CI7kGrMTTkdI43ay6ycWrzFAsGH1wYI9k7OJFEIEwpFSdY9aKAiXAmYjRqEnb9ZWK567HzpPboQRLOkFIEOO64ct_Pwyl-_f48lpEvAy0JqDjH5cVCckE1p_SFctd_OHLUt57jQ6R9Gd9D9XcdOyY1a7Hp_zvmf4vntcjwcDGV4G-_ronjvkk8wZ",
    tags: ["Hà Giang", "3 Ngày 2 Đêm"],
    title: "Chinh phục cực Bắc - Hà Giang 3 ngày 2 đêm",
    date: "15/05 - 17/05/2024",
    members: 4,
    maxMembers: 6,
};

const requirements = {
    audience: "Nam & Nữ",
    request: "Không yêu cầu",
    estimatedCost: "3.200.000đ/ng",
};

const itineraryDays = [
    {
        day: "01",
        title: "Ngày 1: Hà Nội - Hà Giang - Quản Bạ",
        activities: [
            { time: "08:00", title: "Khởi hành & Di chuyển", cost: "550.000đ", description: "Tập trung tại bến xe Mỹ Đình, di chuyển bằng xe giường nằm cao cấp lên TP. Hà Giang.", tags: [{ icon: "directions_bus", label: "Xe khách" }, { icon: "restaurant", label: "Bữa sáng tự túc" }] },
            { time: "14:30", title: "Cổng trời Quản Bạ & Núi Đôi", cost: "200.000đ", description: "Check-in cột mốc số 0, sau đó nhận xe máy di chuyển đi Quản Bạ. Ngắm nhìn toàn cảnh thị trấn từ Cổng trời.", tags: [{ icon: "motorcycle", label: "Xe máy" }] },
            { time: "19:00", title: "Thưởng thức Thắng Cố", cost: "250.000đ", description: "Ăn tối tại nhà hàng địa phương với đặc sản Thắng Cố và rượu ngô. Nghỉ đêm tại homestay người Dao.", tags: [{ icon: "home", label: "Homestay" }] }
        ]
    },
    {
        day: "02",
        title: "Ngày 2: Yên Minh - Đồng Văn - Mã Pí Lèng",
        activities: [
            { time: "08:30", title: "Phố Cáo & Dốc Thẩm Mã", cost: "150.000đ", description: "Vượt dốc Thẩm Mã huyền thoại, check-in Phố Cáo với những ngôi nhà trình tường cổ kính.", tags: [{ icon: "photo_camera", label: "Check-in" }] },
            { time: "14:00", title: "Đèo Mã Pí Lèng & Sông Nho Quế", cost: "450.000đ", description: "Chinh phục một trong \"Tứ đại đỉnh đèo\", đi thuyền trên sông Nho Quế ngắm hẻm Tu Sản.", tags: [{ icon: "directions_boat", label: "Đi thuyền" }] }
        ]
    },
    {
        day: "03",
        title: "Ngày 3: Đồng Văn - Lũng Cú - Hà Nội",
        activities: [
            { time: "09:00", title: "Cột cờ Lũng Cú", cost: "100.000đ", description: "Chạm tay vào cột mốc cực Bắc của Tổ quốc, ngắm nhìn biên giới từ trên cao.", tags: [] },
            { time: "15:30", title: "Trở về Hà Nội", cost: "550.000đ", description: "Di chuyển về TP Hà Giang, ăn tối và lên xe khách giường nằm về lại Mỹ Đình.", tags: [] }
        ]
    }
];

const costBreakdown = [
    { icon: "directions_bus", category: "Di chuyển", details: "Xe khách khứ hồi, thuê xe máy & xăng xe", cost: "1.200.000đ" },
    { icon: "bed", category: "Lưu trú", details: "Homestay tại Quản Bạ & Đồng Văn (2 đêm)", cost: "1.000.000đ" },
    { icon: "restaurant", category: "Ăn uống", details: "8 bữa chính & bữa phụ dọc đường", cost: "1.000.000đ" },
    { icon: "confirmation_number", category: "Hoạt động", details: "Vé tham quan, thuyền sông Nho Quế", cost: "300.000đ" },
];

const hostInfo = {
    name: "Linh Nguyễn",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZ0emetqCDeB1mBcAHnkYwhOuSJ4XhJIMh5g7YT3dy-T3MM9CfN_lSN8GyPwmDQrKs2g4tgC1rmLo7a3XGw03dCW3--zrnhXgZmJ5GGPr9wIJ4yTho6GVX7nzWKJXPVWKSlwv-MlLE8Ow4tGYsHfL5RaAwuXNEUOJgc3ZloyYMbHBzm6j02vD1fnIE7CmgRy5Pa5NBDedCWfNbGZYDlaRAXHikDXCw_1bDbQiM22Lz_u1G46DDkpdoKn7ETA9U-Vom395FuzRC83lX",
    age: 24,
    gender: "Nữ",
    tripCount: 12,
    rating: "4.9/5",
};

const members = [
    { avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1ruLJqK198IQkS1zq6zOiLqKhD_ZCuwFwWoTCjhMzorTFzbwAiar6xRyXeD-kOxZkylyXwGiGX7EhwzTmpgEunNcBWVAk6tkFCPgbVhRA3TcEkGlcw9_2cvd-6yhSqodkn_qPTUCA2XlLEYqO_39jbnVHQ-ab5t2jGA71QGfsW1556Bg1oyZNJBB6nppzaFGB-AgRraxTGAhESxxHqKp_IDaGmbo6-684C6hV_ymNVyeJX7T2QFXlk6uPzEZjZazKHCjTUc_OpzIG" },
    { avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcXHfkP_z2DO4A5TIE-HwPwhhOkp95PLKDytPo87fufJ_rMe5VlYb7Og5BtzB-HfUxbmXtGpgNvbqTDsRiy93fCzeEFRFC5qrj7zM9aRBtvx0TCaes3oLrs7KP3xjMFGKpht0ChcA3gxolXbG8TsNODjLDp5U-HJBcrpYQgLhVJE9xsFITNE6RZDHH2oqJ4FnNq8HeUh3PAQaAmQtz-rAEThpK08LDYInQTMNWOLbQ8cQ8bpmKqkPVmW_9VY2QjjvB7nZALMi98H6a" },
    { avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDk25RJaRnWfRYfd5c9QqjoVCiLtzYTgNyewJD2iVqZ8KlGSrv_MZKZyVF8RNPq_R656qhfYpJ0A2jTKzkrzQG0TOyfbngpaWHdiHzPyM5WcE1A4IziXLSsbbG1lEk6pLpGFWP9RMTnLYxKQyxVt8z-KjNSv_5c4RFMQU0ELrYGj0mhQVRJW61lxumGy6_vuGOFuoD954G9CiPrGF_gVyB0oheQn_1DCBC7xwlO-5d87bbDyGk_-_V-yovqdyj5oDRtA41lJ5LH38MC" },
];

const DetailTripPage = () => {
    return (
        <main className="max-w-max-width mx-auto px-4 md:px-8 py-8 pt-28">
            {/* Hero Section */}
            <section className="relative h-[450px] md:h-[550px] rounded-[32px] overflow-hidden mb-12 shadow-xl">
                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('${tripData.heroImage}')` }}></div>
                <div className="absolute inset-0 hero-gradient"></div>
                <div className="absolute bottom-12 left-12 right-12 text-white">
                    <div className="flex gap-2 mb-4">
                        <span className="bg-tertiary text-white px-4 py-1 rounded-full text-label-sm font-label-sm uppercase tracking-wider">{tripData.tags[0]}</span>
                        <span className="bg-primary-container text-on-primary-container px-4 py-1 rounded-full text-label-sm font-label-sm uppercase tracking-wider">{tripData.tags[1]}</span>
                    </div>
                    <h1 className="font-display-lg text-white mb-2 leading-tight">{tripData.title}</h1>
                    <div className="flex items-center gap-6 opacity-90">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-xl">calendar_today</span>
                            <span className="font-body-md text-body-md">{tripData.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-xl">group</span>
                            <span className="font-body-md text-body-md">{tripData.members}/{tripData.maxMembers} Thành viên</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
                {/* Left Column: Itinerary & Details */}
                <div className="lg:col-span-8 space-y-12">
                    {/* Requirements Section */}
                    <div className="bg-surface-container-low p-6 rounded-3xl flex flex-wrap gap-8 items-center border border-surface-variant">
                        <div className="flex items-center gap-3">
                            <div className="bg-surface-container-high p-2 rounded-xl"><span className="material-symbols-outlined text-primary">person_check</span></div>
                            <div>
                                <p className="text-on-surface-variant font-label-sm text-label-sm">Đối tượng</p>
                                <p className="font-headline-md text-headline-md text-primary">{requirements.audience}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="bg-surface-container-high p-2 rounded-xl"><span className="material-symbols-outlined text-primary">verified_user</span></div>
                            <div>
                                <p className="text-on-surface-variant font-label-sm text-label-sm">Yêu cầu</p>
                                <p className="font-headline-md text-headline-md text-primary">{requirements.request}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="bg-surface-container-high p-2 rounded-xl"><span className="material-symbols-outlined text-primary">payments</span></div>
                            <div>
                                <p className="text-on-surface-variant font-label-sm text-label-sm">Dự kiến</p>
                                <p className="font-headline-md text-headline-md text-primary">{requirements.estimatedCost}</p>
                            </div>
                        </div>
                    </div>

                    <TripTimeline itineraryDays={itineraryDays} />
                    <CostBreakdown costs={costBreakdown} totalCost="3.500.000 VNĐ" />
                </div>

                {/* Right Column: Sidebar */}
                <aside className="lg:col-span-4 space-y-8">
                    <div className="sticky-sidebar space-y-8">
                        {/* Host Info Card */}
                        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-surface-variant/50">
                            <h3 className="text-on-surface-variant font-label-sm uppercase mb-4 tracking-wider">Chủ bài đăng</h3>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md">
                                    <img alt={`${hostInfo.name} Avatar`} className="w-full h-full object-cover" src={hostInfo.avatar} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-1.5">
                                        <p className="font-bold text-lg">{hostInfo.name}</p>
                                        <span className="material-symbols-outlined text-blue-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                                    </div>
                                    <p className="text-on-surface-variant text-sm">{hostInfo.age} tuổi • {hostInfo.gender}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div className="bg-surface-container-low p-3 rounded-xl">
                                    <p className="text-xs text-on-surface-variant">Chuyến đi</p>
                                    <p className="font-bold">{hostInfo.tripCount}</p>
                                </div>
                                <div className="bg-surface-container-low p-3 rounded-xl">
                                    <p className="text-xs text-on-surface-variant">Đánh giá</p>
                                    <p className="font-bold">{hostInfo.rating}</p>
                                </div>
                            </div>
                        </div>

                        {/* Members List */}
                        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-surface-variant/50">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-on-surface-variant font-label-sm uppercase tracking-wider">Thành viên ({tripData.members}/{tripData.maxMembers})</h3>
                                <a className="text-primary text-xs font-bold hover:underline" href="#">Tất cả</a>
                            </div>
                            <div className="grid grid-cols-4 gap-3">
                                {members.map((member, index) => (
                                    <div key={index} className="relative group">
                                        <img alt={`Member ${index + 1}`} className="w-full aspect-square rounded-xl object-cover ring-2 ring-transparent group-hover:ring-primary transition-all" src={member.avatar} />
                                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                                    </div>
                                ))}
                                <div className="w-full aspect-square rounded-xl bg-surface-container-low border-2 border-dashed border-surface-variant flex items-center justify-center text-on-surface-variant">
                                    <span className="material-symbols-outlined text-xl">add</span>
                                </div>
                            </div>
                        </div>

                        {/* Action Card */}
                        <div className="bg-white p-6 rounded-[24px] shadow-lg border-2 border-primary-container/20">
                            <div className="mb-6">
                                <label className="block text-on-surface-variant font-label-sm uppercase tracking-wider mb-2">Lời nhắn cho chủ bài</label>
                                <textarea className="w-full h-24 bg-surface-container-low border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary-container resize-none" placeholder="Hãy giới thiệu một chút về bản thân bạn..."></textarea>
                            </div>
                            <button className="w-full bg-primary-container text-on-primary-container font-bold py-4 rounded-2xl shadow-lg shadow-primary-container/20 hover:scale-[1.02] active:scale-95 transition-all mb-4">
                                Tham gia ngay
                            </button>
                            <div className="relative mt-8 group">
                                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-2xl text-center p-4">
                                    <span className="material-symbols-outlined text-primary mb-2">lock</span>
                                    <p className="text-xs font-bold text-on-surface">Tính năng bị khóa</p>
                                    <p className="text-[10px] text-on-surface-variant">Tham gia chuyến đi để bắt đầu trò chuyện</p>
                                </div>
                                <div className="opacity-30 flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-surface-container"></div>
                                    <div className="flex-1 bg-surface-container h-8 rounded-full"></div>
                                </div>
                                <div className="opacity-30 flex gap-3 mt-2 flex-row-reverse">
                                    <div className="w-8 h-8 rounded-full bg-surface-container"></div>
                                    <div className="flex-1 bg-surface-container h-8 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default DetailTripPage;