import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const UpcomingEvents = ({ role }) => {
  const getEventsForRole = () => {
    switch (role) {
      case 'organizer':
        return [
        {
          id: 1,
          title: 'Tech Summit 2024',
          date: 'Nov 15, 2024',
          time: '9:00 AM',
          location: 'Main Auditorium',
          registrations: 156,
          capacity: 200,
          status: 'active',
          image: "https://images.unsplash.com/photo-1627546927336-1ec6a380863b",
          imageAlt: 'Modern conference room with large screen and rows of seats'
        },
        {
          id: 2,
          title: 'AI Workshop Series',
          date: 'Nov 20, 2024',
          time: '2:00 PM',
          location: 'Lab Building',
          registrations: 89,
          capacity: 100,
          status: 'active',
          image: "https://images.unsplash.com/photo-1651990892631-723da6447d7d",
          imageAlt: 'Computer lab with multiple workstations and monitors displaying code'
        },
        {
          id: 3,
          title: 'Marketing Masterclass',
          date: 'Nov 25, 2024',
          time: '10:00 AM',
          location: 'Conference Room A',
          registrations: 45,
          capacity: 50,
          status: 'nearly_full',
          image: "https://images.unsplash.com/photo-1595850434908-d5791ed96052",
          imageAlt: 'Business meeting room with whiteboard and presentation setup'
        }];

      case 'participant':
        return [
        {
          id: 1,
          title: 'Web Development Workshop',
          date: 'Nov 12, 2024',
          time: '1:00 PM',
          location: 'Computer Lab 1',
          status: 'registered',
          ticketId: 'WDW-2024-001',
          image: "https://images.unsplash.com/photo-1566924534124-f009c8277a1c",
          imageAlt: 'Developer workspace with multiple monitors showing code and web designs'
        },
        {
          id: 2,
          title: 'Digital Marketing Summit',
          date: 'Nov 18, 2024',
          time: '9:00 AM',
          location: 'Main Hall',
          status: 'registered',
          ticketId: 'DMS-2024-045',
          image: "https://images.unsplash.com/photo-1548246946-c3efd404b7a9",
          imageAlt: 'Large auditorium filled with attendees facing a presentation stage'
        },
        {
          id: 3,
          title: 'Python Programming Basics',
          date: 'Nov 22, 2024',
          time: '3:00 PM',
          location: 'Online',
          status: 'waitlist',
          image: "https://images.unsplash.com/photo-1479838376502-4b3c533c4bb5",
          imageAlt: 'Close-up of Python code on computer screen with syntax highlighting'
        }];

      case 'admin':
        return [
        {
          id: 1,
          title: 'Blockchain Conference 2024',
          date: 'Nov 14, 2024',
          time: '10:00 AM',
          location: 'Grand Hall',
          status: 'pending_approval',
          organizer: 'Tech Club',
          expectedAttendees: 300,
          image: "https://images.unsplash.com/photo-1625638877505-b7a3fc705b67",
          imageAlt: 'Large conference hall with stage and blockchain technology graphics on screens'
        },
        {
          id: 2,
          title: 'Startup Pitch Competition',
          date: 'Nov 19, 2024',
          time: '6:00 PM',
          location: 'Innovation Center',
          status: 'approved',
          organizer: 'Entrepreneurship Society',
          expectedAttendees: 150,
          image: "https://images.unsplash.com/photo-1655337690778-694dda7f4454",
          imageAlt: 'Modern presentation space with entrepreneurs pitching to panel of judges'
        },
        {
          id: 3,
          title: 'Career Fair 2024',
          date: 'Nov 28, 2024',
          time: '11:00 AM',
          location: 'Sports Complex',
          status: 'needs_review',
          organizer: 'Career Services',
          expectedAttendees: 500,
          image: "https://images.unsplash.com/photo-1695996972287-bb156e53e878",
          imageAlt: 'Large exhibition hall with company booths and job seekers networking'
        }];

      default:
        return [];
    }
  };

  const events = getEventsForRole();

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-trust-builder text-white', text: 'Active' },
      nearly_full: { color: 'bg-warning text-white', text: 'Nearly Full' },
      registered: { color: 'bg-primary text-white', text: 'Registered' },
      waitlist: { color: 'bg-secondary text-white', text: 'Waitlist' },
      pending_approval: { color: 'bg-warning text-white', text: 'Pending' },
      approved: { color: 'bg-trust-builder text-white', text: 'Approved' },
      needs_review: { color: 'bg-error text-white', text: 'Review Needed' }
    };

    const config = statusConfig?.[status] || { color: 'bg-muted text-muted-foreground', text: status };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.text}
      </span>);

  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 elevation-subtle">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-card-foreground">
          {role === 'organizer' ? 'Your Events' : role === 'participant' ? 'Upcoming Events' : 'Events Requiring Action'}
        </h3>
        <Link to="/event-discovery-details">
          <Icon name="ExternalLink" size={20} className="text-muted-foreground hover:text-primary transition-smooth" />
        </Link>
      </div>
      <div className="space-y-4">
        {events?.map((event) =>
        <div key={event?.id} className="flex items-center space-x-4 p-4 rounded-lg border border-border hover:border-primary/50 transition-smooth hover-lift">
            <div className="flex-shrink-0">
              <Image
              src={event?.image}
              alt={event?.imageAlt}
              className="w-16 h-16 rounded-lg object-cover" />

            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-sm font-medium text-card-foreground truncate">
                  {event?.title}
                </h4>
                {getStatusBadge(event?.status)}
              </div>
              
              <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                <div className="flex items-center space-x-1">
                  <Icon name="Calendar" size={12} />
                  <span>{event?.date}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={12} />
                  <span>{event?.time}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={12} />
                  <span>{event?.location}</span>
                </div>
              </div>
              
              {role === 'organizer' &&
            <div className="flex items-center space-x-4 text-xs">
                  <span className="text-muted-foreground">
                    {event?.registrations}/{event?.capacity} registered
                  </span>
                  <div className="flex-1 bg-muted rounded-full h-1.5">
                    <div
                  className="bg-primary h-1.5 rounded-full transition-smooth"
                  style={{ width: `${event?.registrations / event?.capacity * 100}%` }} />

                  </div>
                </div>
            }
              
              {role === 'participant' && event?.ticketId &&
            <div className="text-xs text-muted-foreground">
                  Ticket: {event?.ticketId}
                </div>
            }
              
              {role === 'admin' &&
            <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    By {event?.organizer} • {event?.expectedAttendees} expected
                  </span>
                  {event?.status === 'pending_approval' &&
              <div className="flex items-center space-x-2">
                      <Button variant="outline" size="xs">
                        <Icon name="X" size={12} />
                        Reject
                      </Button>
                      <Button variant="default" size="xs">
                        <Icon name="Check" size={12} />
                        Approve
                      </Button>
                    </div>
              }
                </div>
            }
            </div>
          </div>
        )}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <Link to="/event-discovery-details">
          <Button variant="outline" fullWidth>
            <Icon name="Plus" size={16} />
            {role === 'organizer' ? 'Create New Event' : role === 'participant' ? 'Discover More Events' : 'View All Events'}
          </Button>
        </Link>
      </div>
    </div>);

};

export default UpcomingEvents;