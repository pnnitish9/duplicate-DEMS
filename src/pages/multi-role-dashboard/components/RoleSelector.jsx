import React from 'react';
import Icon from '../../../components/AppIcon';

const RoleSelector = ({ currentRole, onRoleChange }) => {
  const roles = [
    {
      id: 'organizer',
      name: 'Event Organizer',
      description: 'Create and manage events',
      icon: 'Calendar',
      color: 'bg-primary',
      textColor: 'text-primary-foreground'
    },
    {
      id: 'participant',
      name: 'Participant',
      description: 'Discover and attend events',
      icon: 'Users',
      color: 'bg-accent',
      textColor: 'text-accent-foreground'
    },
    {
      id: 'admin',
      name: 'Administrator',
      description: 'System oversight and management',
      icon: 'Shield',
      color: 'bg-secondary',
      textColor: 'text-secondary-foreground'
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 elevation-subtle">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Switch Role</h3>
        <Icon name="UserCheck" size={20} className="text-muted-foreground" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {roles?.map((role) => (
          <button
            key={role?.id}
            onClick={() => onRoleChange(role?.id)}
            className={`p-4 rounded-lg border-2 transition-smooth hover-lift ${
              currentRole === role?.id
                ? `${role?.color} ${role?.textColor} border-transparent`
                : 'bg-muted border-border hover:border-primary/50'
            }`}
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                currentRole === role?.id ? 'bg-white/20' : role?.color
              }`}>
                <Icon 
                  name={role?.icon} 
                  size={20} 
                  className={currentRole === role?.id ? 'text-white' : 'text-white'} 
                />
              </div>
              <div>
                <p className={`font-medium text-sm ${
                  currentRole === role?.id ? 'text-white' : 'text-card-foreground'
                }`}>
                  {role?.name}
                </p>
                <p className={`text-xs ${
                  currentRole === role?.id ? 'text-white/80' : 'text-muted-foreground'
                }`}>
                  {role?.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RoleSelector;