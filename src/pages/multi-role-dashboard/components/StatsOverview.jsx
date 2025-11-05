import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ role }) => {
  const getStatsForRole = () => {
    switch (role) {
      case 'organizer':
        return [
          {
            title: 'Active Events',
            value: '12',
            change: '+3',
            changeType: 'increase',
            icon: 'Calendar',
            color: 'text-primary'
          },
          {
            title: 'Total Registrations',
            value: '1,247',
            change: '+156',
            changeType: 'increase',
            icon: 'Users',
            color: 'text-trust-builder'
          },
          {
            title: 'Avg. Attendance Rate',
            value: '87%',
            change: '+5%',
            changeType: 'increase',
            icon: 'TrendingUp',
            color: 'text-conversion-accent'
          },
          {
            title: 'Events This Month',
            value: '8',
            change: '+2',
            changeType: 'increase',
            icon: 'CalendarDays',
            color: 'text-secondary'
          }
        ];
      case 'participant':
        return [
          {
            title: 'Events Attended',
            value: '23',
            change: '+4',
            changeType: 'increase',
            icon: 'CheckCircle',
            color: 'text-trust-builder'
          },
          {
            title: 'Upcoming Events',
            value: '5',
            change: '+2',
            changeType: 'increase',
            icon: 'Clock',
            color: 'text-primary'
          },
          {
            title: 'Favorite Categories',
            value: '7',
            change: '+1',
            changeType: 'increase',
            icon: 'Heart',
            color: 'text-error'
          },
          {
            title: 'Points Earned',
            value: '1,890',
            change: '+120',
            changeType: 'increase',
            icon: 'Award',
            color: 'text-conversion-accent'
          }
        ];
      case 'admin':
        return [
          {
            title: 'Pending Approvals',
            value: '7',
            change: '-2',
            changeType: 'decrease',
            icon: 'AlertCircle',
            color: 'text-warning'
          },
          {
            title: 'Total Users',
            value: '3,456',
            change: '+89',
            changeType: 'increase',
            icon: 'Users',
            color: 'text-primary'
          },
          {
            title: 'System Uptime',
            value: '99.9%',
            change: '0%',
            changeType: 'neutral',
            icon: 'Activity',
            color: 'text-trust-builder'
          },
          {
            title: 'Monthly Revenue',
            value: '$12,450',
            change: '+$1,200',
            changeType: 'increase',
            icon: 'DollarSign',
            color: 'text-conversion-accent'
          }
        ];
      default:
        return [];
    }
  };

  const stats = getStatsForRole();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats?.map((stat, index) => (
        <div key={index} className="bg-card rounded-lg border border-border p-6 elevation-subtle hover-lift transition-smooth">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center`}>
              <Icon name={stat?.icon} size={20} className={stat?.color} />
            </div>
            <div className={`flex items-center space-x-1 text-xs font-medium ${
              stat?.changeType === 'increase' ? 'text-trust-builder' :
              stat?.changeType === 'decrease' ? 'text-error' : 'text-muted-foreground'
            }`}>
              {stat?.changeType === 'increase' && <Icon name="TrendingUp" size={12} />}
              {stat?.changeType === 'decrease' && <Icon name="TrendingDown" size={12} />}
              <span>{stat?.change}</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-card-foreground mb-1">{stat?.value}</h3>
            <p className="text-sm text-muted-foreground">{stat?.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;