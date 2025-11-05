import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const EventCard = ({ event, onShare, onSave }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    const time = new Date(`2000-01-01T${timeString}`);
    return time?.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="bg-card rounded-xl border border-border elevation-subtle hover-lift transition-smooth overflow-hidden">
      <div className="relative">
        <div className="h-48 overflow-hidden">
          <Image
            src={event?.image}
            alt={event?.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Event Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            event?.category === 'Academic' ? 'bg-primary text-primary-foreground' :
            event?.category === 'Cultural' ? 'bg-accent text-accent-foreground' :
            event?.category === 'Sports' ? 'bg-success text-success-foreground' :
            'bg-secondary text-secondary-foreground'
          }`}>
            {event?.category}
          </span>
        </div>

        {/* Save Button */}
        <button
          onClick={() => onSave(event?.id)}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-smooth"
        >
          <Icon 
            name={event?.isSaved ? "Heart" : "Heart"} 
            size={16} 
            color={event?.isSaved ? "#EF4444" : "#64748B"}
            strokeWidth={event?.isSaved ? 0 : 2}
            className={event?.isSaved ? "fill-current" : ""}
          />
        </button>

        {/* Popularity Indicator */}
        {event?.isPopular && (
          <div className="absolute bottom-3 left-3">
            <div className="flex items-center space-x-1 bg-warning text-warning-foreground px-2 py-1 rounded-full text-xs font-medium">
              <Icon name="TrendingUp" size={12} strokeWidth={2} />
              <span>Trending</span>
            </div>
          </div>
        )}
      </div>
      <div className="p-4">
        {/* Event Title & Organizer */}
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-text-primary mb-1 line-clamp-2">
            {event?.title}
          </h3>
          <p className="text-sm text-text-secondary">
            by {event?.organizer}
          </p>
        </div>

        {/* Event Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="Calendar" size={16} strokeWidth={2} />
            <span>{formatDate(event?.date)} at {formatTime(event?.time)}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="MapPin" size={16} strokeWidth={2} />
            <span>{event?.location}</span>
          </div>

          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="Users" size={16} strokeWidth={2} />
            <span>{event?.registeredCount} registered</span>
            {event?.capacity && (
              <span className="text-xs">/ {event?.capacity} capacity</span>
            )}
          </div>
        </div>

        {/* Friends Attending */}
        {event?.friendsAttending && event?.friendsAttending?.length > 0 && (
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex -space-x-2">
              {event?.friendsAttending?.slice(0, 3)?.map((friend, index) => (
                <div key={index} className="w-6 h-6 rounded-full border-2 border-white overflow-hidden">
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
                : `${event?.friendsAttending?.[0]?.name} and ${event?.friendsAttending?.length - 1} others attending`
              }
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <Link to={`/registration-flow?eventId=${event?.id}`}>
            <Button 
              variant="default" 
              size="sm"
              className="bg-primary hover:bg-primary/90"
            >
              Register Now
            </Button>
          </Link>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onShare(event)}
              className="flex items-center justify-center w-8 h-8 rounded-lg text-text-secondary hover:text-text-primary hover:bg-muted transition-smooth"
            >
              <Icon name="Share2" size={16} strokeWidth={2} />
            </button>
            
            <Link 
              to={`/event-discovery-details?eventId=${event?.id}`}
              className="flex items-center justify-center w-8 h-8 rounded-lg text-text-secondary hover:text-text-primary hover:bg-muted transition-smooth"
            >
              <Icon name="ExternalLink" size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;