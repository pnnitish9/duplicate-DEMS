import React from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const GuestRegistrationOption = ({ isGuest, onGuestToggle }) => {
  return (
    <div className="bg-muted rounded-lg p-4 mb-6">
      <div className="flex items-start space-x-3">
        <Icon name="UserCheck" size={20} className="text-primary mt-1 flex-shrink-0" strokeWidth={2} />
        <div className="flex-1">
          <Checkbox
            label="Register as Guest"
            description="Register without creating an account. You can create an account later to manage your tickets and preferences."
            checked={isGuest}
            onChange={(e) => onGuestToggle(e?.target?.checked)}
          />
        </div>
      </div>
      {isGuest && (
        <div className="mt-4 pl-8">
          <div className="bg-card border border-border rounded-lg p-3">
            <h4 className="font-medium text-text-primary mb-2">Guest Registration Benefits:</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li className="flex items-center">
                <Icon name="Check" size={14} className="text-success mr-2 flex-shrink-0" strokeWidth={2} />
                Quick registration process
              </li>
              <li className="flex items-center">
                <Icon name="Check" size={14} className="text-success mr-2 flex-shrink-0" strokeWidth={2} />
                Receive digital ticket via email
              </li>
              <li className="flex items-center">
                <Icon name="Check" size={14} className="text-success mr-2 flex-shrink-0" strokeWidth={2} />
                Access to event updates
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuestRegistrationOption;