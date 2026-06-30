import React, { useState } from 'react';
import TripCard from '../../components/user/TripCard';

// Dữ liệu mẫu - bạn có thể thay thế bằng API
const sampleTrips = [
    {
        id: 1,
        title: "Chinh phục cực Bắc - Hà Giang 4 ngày 3 đêm",
        status: "Còn tuyển",
        statusIcon: "check_circle",
        statusColor: "bg-success text-white",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMSDilC1quTmqRkAn64BiW9GLKU0GIyE5vHQGW1PwIrT6aOWPC9p3RTNCJiZlEHFB2qSWt1UwnehNwR03_4JVjCwlNGlsLksc5WmLCA69PeA5EJLYsgh5So5DAu_3XLrmdhGrP0LJvMB5fH7154bOkneXHjlBIimjxpCDRFSJeYsf7XtJIqCL-e50I8WIOLjdzOzAi2a1MrQwonaHk8iAIk-d_mOS-AYffkYD1ofpHsjYKRCZ8kDKIuzdojMpDTZ6yP-EkwxPjTmRB",
        host: {
            name: "Minh Quân",
            avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDzDzAQ2M3iSZ6hn4PaojQJ4pAgm3c08SLlmzpanp8P9MCe-kMnkPHjCvtneEbBway_b2KmYSD3-8_ky-qhFS1kup1gQB52Zb7k0cJLppPDWLZCaC1PcX5wf939D7oDRwTJzBTfyHaa1IUqytdyqcLzWclnRjCljkO6STBbLXpYxcWHW7Ib-_Ww8Klx4o99wcyNQ97IUhsEic-ke7gctFrsIKZYiw_ezI1-KNvV1a9G985pl6Le47PYJeT_MyMCw1cWYpjwnTiX9tH",
        },
        duration: "4 ngày 3 đêm",
        transport: "Xe máy",
        transportIcon: "moped",
        members: 3,
        maxMembers: 5,
        memberAvatars: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDl0lDwiyzQ9Fg1HTTUGL4XTyuicrw_rGOm5hEt74zK4zligkVUNpGjgPKUlokI3xy70lGL_uk3srlCzmNUL3DO804fNrcf4OvqiU4sg8YlFWmm6VU-wzwcqEReX1TxkA-pVS6JhmNKwhkxTLm5tJwiDYH1j03pQqfaRVXM5_C7oJHj5N-S2TteyAFP-R4Jbh3UKdngmH0Pv28uhTKKbRGAuofy_J3BWQvAPHJ9EDJZ4s_36nYhhPdpGbBSmiUzHuDumuTCjlRDL2mv",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA8LuEzEfTCNq9AN0EpImHuXjEFadvobjuSuzzqHFmR_bLmrj_yoLITK4ykrwLXFr1lBYJauojaXAQ5C2eOv_-7zI894Tm6zNz8T_Y5g2lm4Ak_PfIITZ4DN5PiD5Fw1vykN5CFZLhXPl4mTIybVNWwWMJlgVEKtPkI9OqX5wUfMVeYjDkB9OdKAVye1wuoEZhLVYdVdQv4p8IVl7zYtWYEyDRwkIot-12nJcO0_I46Z6aCfvNkr_kxI45L0Kh1C2o5WFkKc267Uwlz",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDZFAfpRhXG4RkHEztu9Xk5mLBqLfq132KZEyrCWOe46sMtF_sLqqhQBGim-iJwOAPnRSntgVR12yOZImn_FXit-rA5IprFFoLcn--FVanwiBvP8COdtHO5w0FL-ZRXRGRPAhsJvdpUlcb8g3uSCqLd4kzFvR6KI2OsJL-EfY48LBtXodDo5KQOqNMlg3wXzdQCx418DPTnDKUbj-yV6K2CWZxO9RkltcMTJLnPnyM0n2m0MiBWrgUVbNkPyfFXLF316TCE6lbtPWFk",
        ],
        cost: "3.500.000đ",
        isClosed: false,
    },
    {
        id: 2,
        title: "Food Tour Hội An - Đà Nẵng dịp cuối tuần",
        status: "Còn tuyển",
        statusIcon: "check_circle",
        statusColor: "bg-success text-white",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPliwPr7WVPYiF-iFM0k_0sLx3FmHgWBgQxXfLpIxoSeQ3E4IN3ffeIblu7LjhlBzMH_mAB-dfC7QLAHr79FU-wM3CvMAlAqeu1QDwqYoG5ggyu9d1sQi0oDVFoWN3kzWheePI4jjxhmc6nlXe9NiTJe0g_Ove-tLE3CP4IKcfjuoZgiuuUAOmOwa5UDZ83os9sS4_tKjxhoKyZP5YZwFn4lxK-Dt5kTmXkVOJxdc1c-5M07ac4mEnDTbUbP_WI_tqsApKf_ihza97",
        host: {
            name: "Linh Chi",
            avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSQNRIS57OLyglqAyPaE9axvTWIljAozvpI79q3a6tQNwYVRTdNWqoGZJDjRoRESLro95SnPYFxRWhQbzIhRQbYmpkRgreBRzb3texMIXycSia5bxbi21L_U8W1OT0sDtb7Fm9TQsmCYegF2QNVyEg-hfbmyh-D43J9FUfxcoc_9X8eqFtzXpGURzZKya0IKOtxa03sOHg2Air3trEc2kVegAljWoXY0zVdaGi9jRS8YAbrgJcmoGTZsQMJ4HSp1g5LHf3EoPr0vVt",
        },
        duration: "3 ngày 2 đêm",
        transport: "Máy bay",
        transportIcon: "flight",
        members: 1,
        maxMembers: 4,
        memberAvatars: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA77jlMhgh87-Xhy4kiEN7PjhD5IMfveVHwXRWbCQiYfqVsnTRYeAfmZw9qOxIRWw8WOO_IXJIi92OWXIyy5p1XdAWOjvuoWRXWTRD-PTeBAKTXTPOs1T_-088_6kRaKu_50-D_ZijW4gcYWXUG6yTbEO_QOyf3nUgywekvzHRd1S3YwHX_xivoIMDri7vmvzI_Kd0fgyoAH5iM8W_wv27BTpWCH7pnD5XZ-nnJhx8q3yrJciLaJS9-OykRWCHy97lC1u7wZwITTaCl",
        ],
        cost: "5.200.000đ",
        isClosed: false,
    },
    {
        id: 3,
        title: "Camping & Săn mây Đà Lạt mộng mơ",
        status: "Đã đủ",
        statusIcon: "group_off",
        statusColor: "bg-black/30 text-white",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAEcrGvhlW4V-kx_9c82MX9neHOTydefTdvpiZvx11iENiqXakNyAZVsj6bVZC3hXeqfy2Xx7HXyi2_uiPZ5Rq61y9oxPjjgkfVXkYYxhi1_aiHl8imycJE9zTK9SGC_k_W8s4HVhxkVtg1jLLwYSFqUJ91Xfi207B_WwQYN4MuNZ4s9BDlT4OTS4xkkk8Sxsv0Kw3hF6KXgOVEswJAWANo_xxurcrm5fKYLAQhhIh4Tpc2ARfNijNhFpLk_ozlZEKHVrExbIgtqwX",
        host: { name: "Ẩn danh", avatarUrl: "" }, // Host ẩn
        duration: "2 ngày 1 đêm",
        transport: "Xe khách",
        transportIcon: "directions_bus",
        members: 6,
        maxMembers: 6,
        memberAvatars: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBNHwoNP0VoxmQpToHJvwEvzEr4pwjGtSH-p567wDST7Tk62NFmz-tYc7ZjOBBQ-AaAD6-QUKrzgP5pgFJaHKeyp_y6NI8FNkaOQvwdU-OhUTzts-wZ-G2rtlafM1DqOnFIRJHe1eB2-djzS-VFwRb-k95i_9xXbG9vKa3eROiVOPKuvi9aQnJ45p7YoGvst-4hAY0fSTrmtG1winiLFdD6BkAVgKdw-ofluM1jF2PEqnry24XBsxkMGm96ze0ldSo24Xje2nw6cgQb",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCDbor6mqkFLyKETSnar78ygwW9PmPPCRWfqXfknvbyEjn39Obs-rO7ZfZ9O10ytldr2qfezJo7CYiyJV74SvpXIiSoJtGTaRhGuPqJ7VHeT2JDIK_MsOv550Pw9c99H83ol9BjAT5KGUGiMKBjMaDnCo4ThM0scJt2FFD8TsdGknGFjAkfndi-Eq74QoGhRn-_6Mx5Sk35zwWgIL7OGCs9Uu7-5_CJhvdn_n0cw6hWzarqh59g4ccI7SxpWMODvt3138dXPKeMgaUD",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBzwnKyG6MIaNOirhopn-pVH8Ov0CGZJ7U_TM8WJrjy7497s23VYzimguO9w9Lvl0tG1l_3ve-wBWXaXwahKI3IJTx8QlUJXlB9O0L8N7ZElBR7nxAO9q06WZBENniHYg9sROmvG-D22AmXJoY0FwsrgI1BUaEZN2-RSXXr5FcUlgfoWpH2BrRvv0J30StEKr4C-QgL35b-_C-O9k4YsAfwuOUDq1_R6iZA4jfHqW7TX1Yv-ctSdjQYoLH3bDA36zV-QLOcCPNPh_mq",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuC93Paq6vVUYrUopZi1ENkxbZV4aIqs8yQvWQ-P73pWyQYiWEYWB-FJa3PO7Zzk79o31di0KWQulKKr1WyFu0yya9ezX6A2K_Ru-0TKhZBBDNtMZX-1G5-d3c-xGOHYCpuQeDek9Bun4MggYN0OUtxg-gd3Im7DfGV-shPR5VmK83DeFykKcZxQcXGMsz1J1m14a_adZ8-S4xhT0wiBQzdRXOY_WJVl9CJHdxo5H6agESqP0nwlhBMbLNKZsx_ZjEsRwgBPP_04RXzl",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA6rY2Vpd8G5FDWy4KK-BpYEsqeqCouVAjhSrV9UKffeOTk7Ex0hJ99yKVPdlZlvVRwsb2IbpnsiSrfUiii0QwbC2AgbHMFXh7FOJu1mG3ZzrZmPIDMCyyiUS_fCELLWgLX58k1mqMtHutLW8QZFKv3dzEeGsU4NEUNVytepOL8XjdVUwKBdbxsfo8-wBIaxLLdix3i8fNWXQqCyBZityR-MyT_VERt2B3rkWwnsz_kqlNbIFLlD59wOZFdSk6GffY6sPcXpKxRM36b",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuD9NH7YO6_aT8o0yCkfnFjB7amN6dolF621s4gJvjf5gNG0WXQlUul75O-iVoq-s3Nqu8Z8jQaG1duYDDu7xf_Ja4NH_7ui9iKJoXGQji4kuwSATrqgiNVGvt4j6Mfdsy9yIUH62ql_koN38q96rItoWKP2YinGDJfGSC7OMjWEfC8bapTzU9NCRBR9xEXVoGDZNNHUjATtpk84SLKpeZzyEZeOWBz7Ws-luxVzUOIP0q6cQa76u9pYxySn5y3csqGf47-PZyn4wHwe",
        ],
        cost: "2.100.000đ",
        isClosed: true,
    },
    {
        id: 4,
        title: "Nghỉ dưỡng 5 sao Phú Quốc - Tìm bạn đồng hành",
        status: "Còn tuyển",
        statusIcon: "check_circle",
        statusColor: "bg-success text-white",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2whm3kKsY2r3eWHV5ev0WtoLOND2S1bC1UxWXMQmfD0K258b0s8RnbVh5R8gk1s1J05aNXxQhyIVTA25F8SPkc92vo8dYiz1jeGjVSdMk_qQsGMu5hdt0h3UsQbkK7Yn0ntatp4RMww1EQvsLHSJOwkTsLYdTYLMMmasKufxZGf9tHoW9TarL544nJ9Q1Zk3izjj_SkAbV6mYEFD9cHFYHu3RnOWbi9CfbXNZrRsx9WFcd3IzAvrU3t--6CbVoQzblFO12xTZ1gED",
        host: {
            name: "Gia Bảo",
            avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmMPTTHgRNockBHUl_di1-MNThC6-jMUk6ZfGAhAW3Z7Y7Y-t6y3cvJZtrpyHPl61q0TTm2k0k-Fby_nqPjyE0rD77uOlmoIFLu489yCfnFuFXyd1Qblu559iF8JB6XyaHOKHeKsH3j6-gYlfBAy3o1DlqysRU4VXCouKY-pQVZ1L4cNXe8_NapdR7fcBxq9VVqMdEa_ncX1oFRMT44TVQ4OGtw1NNggh1mcHBv0hxzfOSRD9zjS1iIGHvoF7STZGDxvaqILNHyhFH",
        },
        duration: "5 ngày 4 đêm",
        transport: "Máy bay",
        transportIcon: "flight",
        members: 2,
        maxMembers: 4,
        memberAvatars: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCkVSeV1ywS4e7SPWrwSNmF-cW29eIwmhVMYlupYG-oHUYSASWGY0PtbCf8RNWFgSM8hcEqKQfsrswSfkgRWvvxg3iuuysvpQNqG_L8XUbg3msBLPR3ODzhnsg3mnTtf-kCd7SWkD2qVPinZP30uqAQAXDXBeBtJKzm1ulB9NXQQ8HW1Rr7xopTvPJq3v4LkYv2IVMpiTMyVm-jwThF1la6-fNuygdKHWS0i06E7KJkbqPT3RBKvWRjqT3xQ9dmESL-evewW0rlercb",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDCeVMMbTttynbqNS657s6kGcBwVMKxC9qhB4H_jEeHx-Fv-4P8tKM-JI4UHclZOQGQdt8I3-0cfCIRCwGj29S-gY8LCj8rAzF_d4JdHSID9M8ghRhvnCbW1SUi_wN8Yinqwq4Q-2WJ4ezwuHfvZFdyoWDPBSVcxoLycgbfDWLQMiDZupsep8rEtTpIHS0uGFTK46hRXI37N-ttF9SpbV7JyHwUiLLLvEjL9uAXu6uUoUCo2mrFOBjPrtE5uN36kfm2c3Hzlw2E_tk8",
        ],
        cost: "12.000.000đ",
        isClosed: false,
    },
];

