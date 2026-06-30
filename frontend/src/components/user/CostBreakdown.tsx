import React from 'react';

interface CostItem {
    icon: string;
    category: string;
    details: string;
    cost: string;
}

interface CostBreakdownProps {
    costs: CostItem[];
    totalCost: string;
}

const CostBreakdown: React.FC<CostBreakdownProps> = ({ costs, totalCost }) => {
    return (
        <section className="bg-surface-container-high p-8 rounded-[32px]">
            <h2 className="font-headline-lg text-headline-lg mb-8">Dự tính chi phí chi tiết</h2>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-surface-variant/30 mb-8">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-surface-container-low border-b border-surface-variant/50">
                            <th className="px-6 py-4 font-bold text-on-surface text-label-md">Hạng mục</th>
                            <th className="px-6 py-4 font-bold text-on-surface text-label-md">Chi tiết</th>
                            <th className="px-6 py-4 font-bold text-on-surface text-label-md text-right">Chi phí</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-variant/20">
                        {costs.map(item => (
                            <tr key={item.category}>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-lg">{item.icon}</span>
                                        <span className="font-bold text-on-surface">{item.category}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-on-surface-variant text-sm">{item.details}</td>
                                <td className="px-6 py-4 font-bold text-right">{item.cost}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="bg-primary text-white p-6 rounded-2xl flex justify-between items-center shadow-lg shadow-primary/20">
                <div>
                    <p className="font-label-md opacity-80 uppercase tracking-wide">Tổng chi phí dự kiến / người</p>
                    <p className="text-3xl font-extrabold mt-1">{totalCost}</p>
                </div>
                <span className="material-symbols-outlined text-4xl opacity-50">receipt_long</span>
            </div>
        </section>
    );
};

export default CostBreakdown;