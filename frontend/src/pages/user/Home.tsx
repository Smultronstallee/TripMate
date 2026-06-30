import { lazy, Suspense } from 'react';
import Hero from '../../components/user/Hero';

const UpcomingTrip = lazy(() => import('../../components/user/UpcomingTrip'));
const FeaturedCompanion = lazy(() => import('../../components/user/FeaturedCompanion'));
const TripHot = lazy(() => import('../../components/user/TripHot'));
const TrustAndSafety = lazy(() => import('../../components/user/TrustAndSafety'));

const SectionFallback = () => <div className="h-96 w-full" />;

const HomePage = () => {
  return (
    <div className="-mt-20">
      {/* Hero Section */}
      <Hero />

      <div className="relative z-10 bg-background">
        <Suspense fallback={<SectionFallback />}>
          <UpcomingTrip />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <FeaturedCompanion />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <TripHot />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <TrustAndSafety />
        </Suspense>
      </div>
    </div>
  );
};

export default HomePage;