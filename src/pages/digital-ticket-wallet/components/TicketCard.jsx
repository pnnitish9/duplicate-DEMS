import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TicketCard = ({ ticket, onViewDetails, onShare, onDownload }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success text-success-foreground';
      case 'expired':
        return 'bg-error text-error-foreground';
      case 'upcoming':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      weekday: 'short',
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
    <div className="bg-card border border-border rounded-xl elevation-medium hover-lift transition-smooth">
      {/* Ticket Header */}
      <div className="relative overflow-hidden rounded-t-xl">
        <div className="h-32 overflow-hidden">
          <Image
            src={ticket?.eventImage}
            alt={ticket?.eventImageAlt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(ticket?.status)}`}>
            {ticket?.status?.charAt(0)?.toUpperCase() + ticket?.status?.slice(1)}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <h3 className="text-white font-bold text-lg mb-1">{ticket?.eventName}</h3>
          <p className="text-white/90 text-sm">{ticket?.venue}</p>
        </div>
      </div>
      {/* Ticket Content */}
      <div className="p-6">
        {/* Event Details */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-text-secondary">
              <Icon name="Calendar" size={16} />
              <span className="text-sm font-medium">{formatDate(ticket?.date)}</span>
            </div>
            <div className="flex items-center space-x-2 text-text-secondary">
              <Icon name="Clock" size={16} />
              <span className="text-sm font-medium">{formatTime(ticket?.time)}</span>
            </div>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-lg hover:bg-muted transition-smooth"
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={20} />
          </button>
        </div>

        {/* QR Code Section */}
        <div className="flex items-center justify-center mb-6">
          <div className="bg-white p-4 rounded-lg border-2 border-dashed border-border">
            <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="grid grid-cols-8 gap-1">
                {Array.from({ length: 64 })?.map((_, i) => (
                  <div
                    key={i}
                    className={`w-1 h-1 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ticket Info */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-text-secondary text-sm">Ticket ID</span>
            <span className="font-mono text-sm font-medium">{ticket?.ticketId}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-secondary text-sm">Seat</span>
            <span className="font-medium text-sm">{ticket?.seat || 'General Admission'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-secondary text-sm">Price</span>
            <span className="font-medium text-sm">{ticket?.price}</span>
          </div>
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="border-t border-border pt-4 mb-6 fade-in-up">
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-sm mb-2">Event Description</h4>
                <p className="text-text-secondary text-sm leading-relaxed">{ticket?.description}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2">Location Details</h4>
                <p className="text-text-secondary text-sm">{ticket?.fullAddress}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2">Contact</h4>
                <p className="text-text-secondary text-sm">{ticket?.contact}</p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button
            variant="default"
            size="sm"
            fullWidth
            iconName="Eye"
            iconPosition="left"
            onClick={() => onViewDetails(ticket)}
          >
            View Details
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Share"
            onClick={() => onShare(ticket)}
          >
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            onClick={() => onDownload(ticket)}
          >
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;