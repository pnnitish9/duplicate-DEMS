import React from 'react';
import Icon from '../../../components/AppIcon';

const FilterTabs = ({ activeFilter, onFilterChange, ticketCounts }) => {
  const filters = [
    {
      id: 'all',
      label: 'All Tickets',
      icon: 'Ticket',
      count: ticketCounts?.all
    },
    {
      id: 'active',
      label: 'Active',
      icon: 'CheckCircle',
      count: ticketCounts?.active
    },
    {
      id: 'upcoming',
      label: 'Upcoming',
      icon: 'Clock',
      count: ticketCounts?.upcoming
    },
    {
      id: 'expired',
      label: 'Past Events',
      icon: 'Archive',
      count: ticketCounts?.expired
    }
  ];

  return (
    <div className="flex space-x-2 mb-6 overflow-x-auto scrollbar-hide">
      {filters?.map((filter) => (
        <button
          key={filter?.id}
          onClick={() => onFilterChange(filter?.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-smooth hover-lift ${
            activeFilter === filter?.id
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-text-secondary hover:text-text-primary hover:bg-muted/80'
          }`}
        >
          <Icon name={filter?.icon} size={16} />
          <span>{filter?.label}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs ${
            activeFilter === filter?.id
              ? 'bg-primary-foreground/20 text-primary-foreground'
              : 'bg-text-secondary/20 text-text-secondary'
          }`}>
            {filter?.count}
          </span>
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;