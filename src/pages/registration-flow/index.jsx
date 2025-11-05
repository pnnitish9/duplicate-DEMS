import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import ProgressIndicator from './components/ProgressIndicator';
import EventSummaryCard from './components/EventSummaryCard';
import PersonalInfoForm from './components/PersonalInfoForm';
import PreferencesForm from './components/PreferencesForm';
import PaymentForm from './components/PaymentForm';
import ConfirmationStep from './components/ConfirmationStep';
import SocialLoginOptions from './components/SocialLoginOptions';
import GuestRegistrationOption from './components/GuestRegistrationOption';

const RegistrationFlow = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [isGuest, setIsGuest] = useState(false);
  const [savedData, setSavedData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Mock event data - in real app, this would come from route params or API
  const eventData = {
    id: "evt_001",
    title: "Annual Tech Innovation Summit 2024",
    image: "https://images.unsplash.com/photo-1733397255916-4c5e76cfdbf3",
    imageAlt: "Modern conference hall with large screens displaying tech innovation graphics and attendees networking",
    date: "December 15, 2024",
    time: "9:00 AM - 6:00 PM",
    location: "Innovation Center, Silicon Valley",
    price: "$149.00",
    organizer: "Tech Innovation Hub",
    capacity: 500,
    registered: 342
  };

  const steps = [
  { title: "Account Setup", description: "Login or create account" },
  { title: "Personal Information", description: "Basic details" },
  { title: "Preferences", description: "Event preferences" },
  { title: "Payment", description: "Complete registration" },
  { title: "Confirmation", description: "Registration complete" }];


  const [formData, setFormData] = useState({
    // Personal Info
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    ageRange: "",
    organization: "",

    // Preferences
    interests: [],
    dietaryRestrictions: "",
    dietarySpecification: "",
    accessibilityNeeds: "",
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: false,

    // Payment
    cardNumber: "",
    cardholderName: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
    agreeToTerms: false,
    agreeToRefundPolicy: false
  });

  // Load saved data on component mount
  useEffect(() => {
    const saved = localStorage.getItem('registrationData');
    if (saved) {
      const parsedData = JSON.parse(saved);
      setSavedData(parsedData);
      setFormData((prev) => ({ ...prev, ...parsedData?.formData }));
      setCurrentStep(parsedData?.step || 0);
    }
  }, []);

  // Save data to localStorage on form changes
  useEffect(() => {
    if (currentStep > 0) {
      const dataToSave = {
        step: currentStep,
        formData,
        timestamp: Date.now()
      };
      localStorage.setItem('registrationData', JSON.stringify(dataToSave));
    }
  }, [currentStep, formData]);

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1: // Personal Information
        if (!formData?.firstName?.trim()) newErrors.firstName = "First name is required";
        if (!formData?.lastName?.trim()) newErrors.lastName = "Last name is required";
        if (!formData?.email?.trim()) newErrors.email = "Email is required";else
        if (!/\S+@\S+\.\S+/?.test(formData?.email)) newErrors.email = "Invalid email format";
        if (!formData?.phone?.trim()) newErrors.phone = "Phone number is required";
        break;

      case 3: // Payment
        if (!formData?.agreeToTerms) newErrors.agreeToTerms = "You must agree to the terms and conditions";
        if (!formData?.agreeToRefundPolicy) newErrors.agreeToRefundPolicy = "You must agree to the refund policy";
        if (!formData?.cardNumber?.trim()) newErrors.cardNumber = "Card number is required";
        if (!formData?.cardholderName?.trim()) newErrors.cardholderName = "Cardholder name is required";
        if (!formData?.expiryMonth) newErrors.expiryMonth = "Expiry month is required";
        if (!formData?.expiryYear) newErrors.expiryYear = "Expiry year is required";
        if (!formData?.cvv?.trim()) newErrors.cvv = "CVV is required";
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = async () => {
    if (validateStep(currentStep)) {
      if (currentStep === 3) {// Payment step
        setIsLoading(true);
        // Simulate payment processing
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsLoading(false);
        // Clear saved data after successful payment
        localStorage.removeItem('registrationData');
      }
      setCurrentStep((prev) => Math.min(prev + 1, steps?.length - 1));
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSocialLogin = (provider) => {
    // Mock social login - in real app, this would integrate with OAuth
    console.log(`Logging in with ${provider}`);
    // Auto-fill some data for demo
    setFormData((prev) => ({
      ...prev,
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com"
    }));
    setCurrentStep(1);
  };

  const handleAddToCalendar = () => {
    // Generate calendar event
    const startDate = new Date('2024-12-15T09:00:00');
    const endDate = new Date('2024-12-15T18:00:00');

    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventData?.title)}&dates=${startDate?.toISOString()?.replace(/[-:]/g, '')?.split('.')?.[0]}Z/${endDate?.toISOString()?.replace(/[-:]/g, '')?.split('.')?.[0]}Z&details=${encodeURIComponent('Event registration confirmed')}&location=${encodeURIComponent(eventData?.location)}`;

    window.open(calendarUrl, '_blank');
  };

  const handleShareEvent = () => {
    if (navigator.share) {
      navigator.share({
        title: eventData?.title,
        text: `I just registered for ${eventData?.title}!`,
        url: window.location?.href
      });
    } else {
      // Fallback to copying to clipboard
      navigator.clipboard?.writeText(window.location?.href);
      alert('Event link copied to clipboard!');
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Register for {eventData?.title}
              </h2>
              <p className="text-text-secondary">
                Join us for an amazing event experience
              </p>
            </div>
            <EventSummaryCard event={eventData} />
            <GuestRegistrationOption
              isGuest={isGuest}
              onGuestToggle={setIsGuest} />

            {!isGuest && <SocialLoginOptions onSocialLogin={handleSocialLogin} />}
          </div>);


      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Personal Information
              </h2>
              <p className="text-text-secondary">
                Tell us a bit about yourself
              </p>
            </div>
            <PersonalInfoForm
              formData={formData}
              setFormData={setFormData}
              errors={errors} />

          </div>);


      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Event Preferences
              </h2>
              <p className="text-text-secondary">
                Help us personalize your experience
              </p>
            </div>
            <PreferencesForm
              formData={formData}
              setFormData={setFormData}
              errors={errors} />

          </div>);


      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Complete Registration
              </h2>
              <p className="text-text-secondary">
                Secure your spot at the event
              </p>
            </div>
            <PaymentForm
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              eventPrice={eventData?.price} />

          </div>);


      case 4:
        return (
          <ConfirmationStep
            formData={formData}
            eventData={eventData}
            onAddToCalendar={handleAddToCalendar}
            onShareEvent={handleShareEvent} />);



      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-6">
          {/* Progress Indicator */}
          {currentStep < 4 &&
          <ProgressIndicator
            currentStep={currentStep}
            totalSteps={steps?.length}
            steps={steps} />

          }
          
          {/* Saved Data Notice */}
          {savedData && currentStep === 0 &&
          <div className="mb-6 bg-conversion-accent/10 border border-conversion-accent/20 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Icon name="Clock" size={20} className="text-conversion-accent flex-shrink-0" strokeWidth={2} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">
                    Continue Previous Registration
                  </p>
                  <p className="text-sm text-text-secondary">
                    We found a saved registration from {new Date(savedData.timestamp)?.toLocaleDateString()}
                  </p>
                </div>
                <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  localStorage.removeItem('registrationData');
                  setSavedData(null);
                  setCurrentStep(0);
                  setFormData({
                    firstName: "", lastName: "", email: "", phone: "", gender: "", ageRange: "", organization: "",
                    interests: [], dietaryRestrictions: "", dietarySpecification: "", accessibilityNeeds: "",
                    emailNotifications: true, smsNotifications: false, marketingEmails: false,
                    cardNumber: "", cardholderName: "", expiryMonth: "", expiryYear: "", cvv: "",
                    agreeToTerms: false, agreeToRefundPolicy: false
                  });
                }}>

                  Start Fresh
                </Button>
              </div>
            </div>
          }
          
          {/* Main Content */}
          <div className="bg-card border border-border rounded-lg elevation-subtle">
            <div className="p-8">
              {renderStepContent()}
            </div>
            
            {/* Navigation Buttons */}
            {currentStep < 4 &&
            <div className="border-t border-border p-6">
                <div className="flex justify-between">
                  <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  iconName="ChevronLeft"
                  iconPosition="left">

                    Previous
                  </Button>
                  
                  <div className="flex space-x-3">
                    {currentStep > 0 && currentStep < 3 &&
                  <Button
                    variant="secondary"
                    onClick={() => {
                      // Save and exit
                      navigate('/multi-role-dashboard');
                    }}>

                        Save & Continue Later
                      </Button>
                  }
                    
                    <Button
                    variant="default"
                    onClick={handleNext}
                    loading={isLoading}
                    iconName={currentStep === 3 ? "CreditCard" : "ChevronRight"}
                    iconPosition="right"
                    className="bg-primary hover:bg-primary/90">

                      {currentStep === 0 ? 'Start Registration' :
                    currentStep === 3 ? 'Complete Payment' : 'Continue'}
                    </Button>
                  </div>
                </div>
              </div>
            }
            
            {/* Final Step Actions */}
            {currentStep === 4 &&
            <div className="border-t border-border p-6">
                <div className="flex justify-center space-x-4">
                  <Button
                  variant="outline"
                  onClick={() => navigate('/event-discovery-details')}
                  iconName="Search"
                  iconPosition="left">

                    Discover More Events
                  </Button>
                  <Button
                  variant="default"
                  onClick={() => navigate('/digital-ticket-wallet')}
                  iconName="Ticket"
                  iconPosition="left"
                  className="bg-primary hover:bg-primary/90">

                    View My Tickets
                  </Button>
                </div>
              </div>
            }
          </div>
          
          {/* Help Section */}
          <div className="mt-8 text-center">
            <p className="text-sm text-text-secondary mb-2">
              Need help with registration?
            </p>
            <div className="flex justify-center space-x-4">
              <button className="text-sm text-primary hover:text-primary/80 transition-smooth">
                Contact Support
              </button>
              <span className="text-text-secondary">•</span>
              <button className="text-sm text-primary hover:text-primary/80 transition-smooth">
                Registration FAQ
              </button>
              <span className="text-text-secondary">•</span>
              <button className="text-sm text-primary hover:text-primary/80 transition-smooth">
                Live Chat
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>);

};

export default RegistrationFlow;