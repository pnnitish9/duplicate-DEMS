import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { name: 'Dashboard', path: '/multi-role-dashboard', icon: 'LayoutDashboard' },
    { name: 'Discover Events', path: '/event-discovery-details', icon: 'Calendar' },
    { name: 'Register', path: '/registration-flow', icon: 'UserPlus' },
    { name: 'My Tickets', path: '/digital-ticket-wallet', icon: 'Ticket' },
  ];

  const secondaryItems = [
    { name: 'Settings', path: '/settings', icon: 'Settings' },
    { name: 'Help', path: '/help', icon: 'HelpCircle' },
    { name: 'Admin', path: '/admin', icon: 'Shield' },
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-border elevation-subtle">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center">
          <Link to="/multi-role-dashboard" className="flex items-center space-x-3 hover-lift">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg academic-gradient">
              <Icon name="Calendar" size={24} color="white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-text-primary tracking-tight">DEMP</span>
              <span className="text-xs text-text-secondary font-medium">Portal</span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth hover-lift ${
                isActivePath(item?.path)
                  ? 'bg-primary text-primary-foreground shadow-academic'
                  : 'text-text-secondary hover:text-text-primary hover:bg-muted'
              }`}
            >
              <Icon name={item?.icon} size={18} strokeWidth={2} />
              <span>{item?.name}</span>
            </Link>
          ))}
          
          {/* More Menu */}
          <div className="relative group">
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-muted transition-smooth hover-lift">
              <Icon name="MoreHorizontal" size={18} strokeWidth={2} />
              <span>More</span>
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg elevation-medium opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth">
              <div className="py-2">
                {secondaryItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    className="flex items-center space-x-3 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                  >
                    <Icon name={item?.icon} size={16} strokeWidth={2} />
                    <span>{item?.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <Icon name="Bell" size={16} strokeWidth={2} />
          </Button>
          <Button variant="default" size="sm" className="bg-conversion-accent hover:bg-conversion-accent/90 text-white pulse-subtle">
            Create Event
          </Button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Icon name="User" size={16} color="white" strokeWidth={2} />
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-text-secondary hover:text-text-primary hover:bg-muted transition-smooth"
        >
          <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} strokeWidth={2} />
        </button>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-surface border-t border-border slide-in-right">
          <div className="px-6 py-4 space-y-2">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-smooth ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={20} strokeWidth={2} />
                <span>{item?.name}</span>
              </Link>
            ))}
            
            <div className="border-t border-border pt-2 mt-4">
              {secondaryItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-muted transition-smooth"
                >
                  <Icon name={item?.icon} size={20} strokeWidth={2} />
                  <span>{item?.name}</span>
                </Link>
              ))}
            </div>
            
            <div className="border-t border-border pt-4 mt-4 space-y-3">
              <Button variant="outline" fullWidth>
                <Icon name="Bell" size={16} strokeWidth={2} />
                Notifications
              </Button>
              <Button variant="default" fullWidth className="bg-conversion-accent hover:bg-conversion-accent/90 text-white">
                Create Event
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;