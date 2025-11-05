import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

const EventDetailModal = ({ event, isOpen, onClose, onShare, onSave }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !event) return null;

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

  const tabs = [
  { id: 'overview', label: 'Overview', icon: 'Info' },
  { id: 'agenda', label: 'Agenda', icon: 'Clock' },
  { id: 'speakers', label: 'Speakers', icon: 'Users' },
  { id: 'location', label: 'Location', icon: 'MapPin' }];


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden elevation-strong">
        {/* Header */}
        <div className="relative">
          <div className="h-64 overflow-hidden">
            <Image
              src={event?.image}
              alt={event?.imageAlt}
              className="w-full h-full object-cover" />

          </div>
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-smooth">

            <Icon name="X" size={20} strokeWidth={2} />
          </button>

          {/* Event Badge */}
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            event?.category === 'Academic' ? 'bg-primary text-primary-foreground' :
            event?.category === 'Cultural' ? 'bg-accent text-accent-foreground' :
            event?.category === 'Sports' ? 'bg-success text-success-foreground' :
            'bg-secondary text-secondary-foreground'}`
            }>
              {event?.category}
            </span>
          </div>
        </div>

        <div className="p-6">
          {/* Event Header Info */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              {event?.title}
            </h2>
            <p className="text-text-secondary mb-4">
              Organized by {event?.organizer}
            </p>

            {/* Key Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={20} strokeWidth={2} className="text-primary" />
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {formatDate(event?.date)}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {formatTime(event?.time)}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={20} strokeWidth={2} className="text-primary" />
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {event?.location}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {event?.address || 'Campus Location'}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Icon name="Users" size={20} strokeWidth={2} className="text-primary" />
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {event?.registeredCount} registered
                  </p>
                  <p className="text-xs text-text-secondary">
                    {event?.capacity ? `${event?.capacity - event?.registeredCount} spots left` : 'Unlimited capacity'}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <Link to={`/registration-flow?eventId=${event?.id}`}>
                <Button
                  variant="default"
                  size="lg"
                  className="bg-primary hover:bg-primary/90"
                  iconName="UserPlus"
                  iconPosition="left">

                  Register Now
                </Button>
              </Link>
              
              <Button
                variant="outline"
                onClick={() => onSave(event?.id)}
                iconName={event?.isSaved ? "Heart" : "Heart"}
                iconPosition="left">

                {event?.isSaved ? 'Saved' : 'Save Event'}
              </Button>
              
              <Button
                variant="outline"
                onClick={() => onShare(event)}
                iconName="Share2"
                iconPosition="left">

                Share
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-border mb-6">
            <div className="flex space-x-6">
              {tabs?.map((tab) =>
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 pb-3 border-b-2 transition-smooth ${
                activeTab === tab?.id ?
                'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`
                }>

                  <Icon name={tab?.icon} size={16} strokeWidth={2} />
                  <span className="font-medium">{tab?.label}</span>
                </button>
              )}
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-h-96 overflow-y-auto">
            {activeTab === 'overview' &&
            <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">About This Event</h3>
                  <p className="text-text-secondary leading-relaxed">
                    {event?.description || `Join us for an exciting ${event?.category?.toLowerCase()} event that brings together students, faculty, and community members. This event promises to be an enriching experience with opportunities for learning, networking, and personal growth. Don't miss out on this fantastic opportunity to connect with like-minded individuals and expand your horizons.`}
                  </p>
                </div>

                {event?.highlights &&
              <div>
                    <h4 className="font-medium text-text-primary mb-2">Event Highlights</h4>
                    <ul className="space-y-1">
                      {event?.highlights?.map((highlight, index) =>
                  <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                          <Icon name="Check" size={16} strokeWidth={2} className="text-success mt-0.5 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                  )}
                    </ul>
                  </div>
              }
              </div>
            }

            {activeTab === 'agenda' &&
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Event Schedule</h3>
                <div className="space-y-3">
                  {(event?.agenda || [
                { time: '09:00 AM', title: 'Registration & Welcome', duration: '30 min' },
                { time: '09:30 AM', title: 'Opening Ceremony', duration: '45 min' },
                { time: '10:15 AM', title: 'Main Presentation', duration: '60 min' },
                { time: '11:15 AM', title: 'Coffee Break', duration: '15 min' },
                { time: '11:30 AM', title: 'Interactive Session', duration: '90 min' },
                { time: '01:00 PM', title: 'Closing Remarks', duration: '30 min' }])?.
                map((item, index) =>
                <div key={index} className="flex items-center space-x-4 p-3 bg-muted rounded-lg">
                      <div className="text-sm font-medium text-primary min-w-20">
                        {item?.time}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-text-primary">{item?.title}</p>
                        <p className="text-xs text-text-secondary">{item?.duration}</p>
                      </div>
                    </div>
                )}
                </div>
              </div>
            }

            {activeTab === 'speakers' &&
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Featured Speakers</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(event?.speakers || [
                {
                  name: 'Dr. Sarah Johnson',
                  title: 'Professor of Computer Science',
                  avatar: "https://images.unsplash.com/photo-1574622569435-c3935d03e875",
                  avatarAlt: 'Professional headshot of Dr. Sarah Johnson, middle-aged woman with brown hair in business attire',
                  bio: 'Leading researcher in artificial intelligence and machine learning with over 15 years of experience.'
                },
                {
                  name: 'Prof. Michael Chen',
                  title: 'Department Head, Engineering',
                  avatar: "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
                  avatarAlt: 'Professional headshot of Prof. Michael Chen, Asian man in suit with glasses',
                  bio: 'Renowned expert in sustainable engineering solutions and innovation in technology.'
                }])?.
                map((speaker, index) =>
                <div key={index} className="flex items-start space-x-3 p-4 bg-muted rounded-lg">
                      <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                      src={speaker?.avatar}
                      alt={speaker?.avatarAlt}
                      className="w-full h-full object-cover" />

                      </div>
                      <div>
                        <h4 className="font-medium text-text-primary">{speaker?.name}</h4>
                        <p className="text-sm text-primary mb-1">{speaker?.title}</p>
                        <p className="text-xs text-text-secondary">{speaker?.bio}</p>
                      </div>
                    </div>
                )}
                </div>
              </div>
            }

            {activeTab === 'location' &&
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Event Location</h3>
                <div className="bg-muted rounded-lg p-4">
                  <div className="flex items-start space-x-3 mb-4">
                    <Icon name="MapPin" size={20} strokeWidth={2} className="text-primary mt-1" />
                    <div>
                      <h4 className="font-medium text-text-primary">{event?.location}</h4>
                      <p className="text-sm text-text-secondary">
                        {event?.address || '123 University Ave, Campus Building A, Room 101'}
                      </p>
                    </div>
                  </div>
                  
                  {/* Map Placeholder */}
                  <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                    <iframe
                    width="100%"
                    height="100%"
                    loading="lazy"
                    title={event?.location}
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.google.com/maps?q=40.7128,-74.0060&z=14&output=embed"
                    className="rounded-lg" />

                  </div>
                  
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-text-secondary">
                      <Icon name="Car" size={16} strokeWidth={2} />
                      <span>Parking available on campus</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-text-secondary">
                      <Icon name="Bus" size={16} strokeWidth={2} />
                      <span>Accessible by campus shuttle</span>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>);

};

export default EventDetailModal;