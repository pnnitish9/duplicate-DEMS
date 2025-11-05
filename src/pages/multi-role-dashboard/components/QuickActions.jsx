import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ role }) => {
  const getActionsForRole = () => {
    switch (role) {
      case 'organizer':
        return [
          {
            title: 'Create Event',
            description: 'Start planning your next event',
            icon: 'Plus',
            color: 'bg-conversion-accent',
            textColor: 'text-white',
            path: '/event-discovery-details',
            isPrimary: true
          },
          {
            title: 'Scan Attendees',
            description: 'Check-in participants',
            icon: 'QrCode',
            color: 'bg-primary',
            textColor: 'text-primary-foreground',
            path: '/digital-ticket-wallet'
          },
          {
            title: 'View Analytics',
            description: 'Monitor event performance',
            icon: 'BarChart3',
            color: 'bg-trust-builder',
            textColor: 'text-white',
            path: '/multi-role-dashboard'
          },
          {
            title: 'Manage Events',
            description: 'Edit existing events',
            icon: 'Settings',
            color: 'bg-secondary',
            textColor: 'text-secondary-foreground',
            path: '/event-discovery-details'
          }
        ];
      case 'participant':
        return [
          {
            title: 'Discover Events',
            description: 'Find exciting events to attend',
            icon: 'Search',
            color: 'bg-primary',
            textColor: 'text-primary-foreground',
            path: '/event-discovery-details',
            isPrimary: true
          },
          {
            title: 'My Tickets',
            description: 'View your event tickets',
            icon: 'Ticket',
            color: 'bg-accent',
            textColor: 'text-accent-foreground',
            path: '/digital-ticket-wallet'
          },
          {
            title: 'Register for Event',
            description: 'Join upcoming events',
            icon: 'UserPlus',
            color: 'bg-conversion-accent',
            textColor: 'text-white',
            path: '/registration-flow'
          },
          {
            title: 'Event History',
            description: 'View attended events',
            icon: 'History',
            color: 'bg-secondary',
            textColor: 'text-secondary-foreground',
            path: '/multi-role-dashboard'
          }
        ];
      case 'admin':
        return [
          {
            title: 'Approve Events',
            description: 'Review pending events',
            icon: 'CheckCircle',
            color: 'bg-trust-builder',
            textColor: 'text-white',
            path: '/multi-role-dashboard',
            isPrimary: true
          },
          {
            title: 'User Management',
            description: 'Manage platform users',
            icon: 'Users',
            color: 'bg-primary',
            textColor: 'text-primary-foreground',
            path: '/multi-role-dashboard'
          },
          {
            title: 'System Reports',
            description: 'Generate analytics reports',
            icon: 'FileText',
            color: 'bg-secondary',
            textColor: 'text-secondary-foreground',
            path: '/multi-role-dashboard'
          },
          {
            title: 'Platform Settings',
            description: 'Configure system settings',
            icon: 'Cog',
            color: 'bg-muted',
            textColor: 'text-muted-foreground',
            path: '/multi-role-dashboard'
          }
        ];
      default:
        return [];
    }
  };

  const actions = getActionsForRole();

  return (
    <div className="bg-card rounded-lg border border-border p-6 elevation-subtle">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-card-foreground">Quick Actions</h3>
        <Icon name="Zap" size={20} className="text-conversion-accent" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions?.map((action, index) => (
          <Link
            key={index}
            to={action?.path}
            className="group block"
          >
            <div className={`p-4 rounded-lg transition-smooth hover-lift ${action?.color} ${
              action?.isPrimary ? 'pulse-subtle' : ''
            }`}>
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center">
                  <Icon name={action?.icon} size={24} className="text-white" />
                </div>
                <div>
                  <h4 className={`font-medium text-sm ${action?.textColor}`}>
                    {action?.title}
                  </h4>
                  <p className={`text-xs mt-1 ${action?.textColor} opacity-80`}>
                    {action?.description}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;