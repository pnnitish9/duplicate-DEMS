    import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RecentActivity = ({ role }) => {
  const getActivitiesForRole = () => {
    switch (role) {
      case 'organizer':
        return [
        {
          id: 1,
          type: 'registration',
          title: 'New registration for Tech Summit 2024',
          description: 'Sarah Johnson registered for your event',
          timestamp: '2 minutes ago',
          icon: 'UserPlus',
          iconColor: 'text-trust-builder',
          avatar: "https://images.unsplash.com/photo-1730222168387-051038de25be",
          avatarAlt: 'Professional headshot of young woman with brown hair smiling at camera'
        },
        {
          id: 2,
          type: 'event_created',
          title: 'Event published successfully',
          description: 'AI Workshop Series is now live and accepting registrations',
          timestamp: '1 hour ago',
          icon: 'CheckCircle',
          iconColor: 'text-primary'
        },
        {
          id: 3,
          type: 'feedback',
          title: 'New feedback received',
          description: 'Marketing Masterclass received a 5-star rating',
          timestamp: '3 hours ago',
          icon: 'Star',
          iconColor: 'text-conversion-accent'
        },
        {
          id: 4,
          type: 'milestone',
          title: 'Registration milestone reached',
          description: 'Data Science Bootcamp reached 100 registrations',
          timestamp: '5 hours ago',
          icon: 'Target',
          iconColor: 'text-trust-builder'
        }];

      case 'participant':
        return [
        {
          id: 1,
          type: 'registration_confirmed',
          title: 'Registration confirmed',
          description: 'You\'re registered for Web Development Workshop',
          timestamp: '30 minutes ago',
          icon: 'CheckCircle',
          iconColor: 'text-trust-builder'
        },
        {
          id: 2,
          type: 'event_reminder',
          title: 'Event starting soon',
          description: 'Digital Marketing Summit starts in 2 hours',
          timestamp: '2 hours ago',
          icon: 'Clock',
          iconColor: 'text-warning'
        },
        {
          id: 3,
          type: 'recommendation',
          title: 'New event recommendation',
          description: 'Based on your interests: Python Programming Basics',
          timestamp: '4 hours ago',
          icon: 'Lightbulb',
          iconColor: 'text-conversion-accent'
        },
        {
          id: 4,
          type: 'achievement',
          title: 'Achievement unlocked',
          description: 'You\'ve attended 10 events this month!',
          timestamp: '1 day ago',
          icon: 'Award',
          iconColor: 'text-primary'
        }];

      case 'admin':
        return [
        {
          id: 1,
          type: 'approval_needed',
          title: 'Event approval required',
          description: 'Blockchain Conference 2024 needs your approval',
          timestamp: '15 minutes ago',
          icon: 'AlertCircle',
          iconColor: 'text-warning'
        },
        {
          id: 2,
          type: 'user_report',
          title: 'User report submitted',
          description: 'Inappropriate content reported in event comments',
          timestamp: '1 hour ago',
          icon: 'Flag',
          iconColor: 'text-error'
        },
        {
          id: 3,
          type: 'system_update',
          title: 'System maintenance completed',
          description: 'Database optimization finished successfully',
          timestamp: '3 hours ago',
          icon: 'Settings',
          iconColor: 'text-trust-builder'
        },
        {
          id: 4,
          type: 'analytics',
          title: 'Weekly report generated',
          description: 'Platform analytics report for Nov 4, 2024 is ready',
          timestamp: '6 hours ago',
          icon: 'BarChart3',
          iconColor: 'text-primary'
        }];

      default:
        return [];
    }
  };

  const activities = getActivitiesForRole();

  return (
    <div className="bg-card rounded-lg border border-border p-6 elevation-subtle">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-card-foreground">Recent Activity</h3>
        <Icon name="Activity" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-4">
        {activities?.map((activity) =>
        <div key={activity?.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-smooth">
            <div className="flex-shrink-0">
              {activity?.avatar ?
            <Image
              src={activity?.avatar}
              alt={activity?.avatarAlt}
              className="w-10 h-10 rounded-full object-cover" /> :


            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <Icon name={activity?.icon} size={18} className={activity?.iconColor} />
                </div>
            }
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-card-foreground mb-1">
                {activity?.title}
              </p>
              <p className="text-xs text-muted-foreground mb-2">
                {activity?.description}
              </p>
              <p className="text-xs text-muted-foreground">
                {activity?.timestamp}
              </p>
            </div>
            
            <div className="flex-shrink-0">
              <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
            </div>
          </div>
        )}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <button className="w-full text-sm text-primary hover:text-primary/80 font-medium transition-smooth">
          View all activity
        </button>
      </div>
    </div>);

};

export default RecentActivity;