const TripPage = () => {
    const [genderFilter, setGenderFilter] = useState('Không yêu cầu');

    return (
        <main className="flex-grow w-full max-w-max-width mx-auto px-4 md:px-margin-desktop pt-[100px] pb-8">
            <div className="flex flex-col lg:flex-row gap-6">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-96 flex-shrink-0 ">
                    <div className="bg-[#FFF2E0] rounded-xl p-6 sticky top-24 shadow-sm border border-surface-container">
                        <h2 className="text-2xl text-text-primary mb-6">Bộ lọc tìm kiếm</h2>
                        <div className="space-y-6">
                            {/* Destination */}
                            <div>
                                <label className="block text-base text-text-secondary mb-2">Điểm đến</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">location_on</span>
                                    <input className="w-full pl-10 pr-4 py-3 bg-surface border border-[#DBC1B5] rounded-lg  outline-none transition-all text-body-md hover:border-2" placeholder="Bạn muốn đi đâu?" type="text" />
                                </div>
                            </div>
                            {/* Date Range */}
                            <div>
                                <label className="block text-base text-text-secondary mb-2">Thời gian</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label htmlFor="startDate" className="text-xs text-text-secondary">Từ ngày</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">calendar_month</span>
                                            <input id="startDate" className="w-full pl-10 pr-2 py-3 bg-surface border border-[#DBC1B5] rounded-lg outline-none transition-all text-body-md hover:border-2" type="date" />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="endDate" className="text-xs text-text-secondary">Đến ngày</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">calendar_month</span>
                                            <input id="endDate" className="w-full pl-10 pr-2 py-3 bg-surface border border-[#DBC1B5] rounded-lg outline-none transition-all text-body-md hover:border-2" type="date" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Cost Range */}
                            <div>
                                <label className="block text-base text-text-secondary mb-2">Chi phí dự kiến (VND)</label>
                                <input className="w-full h-2 bg-[#F9DFB3] rounded-lg appearance-none cursor-pointer accent-primary" type="range" />
                                <div className="flex justify-between mt-2 text-label-sm text-outline">
                                    <span>0đ</span>
                                    <span>20.000.000đ+</span>
                                </div>
                            </div>
                            {/* Member Count */}
                            <div>
                                <label className="block text-base text-text-secondary mb-2">Số lượng thành viên</label>
                                <div className="flex items-center gap-4">
                                    <button className="w-10 h-10 flex items-center justify-center border border-[#DBC1B5] rounded-lg hover:border-2 transition-colors"><span className="material-symbols-outlined">remove</span></button>
                                    <span className="text-body-md font-bold">0</span>
                                    <button className="w-10 h-10 flex items-center justify-center border border-[#DBC1B5] rounded-lg hover:border-2 transition-colors"><span className="material-symbols-outlined">add</span></button>
                                </div>
                            </div>
                            {/* Gender Requirement */}
                            <div>
                                <label className="block text-base text-text-secondary mb-2">Yêu cầu thành viên</label>
                                <div className="flex flex-wrap gap-2">
                                    {['Không yêu cầu', 'Nam', 'Nữ'].map(gender => (
                                        <label key={gender} className="cursor-pointer">
                                            <input
                                                type="radio"
                                                name="gender"
                                                className="hidden peer"
                                                checked={genderFilter === gender}
                                                onChange={() => setGenderFilter(gender)}
                                            />
                                            <span className="px-4 py-2 rounded-full border border-[#DBC1B5] peer-checked:bg-primary peer-checked:text-[#6A2E00] peer-checked:border-primary-container text-label-md transition-all block">{gender}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            <button className="w-full bg-secondary text-white py-4 rounded-xl font-semibold hover:shadow-lg active:scale-[0.98] transition-all">
                                Áp dụng bộ lọc
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <section className="flex-grow">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h1 className="text-2xl text-text-primary">Khám phá các chuyến đi</h1>
                            <p className="text-base text-text-secondary mt-1">Tìm đồng đội lý tưởng cho hành trình của bạn</p>
                        </div>
                    </div>

                    {/* Trips Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {sampleTrips.map(trip => (
                           <TripCard key={trip.id} {...trip} />
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-12 flex justify-center items-center gap-2">
                        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant text-outline hover:border-primary hover:text-primary transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-on-primary font-bold">1</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-colors">2</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-colors">3</button>
                        <span className="text-outline mx-2">...</span>
                        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-colors">10</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant text-outline hover:border-primary hover:text-primary transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default TripPage;