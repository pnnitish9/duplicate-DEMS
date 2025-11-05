import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TicketDetailModal = ({ ticket, isOpen, onClose, onAddToAppleWallet, onAddToGooglePay }) => {
  if (!isOpen || !ticket) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto elevation-strong">
        {/* Header */}
        <div className="relative">
          <div className="h-48 overflow-hidden rounded-t-xl">
            <Image
              src={ticket?.eventImage}
              alt={ticket?.eventImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-smooth"
          >
            <Icon name="X" size={20} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h2 className="text-white font-bold text-xl mb-2">{ticket?.eventName}</h2>
            <p className="text-white/90">{ticket?.venue}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* QR Code */}
          <div className="flex justify-center mb-6">
            <div className="bg-white p-6 rounded-xl border-2 border-dashed border-border">
              <div className="w-40 h-40 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="grid grid-cols-10 gap-1">
                  {Array.from({ length: 100 })?.map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 h-1 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Event Details */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center space-x-3">
              <Icon name="Calendar" size={20} className="text-primary" />
              <div>
                <p className="font-medium text-text-primary">{formatDate(ticket?.date)}</p>
                <p className="text-text-secondary text-sm">Event Date</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Icon name="Clock" size={20} className="text-primary" />
              <div>
                <p className="font-medium text-text-primary">{formatTime(ticket?.time)}</p>
                <p className="text-text-secondary text-sm">Start Time</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Icon name="MapPin" size={20} className="text-primary" />
              <div>
                <p className="font-medium text-text-primary">{ticket?.venue}</p>
                <p className="text-text-secondary text-sm">{ticket?.fullAddress}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Icon name="Ticket" size={20} className="text-primary" />
              <div>
                <p className="font-medium text-text-primary font-mono">{ticket?.ticketId}</p>
                <p className="text-text-secondary text-sm">Ticket ID</p>
              </div>
            </div>
          </div>

          {/* Ticket Info */}
          <div className="bg-muted rounded-lg p-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-text-secondary text-sm">Seat</p>
                <p className="font-medium">{ticket?.seat || 'General Admission'}</p>
              </div>
              <div>
                <p className="text-text-secondary text-sm">Price</p>
                <p className="font-medium">{ticket?.price}</p>
              </div>
            </div>
          </div>

          {/* Add to Wallet Buttons */}
          <div className="space-y-3 mb-6">
            <Button
              variant="default"
              fullWidth
              iconName="Smartphone"
              iconPosition="left"
              onClick={() => onAddToAppleWallet(ticket)}
            >
              Add to Apple Wallet
            </Button>
            <Button
              variant="outline"
              fullWidth
              iconName="CreditCard"
              iconPosition="left"
              onClick={() => onAddToGooglePay(ticket)}
            >
              Add to Google Pay
            </Button>
          </div>

          {/* Additional Actions */}
          <div className="flex space-x-3">
            <Button variant="outline" fullWidth iconName="Share" iconPosition="left">
              Share Ticket
            </Button>
            <Button variant="outline" fullWidth iconName="Download" iconPosition="left">
              Download PDF
            </Button>
          </div>

          {/* Important Notes */}
          <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
              <div>
                <h4 className="font-medium text-warning mb-1">Important Notes</h4>
                <ul className="text-sm text-text-secondary space-y-1">
                  <li>• Please arrive 30 minutes before the event</li>
                  <li>• Keep your ticket ready for scanning</li>
                  <li>• Screenshots are not accepted</li>
                  <li>• Contact support for any issues</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetailModal;