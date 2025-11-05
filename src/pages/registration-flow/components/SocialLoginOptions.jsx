import React from 'react';
import Button from '../../../components/ui/Button';


const SocialLoginOptions = ({ onSocialLogin }) => {
  const socialProviders = [
    { 
      id: 'google', 
      name: 'Google', 
      icon: 'Chrome',
      color: 'bg-red-500 hover:bg-red-600'
    },
    { 
      id: 'facebook', 
      name: 'Facebook', 
      icon: 'Facebook',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    { 
      id: 'microsoft', 
      name: 'Microsoft', 
      icon: 'Square',
      color: 'bg-blue-500 hover:bg-blue-600'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-sm text-text-secondary mb-4">
          Quick registration with your existing account
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {socialProviders?.map((provider) => (
          <Button
            key={provider?.id}
            variant="outline"
            onClick={() => onSocialLogin(provider?.id)}
            className="w-full justify-center"
            iconName={provider?.icon}
            iconPosition="left"
          >
            Continue with {provider?.name}
          </Button>
        ))}
      </div>
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-background text-text-secondary">
            Or register manually
          </span>
        </div>
      </div>
    </div>
  );
};

export default SocialLoginOptions;