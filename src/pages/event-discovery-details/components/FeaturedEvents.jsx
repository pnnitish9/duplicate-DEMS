import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';


const FeaturedEvents = ({ events, onEventClick }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 elevation-subtle">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Featured Events</h2>
          <p className="text-sm text-text-secondary">Don't miss these popular upcoming events</p>
        </div>
        <Icon name="Star" size={24} className="text-warning" />
      </div>
      <div className="space-y-4">
        {events?.slice(0, 3)?.map((event) => (
          <div
            key={event?.id}
            className="flex items-center space-x-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-smooth cursor-pointer"
            onClick={() => onEventClick(event)}
          >
            {/* Event Image */}
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={event?.image}
                alt={event?.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Event Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-text-primary truncate mb-1">
                {event?.title}
              </h3>
              <div className="flex items-center space-x-4 text-sm text-text-secondary">
                <div className="flex items-center space-x-1">
                  <Icon name="Calendar" size={14} strokeWidth={2} />
                  <span>{formatDate(event?.date)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={14} strokeWidth={2} />
                  <span>{event?.registeredCount}</span>
                </div>
              </div>
            </div>

            {/* Category Badge */}
            <div className="flex-shrink-0">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                event?.category === 'Academic' ? 'bg-primary/10 text-primary' :
                event?.category === 'Cultural' ? 'bg-accent/10 text-accent' :
                event?.category === 'Sports'? 'bg-success/10 text-success' : 'bg-secondary/10 text-secondary'
              }`}>
                {event?.category}
              </span>
            </div>

            {/* Arrow */}
            <Icon name="ChevronRight" size={16} className="text-text-secondary" strokeWidth={2} />
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <Button
          variant="outline"
          fullWidth
          iconName="ArrowRight"
          iconPosition="right"
        >
          View All Featured Events
        </Button>
      </div>
    </div>
  );
};

export default FeaturedEvents;