import { lazy, Suspense } from "react";

const ExploreBuddyMatching = lazy(() => import("../../components/user/ExploreBuddyMatching"));
const ExploreItineraries = lazy(() => import("../../components/user/ExploreItineraries"));
const ExploreMapAndHotSpots = lazy(() => import("../../components/user/ExploreMapAndHotSpots"));

const SectionFallback = () => <div className="h-96 w-full" />;

const ExplorePage = () => {
  const hotDestinations = [
    {
      name: 'Đà Lạt',
      rating: 4.9,
      description: 'Thành phố ngàn hoa với không khí se lạnh.',
      tag: 'Lãng mạn',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbBLJK4C397-UvllinP6xPoc3JRNwkRV9-8dOPITOnYsf3nq1gZQUy-kDo8tXEdy9plhI6iaAQ3bBBj6gqs5v7uPWMQ3LJoIa_-JPxgcaUPUSZbWzaHOTIFJKBwTsgUkfqiWXbuZJJiMxO2I8X4xekQJqkJjrUstzKb0aZIRNpRLC9MK_TliKMwf-LcOvq819KkoCpqHOC_H4VTJ8Y1pMDAZ-dQfpklVccxcPqZ3Mozn-n3kEYo8iNq-cUhDS4V31gtHD8o2Huzt_S',
    },
    {
      name: 'Hội An',
      rating: 4.8,
      description: 'Phố cổ bình yên, nét đẹp văn hóa di sản.',
      tag: 'Văn hóa',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYra-JdF4TUp-ZJKHSoCdoCzAf2wvnSnKbB59Up3klUgavTV-a3iqBcwtQpRH63bYOFfbmAdRbW70KMnbrprd4wZ33jMWUItRPxYAGDZZgA0L7eI78Wd-fkIK3pPuqWMgOId_KPxp_C54zd9XnHXKkvcCzgdHT-38zXMMgISTDEx8d0VsI0UVxLJ89S1dmRiNXuSI6Ku8MYUtbFPsHkx6fDLuZZRQ79Cr85tv6LvP45afInrJWzQ6Ps0dsoyj-vh97V8wQshGsnAkt',
    },
    {
      name: 'Phú Quốc',
      rating: 5.0,
      description: 'Thiên đường nghỉ dưỡng biển xanh cát trắng.',
      tag: 'Biển',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4F3du_M4CWgtO1ZidfkCPKe8zJQpQppBmB-Tk25eDxVl0OOz_LY-FC_U6nWROcQMm5-r57iwC1adY85nrQoahjRU7Ngww_Eqy7VvSDSfPf0x4ZCwVbVLdN1chbJjtu_gBoqSfxg-O7CVhNgF69GMjCHH7HsVuBAZy8foG3SrxN8qYzgYhJro7E6euVgmK_x5bgbqJ6mDIxzb2JbOxpyt_386jZCWkp6gN3FLRVzMynoLrSUl0a2aA76epsNzEOrDAKNrAXH2Ph8Q_',
    },
  ];

  const itineraries = [
    {
      title: 'Khám phá Hà Giang',
      duration: '3 ngày 2 đêm',
      transports: ['Xe máy', 'Xe khách'],
      icons: ['two_wheeler', 'directions_bus'],
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrsbJFXCwSGUSW4pLmGjDehEkrdRcW97E4sZ9PCsxb6-n4WbVMncN1hAfRQZHkwYCsIZ4kkEm5y75-T2rd_7sTcs772H1NpQRNIeCTJgW4KDcOw1-ORkDrdWLsIgyWnVXMo8AA71ETIYlfv9FAEl1D2dHFbnhgzAR-43_7u4TBOmJF4DvYrcAAmUQiSl_7A_O7vDbdLrdThpx6oLTN3KQXoC_l4hjfo9DLCLwQWtRAhoeEj2oJK4pTMd3GzUwHrDumr3UWXxH-y082',
    },
    {
      title: 'Biển xanh Phú Quốc',
      duration: '4 ngày 3 đêm',
      transports: ['Máy bay', 'Ô tô'],
      icons: ['flight', 'directions_car'],
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeAX0u7IXST39WHEFfN37qQM8wx_BlMKOKdDaO_o4rd45Ad7GilbBU14yuFlLM8yzRVtomedtmdhvrDht3r0TfCUzdwKosJ4PYS_a_yQvyxENQB7sOQfDbPGBGokkS8htD1tRbZ4AtS7mqakoEuLfr4v4xYBnvKdirTO5yPxGp8fQfHDWf8Onw6PKhyJ6zoNLzJX3BAprcQbB1_vUUmVdhbHr0lt4FhiTyrXLOluuRM0CrYtNGm_FkViU6xDenZ_Skc310i_QNi7Bp',
    },
    {
      title: 'Đà Lạt Chill Weekend',
      duration: '2 ngày 1 đêm',
      transports: ['Xe riêng'],
      icons: ['directions_car'],
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARjjxs5zEkWXWRwfxLHxHuYckJyfOxmLIyXO6p4xLxUzwE7aKRFGDht2tKSrqlIBmN3_xs8ZveRlpVU2QyqNJk46rovMI7Si_gZR6oOMVk4_y58qWQNXqmMB8nAXdFPUAdgywx2Xn6E0lIsX3B7iZPTT8_jvJUboJwM360dDOgqpO76nFtJSXCeiy1CkvUKiKE4PjAIddOEmmaqqJBc70XXCqhT3ActXc7NCIpbS8gbBXAQnaO-6z8JF7Q3E3XkcavG1iVPuVrW1zf',
    },
  ];

  const companions = [
    {
      name: 'Minh Anh',
      age: 24,
      gender: 'Nữ',
      tags: ['#Hiking', '#Photography', '#Foodie'],
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTbJKBorcal78GpGMAY5pVJyGDmqScGSZveRQgJegI8DxiGB4I90RmC7WWC66Nbdpoj6JAp0EUr7BN-KVaqyh5MhSvhpn6_F1sUmVG8Km1lCKlq7u0v5WQWc4luZhROyxefS99mw-fnYKLY9jou_gaZV8GnB66MmCU3v2MjyclBWB1hFQvPEQQvJazTddxpPfBEk-JRrLEKBRq2ouo4I0B_OW6FGk39W53dd7M-Tw4I4Jg-vfu0Nb9XwE2gxguRgW5GJmlXjyjaAK6',
    },
    {
      name: 'Hoàng Nam',
      age: 28,
      gender: 'Nam',
      tags: ['#Camping', '#Guitar', '#Roadtrip'],
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcA6nwrswrCLUNv_wuyXrhq_lvXO3HYI5dQepqoAabBsIvnvuLAyt1abbp1VR90Un0HsVnpv1i2StYSAo3F4rJ1c-2ezhsgHna00MMFh4YZgG0suAJl9uX5Cphwk7iesObEOQ_vK9wJ_eAMwxfLG_w0-I71NAtwr5BkvStVRPxyTfmDHEjoFy2XZ4_tMsYiejqyqFjB0oQlQ0i07oQsMFJvZhB9jUCRKcWZJaLqur6FRBvowDddm07t77E2K1CROCn0eqmPGMc3kiG',
    },
    {
      name: 'Thanh Hằng',
      age: 26,
      gender: 'Nữ',
      tags: ['#Diving', '#Yoga', '#Solo'],
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTijfpAPG6TUnTFL4c08Ns8J8vFCK52ralMxc46NpjRWZ4_86gZ_8HOTXu2GYM8BNx1AgGWkpdv73P5AHkghFWGme4jYOJiiOYhWh7fbCyczaJspKj5DUdJNnMAw2644J6nu21b4EDMD0OTdf4DsiioBQBAxZsatDydyRKk06FwlXQh-sITM02XrdKkuIMpUdMk7Kz6vPLJ-gdqx_xpiR8i8Co5nlwBkBsgZEFo-e-4KrPE7nJSH92Wzr3swA2wj_g5FfVyR1I5v1F',
    },
  ];

  return (
    <div className="bg-background pt-20">
      <Suspense fallback={<SectionFallback />}>
        <ExploreMapAndHotSpots hotDestinations={hotDestinations} />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ExploreItineraries itineraries={itineraries} />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ExploreBuddyMatching companions={companions} />
      </Suspense>
    </div>
  );
};

export default ExplorePage;