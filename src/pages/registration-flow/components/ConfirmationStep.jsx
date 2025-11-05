import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConfirmationStep = ({ formData, eventData, onAddToCalendar, onShareEvent }) => {
  const registrationId = `REG-${Date.now()}`;
  
  return (
    <div className="text-center space-y-6">
      {/* Success Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center">
          <Icon name="Check" size={40} color="white" strokeWidth={2.5} />
        </div>
      </div>
      {/* Success Message */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Registration Successful!
        </h2>
        <p className="text-text-secondary">
          Your registration has been confirmed. You'll receive your digital ticket shortly.
        </p>
      </div>
      {/* Registration Details */}
      <div className="bg-muted rounded-lg p-6 text-left">
        <h3 className="font-semibold text-text-primary mb-4">Registration Details</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-text-secondary">Registration ID:</span>
            <span className="font-medium text-text-primary">{registrationId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Event:</span>
            <span className="font-medium text-text-primary">{eventData?.title}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Date & Time:</span>
            <span className="font-medium text-text-primary">{eventData?.date} at {eventData?.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Attendee:</span>
            <span className="font-medium text-text-primary">{formData?.firstName} {formData?.lastName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Email:</span>
            <span className="font-medium text-text-primary">{formData?.email}</span>
          </div>
        </div>
      </div>
      {/* Next Steps */}
      <div className="bg-card border border-border rounded-lg p-6 text-left">
        <h3 className="font-semibold text-text-primary mb-4">What's Next?</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <Icon name="Mail" size={20} className="text-primary mt-0.5 flex-shrink-0" strokeWidth={2} />
            <div>
              <p className="font-medium text-text-primary">Check Your Email</p>
              <p className="text-sm text-text-secondary">
                Your digital ticket and event details have been sent to {formData?.email}
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Icon name="Calendar" size={20} className="text-primary mt-0.5 flex-shrink-0" strokeWidth={2} />
            <div>
              <p className="font-medium text-text-primary">Add to Calendar</p>
              <p className="text-sm text-text-secondary">
                Don't forget to add this event to your calendar
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Icon name="QrCode" size={20} className="text-primary mt-0.5 flex-shrink-0" strokeWidth={2} />
            <div>
              <p className="font-medium text-text-primary">Digital Ticket</p>
              <p className="text-sm text-text-secondary">
                Your QR code ticket will be available in your ticket wallet
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          onClick={onAddToCalendar}
          iconName="Calendar"
          iconPosition="left"
          fullWidth
        >
          Add to Calendar
        </Button>
        <Button 
          variant="outline" 
          onClick={onShareEvent}
          iconName="Share2"
          iconPosition="left"
          fullWidth
        >
          Share Event
        </Button>
      </div>
      {/* Additional Actions */}
      <div className="pt-4 border-t border-border">
        <p className="text-sm text-text-secondary mb-4">
          Want to register for more events or manage your tickets?
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button 
            variant="secondary" 
            iconName="Search"
            iconPosition="left"
            fullWidth
          >
            Discover More Events
          </Button>
          <Button 
            variant="default" 
            iconName="Ticket"
            iconPosition="left"
            fullWidth
            className="bg-primary hover:bg-primary/90"
          >
            View My Tickets
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationStep;