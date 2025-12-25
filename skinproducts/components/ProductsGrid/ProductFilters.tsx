'use client';

interface ProductFiltersProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function ProductFilters({ tabs, activeTab, onTabChange }: ProductFiltersProps) {
  return (
    <div className="flex justify-center gap-2 mb-8">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
            activeTab === tab
              ? 'bg-orange-500 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-200'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
