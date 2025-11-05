import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

const RecommendedEvents = ({ events, onEventClick }) => {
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
          <h2 className="text-xl font-bold text-text-primary">Recommended for You</h2>
          <p className="text-sm text-text-secondary">Based on your interests and activity</p>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Sparkles" size={20} className="text-warning" strokeWidth={2} />
          <Icon name="Heart" size={16} className="text-error" strokeWidth={2} />
        </div>
      </div>
      <div className="space-y-4">
        {events?.slice(0, 4)?.map((event, index) => (
          <div
            key={event?.id}
            className="group flex items-start space-x-4 p-4 rounded-lg border border-border hover:border-primary/30 hover:bg-primary/5 transition-smooth cursor-pointer"
            onClick={() => onEventClick(event)}
          >
            {/* Event Image */}
            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={event?.image}
                alt={event?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
              />
            </div>

            {/* Event Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-text-primary group-hover:text-primary transition-smooth line-clamp-2">
                  {event?.title}
                </h3>
                <div className="flex items-center space-x-1 ml-2">
                  {event?.isPopular && (
                    <div className="w-2 h-2 bg-warning rounded-full pulse-subtle"></div>
                  )}
                  {index === 0 && (
                    <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                      Top Pick
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-text-secondary mb-2 line-clamp-2">
                by {event?.organizer}
              </p>

              <div className="flex items-center space-x-4 text-sm text-text-secondary mb-3">
                <div className="flex items-center space-x-1">
                  <Icon name="Calendar" size={14} strokeWidth={2} />
                  <span>{formatDate(event?.date)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={14} strokeWidth={2} />
                  <span className="truncate">{event?.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={14} strokeWidth={2} />
                  <span>{event?.registeredCount}</span>
                </div>
              </div>

              {/* Match Reason */}
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Target" size={14} className="text-primary" strokeWidth={2} />
                <span className="text-xs text-primary font-medium">
                  {event?.matchReason || `Matches your interest in ${event?.category}`}
                </span>
              </div>

              {/* Friends Attending */}
              {event?.friendsAttending && event?.friendsAttending?.length > 0 && (
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex -space-x-1">
                    {event?.friendsAttending?.slice(0, 2)?.map((friend, friendIndex) => (
                      <div key={friendIndex} className="w-5 h-5 rounded-full border border-white overflow-hidden">
                        <Image
                          src={friend?.avatar}
                          alt={friend?.avatarAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-text-secondary">
                    {event?.friendsAttending?.length === 1 
                      ? `${event?.friendsAttending?.[0]?.name} is attending`
                      : `${event?.friendsAttending?.[0]?.name} +${event?.friendsAttending?.length - 1} attending`
                    }
                  </span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center space-x-2">
                <Link to={`/registration-flow?eventId=${event?.id}`}>
                  <Button 
                    variant="default" 
                    size="xs"
                    className="bg-primary hover:bg-primary/90"
                  >
                    Register
                  </Button>
                </Link>
                
                <Button
                  variant="outline"
                  size="xs"
                  iconName="Bookmark"
                  onClick={(e) => {
                    e?.stopPropagation();
                    // Handle save
                  }}
                />
                
                <Button
                  variant="ghost"
                  size="xs"
                  iconName="Share2"
                  onClick={(e) => {
                    e?.stopPropagation();
                    // Handle share
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <Button
          variant="outline"
          fullWidth
          iconName="RefreshCw"
          iconPosition="left"
        >
          Refresh Recommendations
        </Button>
      </div>
    </div>
  );
};

export default RecommendedEvents;