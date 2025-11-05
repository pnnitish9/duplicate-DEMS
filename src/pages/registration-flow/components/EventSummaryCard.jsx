import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const EventSummaryCard = ({ event }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 elevation-subtle">
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <Image 
            src={event?.image} 
            alt={event?.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-text-primary mb-2 truncate">
            {event?.title}
          </h3>
          <div className="space-y-2">
            <div className="flex items-center text-sm text-text-secondary">
              <Icon name="Calendar" size={16} strokeWidth={2} className="mr-2 flex-shrink-0" />
              <span>{event?.date}</span>
            </div>
            <div className="flex items-center text-sm text-text-secondary">
              <Icon name="Clock" size={16} strokeWidth={2} className="mr-2 flex-shrink-0" />
              <span>{event?.time}</span>
            </div>
            <div className="flex items-center text-sm text-text-secondary">
              <Icon name="MapPin" size={16} strokeWidth={2} className="mr-2 flex-shrink-0" />
              <span className="truncate">{event?.location}</span>
            </div>
            <div className="flex items-center text-sm text-text-secondary">
              <Icon name="DollarSign" size={16} strokeWidth={2} className="mr-2 flex-shrink-0" />
              <span className="font-medium text-primary">{event?.price}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventSummaryCard;