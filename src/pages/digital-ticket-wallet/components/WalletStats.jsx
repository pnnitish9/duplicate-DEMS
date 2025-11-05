import React from 'react';
import Icon from '../../../components/AppIcon';

const WalletStats = ({ stats }) => {
  const statItems = [
    {
      label: 'Active Tickets',
      value: stats?.activeTickets,
      icon: 'Ticket',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Upcoming Events',
      value: stats?.upcomingEvents,
      icon: 'Calendar',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      label: 'Events Attended',
      value: stats?.eventsAttended,
      icon: 'CheckCircle',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Total Saved',
      value: stats?.totalSaved,
      icon: 'DollarSign',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statItems?.map((item, index) => (
        <div key={index} className="bg-card border border-border rounded-xl p-4 hover-lift transition-smooth">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${item?.bgColor}`}>
              <Icon name={item?.icon} size={20} className={item?.color} />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{item?.value}</p>
              <p className="text-text-secondary text-sm">{item?.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WalletStats;