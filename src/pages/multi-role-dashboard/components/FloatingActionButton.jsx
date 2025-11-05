import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const FloatingActionButton = ({ role }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getActionsForRole = () => {
    switch (role) {
      case 'organizer':
        return [
          {
            title: 'Create Event',
            icon: 'Plus',
            path: '/event-discovery-details',
            color: 'bg-conversion-accent hover:bg-conversion-accent/90'
          },
          {
            title: 'Scan QR',
            icon: 'QrCode',
            path: '/digital-ticket-wallet',
            color: 'bg-primary hover:bg-primary/90'
          },
          {
            title: 'Analytics',
            icon: 'BarChart3',
            path: '/multi-role-dashboard',
            color: 'bg-trust-builder hover:bg-trust-builder/90'
          }
        ];
      case 'participant':
        return [
          {
            title: 'Discover',
            icon: 'Search',
            path: '/event-discovery-details',
            color: 'bg-primary hover:bg-primary/90'
          },
          {
            title: 'Register',
            icon: 'UserPlus',
            path: '/registration-flow',
            color: 'bg-conversion-accent hover:bg-conversion-accent/90'
          },
          {
            title: 'My Tickets',
            icon: 'Ticket',
            path: '/digital-ticket-wallet',
            color: 'bg-accent hover:bg-accent/90'
          }
        ];
      case 'admin':
        return [
          {
            title: 'Approve',
            icon: 'CheckCircle',
            path: '/multi-role-dashboard',
            color: 'bg-trust-builder hover:bg-trust-builder/90'
          },
          {
            title: 'Users',
            icon: 'Users',
            path: '/multi-role-dashboard',
            color: 'bg-primary hover:bg-primary/90'
          },
          {
            title: 'Reports',
            icon: 'FileText',
            path: '/multi-role-dashboard',
            color: 'bg-secondary hover:bg-secondary/90'
          }
        ];
      default:
        return [];
    }
  };

  const actions = getActionsForRole();
  const primaryAction = actions?.[0];

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Expanded Actions */}
      {isExpanded && (
        <div className="absolute bottom-16 right-0 space-y-3 fade-in-up">
          {actions?.slice(1)?.reverse()?.map((action, index) => (
            <Link
              key={index}
              to={action?.path}
              onClick={() => setIsExpanded(false)}
              className="flex items-center space-x-3 group"
            >
              <span className="bg-card border border-border px-3 py-2 rounded-lg text-sm font-medium text-card-foreground opacity-0 group-hover:opacity-100 transition-smooth whitespace-nowrap elevation-medium">
                {action?.title}
              </span>
              <div className={`w-12 h-12 rounded-full ${action?.color} flex items-center justify-center text-white elevation-medium hover-lift transition-smooth`}>
                <Icon name={action?.icon} size={20} />
              </div>
            </Link>
          ))}
        </div>
      )}
      {/* Main FAB */}
      <div className="relative">
        <Link
          to={primaryAction?.path || '/multi-role-dashboard'}
          className={`w-14 h-14 rounded-full ${primaryAction?.color || 'bg-primary hover:bg-primary/90'} flex items-center justify-center text-white elevation-strong hover-lift transition-smooth pulse-subtle`}
        >
          <Icon name={primaryAction?.icon || 'Plus'} size={24} />
        </Link>

        {/* Expand Button */}
        {actions?.length > 1 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="absolute -top-2 -right-2 w-6 h-6 bg-muted border-2 border-background rounded-full flex items-center justify-center text-muted-foreground hover:text-card-foreground transition-smooth"
          >
            <Icon 
              name={isExpanded ? 'X' : 'MoreHorizontal'} 
              size={12} 
            />
          </button>
        )}
      </div>
      {/* Backdrop */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black/20 -z-10"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </div>
  );
};

export default FloatingActionButton;