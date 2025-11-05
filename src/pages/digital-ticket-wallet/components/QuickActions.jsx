import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ onScanTicket, onAddToWallet }) => {
  const actions = [
    {
      label: 'Scan QR Code',
      icon: 'QrCode',
      onClick: onScanTicket,
      variant: 'default',
      description: 'Scan event QR codes'
    },
    {
      label: 'Browse Events',
      icon: 'Search',
      to: '/event-discovery-details',
      variant: 'outline',
      description: 'Find new events'
    },
    {
      label: 'Add to Wallet',
      icon: 'Plus',
      onClick: onAddToWallet,
      variant: 'outline',
      description: 'Import existing tickets'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-8">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {actions?.map((action, index) => (
          <div key={index}>
            {action?.to ? (
              <Link to={action?.to} className="block">
                <div className="flex flex-col items-center p-4 rounded-lg border border-border hover:bg-muted transition-smooth hover-lift text-center">
                  <div className="p-3 rounded-full bg-primary/10 mb-3">
                    <Icon name={action?.icon} size={24} className="text-primary" />
                  </div>
                  <h4 className="font-medium text-text-primary mb-1">{action?.label}</h4>
                  <p className="text-text-secondary text-sm">{action?.description}</p>
                </div>
              </Link>
            ) : (
              <button
                onClick={action?.onClick}
                className="w-full flex flex-col items-center p-4 rounded-lg border border-border hover:bg-muted transition-smooth hover-lift text-center"
              >
                <div className="p-3 rounded-full bg-primary/10 mb-3">
                  <Icon name={action?.icon} size={24} className="text-primary" />
                </div>
                <h4 className="font-medium text-text-primary mb-1">{action?.label}</h4>
                <p className="text-text-secondary text-sm">{action?.description}</p>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;