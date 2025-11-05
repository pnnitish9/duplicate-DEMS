import React from 'react';
import Icon from '../../../components/AppIcon';

const EventCategories = ({ selectedCategory, onCategorySelect }) => {
  const categories = [
    {
      id: 'all',
      name: 'All Events',
      icon: 'Grid3X3',
      count: 156,
      color: 'text-text-primary',
      bgColor: 'bg-muted'
    },
    {
      id: 'academic',
      name: 'Academic',
      icon: 'GraduationCap',
      count: 42,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 'cultural',
      name: 'Cultural',
      icon: 'Palette',
      count: 28,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      id: 'sports',
      name: 'Sports',
      icon: 'Trophy',
      count: 35,
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      id: 'workshop',
      name: 'Workshops',
      icon: 'Wrench',
      count: 24,
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      id: 'seminar',
      name: 'Seminars',
      icon: 'Presentation',
      count: 18,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      id: 'social',
      name: 'Social',
      icon: 'Users',
      count: 31,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100'
    }
  ];

  return (
    <div className="bg-card rounded-xl border border-border p-6 elevation-subtle">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Categories</h2>
        <Icon name="Filter" size={20} className="text-text-secondary" strokeWidth={2} />
      </div>
      <div className="space-y-2">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => onCategorySelect(category?.id)}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition-smooth hover-lift ${
              selectedCategory === category?.id
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'hover:bg-muted'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                selectedCategory === category?.id 
                  ? 'bg-white/20' 
                  : category?.bgColor
              }`}>
                <Icon 
                  name={category?.icon} 
                  size={16} 
                  strokeWidth={2}
                  className={selectedCategory === category?.id ? 'text-white' : category?.color}
                />
              </div>
              <span className={`font-medium ${
                selectedCategory === category?.id 
                  ? 'text-primary-foreground' 
                  : 'text-text-primary'
              }`}>
                {category?.name}
              </span>
            </div>
            
            <span className={`text-sm px-2 py-1 rounded-full ${
              selectedCategory === category?.id
                ? 'bg-white/20 text-primary-foreground'
                : 'bg-muted text-text-secondary'
            }`}>
              {category?.count}
            </span>
          </button>
        ))}
      </div>
      {/* Quick Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-primary">156</p>
            <p className="text-xs text-text-secondary">Total Events</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-success">89</p>
            <p className="text-xs text-text-secondary">This Week</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCategories;