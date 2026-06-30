import React from 'react';

interface Activity {
    time: string;
    title: string;
    cost: string;
    description: string;
    tags: { icon: string; label: string; }[];
}

interface ItineraryDay {
    day: string;
    title: string;
    activities: Activity[];
}

interface TripTimelineProps {
    itineraryDays: ItineraryDay[];
}

const TripTimeline: React.FC<TripTimelineProps> = ({ itineraryDays }) => {
    return (
        <section>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-8">Lịch trình chi tiết</h2>
            {itineraryDays.map(day => (
                <div key={day.day} className="mb-12">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="bg-primary text-white w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg">{day.day}</div>
                        <h3 className="font-headline-md text-headline-md">{day.title}</h3>
                    </div>
                    <div className="space-y-8 pl-6 relative">
                        {day.activities.map((activity, index) => (
                            <div key={index} className={`relative ${index < day.activities.length - 1 ? 'itinerary-line' : ''}`}>
                                <div className="absolute -left-[19px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background z-10"></div>
                                <div className="flex flex-col md:flex-row md:items-start gap-4">
                                    <div className="min-w-[100px] font-label-md text-primary uppercase pt-0.5">{activity.time.includes("08") || activity.time.includes("09") ? "Sáng" : activity.time.includes("14") ? "Chiều" : "Tối"}</div>
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-surface-variant/30 flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="block text-primary font-bold text-sm mb-1">{activity.time}</span>
                                            <h4 className="font-bold text-lg">{activity.title}</h4>
                                            <span className="text-on-surface-variant font-label-sm">{activity.cost}</span>
                                        </div>
                                        <p className="text-on-surface-variant mb-4 font-body-md">{activity.description}</p>
                                        <div className="flex gap-2">
                                            {activity.tags.map(tag => (
                                                <span key={tag.label} className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs flex items-center gap-1">
                                                    <span className="material-symbols-outlined text-sm">{tag.icon}</span> {tag.label}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    );
};

export default TripTimeline;