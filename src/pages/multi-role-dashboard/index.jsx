import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import RoleSelector from './components/RoleSelector';
import QuickActions from './components/QuickActions';
import StatsOverview from './components/StatsOverview';
import RecentActivity from './components/RecentActivity';
import UpcomingEvents from './components/UpcomingEvents';
import FloatingActionButton from './components/FloatingActionButton';
import Icon from '../../components/AppIcon';

const MultiRoleDashboard = () => {
  const [currentRole, setCurrentRole] = useState('organizer');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Update time every minute
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const handleRoleChange = (newRole) => {
    setCurrentRole(newRole);
  };

  const getRoleGreeting = () => {
    const hour = currentTime?.getHours();
    const timeOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
    
    const roleNames = {
      organizer: 'Event Organizer',
      participant: 'Participant',
      admin: 'Administrator'
    };

    return `Good ${timeOfDay}, ${roleNames?.[currentRole]}!`;
  };

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Main Content */}
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {getRoleGreeting()}
                </h1>
                <p className="text-muted-foreground flex items-center space-x-2">
                  <Icon name="Calendar" size={16} />
                  <span>{formatDate(currentTime)}</span>
                </p>
              </div>
              
              <div className="mt-4 lg:mt-0">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-trust-builder rounded-full animate-pulse"></div>
                    <span>System Online</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={16} />
                    <span>3,456 active users</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Role Selector */}
            <RoleSelector currentRole={currentRole} onRoleChange={handleRoleChange} />
          </div>

          {/* Stats Overview */}
          <div className="mb-8">
            <StatsOverview role={currentRole} />
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <QuickActions role={currentRole} />
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Activity */}
            <div className="lg:col-span-2">
              <RecentActivity role={currentRole} />
            </div>

            {/* Upcoming Events */}
            <div className="lg:col-span-1">
              <UpcomingEvents role={currentRole} />
            </div>
          </div>

          {/* Additional Widgets Based on Role */}
          {currentRole === 'organizer' && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Event Performance Widget */}
              <div className="bg-card rounded-lg border border-border p-6 elevation-subtle">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-card-foreground">Event Performance</h3>
                  <Icon name="TrendingUp" size={20} className="text-trust-builder" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Registration Rate</span>
                    <span className="text-sm font-medium text-card-foreground">87%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-trust-builder h-2 rounded-full" style={{ width: '87%' }}></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Attendance Rate</span>
                    <span className="text-sm font-medium text-card-foreground">92%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>

              {/* Quick Tips Widget */}
              <div className="bg-card rounded-lg border border-border p-6 elevation-subtle">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-card-foreground">Pro Tips</h3>
                  <Icon name="Lightbulb" size={20} className="text-conversion-accent" />
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Icon name="CheckCircle" size={16} className="text-trust-builder mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      Send reminder emails 24 hours before your event
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Icon name="CheckCircle" size={16} className="text-trust-builder mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      Use QR codes for faster check-in process
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Icon name="CheckCircle" size={16} className="text-trust-builder mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      Collect feedback within 48 hours post-event
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentRole === 'admin' && (
            <div className="mt-8">
              {/* System Health Widget */}
              <div className="bg-card rounded-lg border border-border p-6 elevation-subtle">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-card-foreground">System Health</h3>
                  <Icon name="Activity" size={20} className="text-trust-builder" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-trust-builder/10 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon name="Server" size={24} className="text-trust-builder" />
                    </div>
                    <p className="text-sm font-medium text-card-foreground">Server Status</p>
                    <p className="text-xs text-trust-builder">Healthy</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon name="Database" size={24} className="text-primary" />
                    </div>
                    <p className="text-sm font-medium text-card-foreground">Database</p>
                    <p className="text-xs text-primary">Optimal</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-conversion-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon name="Wifi" size={24} className="text-conversion-accent" />
                    </div>
                    <p className="text-sm font-medium text-card-foreground">Network</p>
                    <p className="text-xs text-conversion-accent">Stable</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon name="Shield" size={24} className="text-secondary" />
                    </div>
                    <p className="text-sm font-medium text-card-foreground">Security</p>
                    <p className="text-xs text-secondary">Protected</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      <FloatingActionButton role={currentRole} />
    </div>
  );
};

export default MultiRoleDashboard;