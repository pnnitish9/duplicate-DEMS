import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ filter }) => {
  const getEmptyStateContent = () => {
    switch (filter) {
      case 'active':
        return {
          icon: 'Ticket',
          title: 'No Active Tickets',
          description: 'You don\'t have any active tickets at the moment. Browse events to find something interesting!',
          actionText: 'Browse Events',
          actionLink: '/event-discovery-details'
        };
      case 'upcoming':
        return {
          icon: 'Calendar',
          title: 'No Upcoming Events',
          description: 'You don\'t have any upcoming events. Check out what\'s happening soon!',
          actionText: 'Discover Events',
          actionLink: '/event-discovery-details'
        };
      case 'expired':
        return {
          icon: 'Archive',
          title: 'No Past Events',
          description: 'You haven\'t attended any events yet. Start exploring and create some memories!',
          actionText: 'Find Events',
          actionLink: '/event-discovery-details'
        };
      default:
        return {
          icon: 'Ticket',
          title: 'Your Ticket Wallet is Empty',
          description: 'Start by registering for events to collect your digital tickets here. All your event tickets will be stored securely in one place.',
          actionText: 'Browse Events',
          actionLink: '/event-discovery-details'
        };
    }
  };

  const content = getEmptyStateContent();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
        <Icon name={content?.icon} size={40} className="text-text-secondary" />
      </div>
      <h3 className="text-xl font-semibold text-text-primary mb-3">
        {content?.title}
      </h3>
      <p className="text-text-secondary mb-8 max-w-md leading-relaxed">
        {content?.description}
      </p>
      <div className="space-y-3">
        <Link to={content?.actionLink}>
          <Button variant="default" iconName="Search" iconPosition="left">
            {content?.actionText}
          </Button>
        </Link>
        
        <div className="flex items-center space-x-4 text-sm text-text-secondary">
          <Link to="/registration-flow" className="hover:text-text-primary transition-smooth">
            Register for Events
          </Link>
          <span>•</span>
          <Link to="/multi-role-dashboard" className="hover:text-text-primary transition-smooth">
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;