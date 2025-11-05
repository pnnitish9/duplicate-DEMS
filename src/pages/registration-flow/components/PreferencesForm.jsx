import React from 'react';
import { Checkbox, CheckboxGroup } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const PreferencesForm = ({ formData, setFormData, errors }) => {
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCheckboxChange = (field, checked) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked
    }));
  };

  const handleInterestChange = (interest, checked) => {
    setFormData(prev => ({
      ...prev,
      interests: checked 
        ? [...prev?.interests, interest]
        : prev?.interests?.filter(i => i !== interest)
    }));
  };

  const dietaryOptions = [
    { value: 'none', label: 'No dietary restrictions' },
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'gluten-free', label: 'Gluten-free' },
    { value: 'halal', label: 'Halal' },
    { value: 'kosher', label: 'Kosher' },
    { value: 'other', label: 'Other (specify below)' }
  ];

  const interestCategories = [
    'Technology & Innovation',
    'Business & Entrepreneurship',
    'Arts & Culture',
    'Science & Research',
    'Health & Wellness',
    'Education & Learning',
    'Sports & Recreation',
    'Social Impact & Volunteering'
  ];

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-text-primary mb-3">
          Event Interests
        </label>
        <p className="text-sm text-text-secondary mb-4">
          Select categories that interest you to receive personalized event recommendations
        </p>
        <CheckboxGroup>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {interestCategories?.map((interest) => (
              <Checkbox
                key={interest}
                label={interest}
                checked={formData?.interests?.includes(interest)}
                onChange={(e) => handleInterestChange(interest, e?.target?.checked)}
              />
            ))}
          </div>
        </CheckboxGroup>
      </div>
      <Select
        label="Dietary Restrictions"
        placeholder="Select your dietary preferences"
        description="Help us ensure appropriate catering options"
        options={dietaryOptions}
        value={formData?.dietaryRestrictions}
        onChange={(value) => handleInputChange('dietaryRestrictions', value)}
        error={errors?.dietaryRestrictions}
      />
      {formData?.dietaryRestrictions === 'other' && (
        <Input
          label="Please specify your dietary restrictions"
          type="text"
          placeholder="Describe your specific dietary needs"
          value={formData?.dietarySpecification}
          onChange={(e) => handleInputChange('dietarySpecification', e?.target?.value)}
          error={errors?.dietarySpecification}
        />
      )}
      <Input
        label="Accessibility Requirements"
        type="text"
        placeholder="Any accessibility accommodations needed?"
        description="We want to ensure everyone can participate comfortably"
        value={formData?.accessibilityNeeds}
        onChange={(e) => handleInputChange('accessibilityNeeds', e?.target?.value)}
        error={errors?.accessibilityNeeds}
      />
      <div className="space-y-4">
        <label className="block text-sm font-medium text-text-primary">
          Communication Preferences
        </label>
        <div className="space-y-3">
          <Checkbox
            label="Email notifications for event updates"
            description="Receive important updates about this event"
            checked={formData?.emailNotifications}
            onChange={(e) => handleCheckboxChange('emailNotifications', e?.target?.checked)}
          />
          <Checkbox
            label="SMS notifications for urgent updates"
            description="Get last-minute changes and reminders via text"
            checked={formData?.smsNotifications}
            onChange={(e) => handleCheckboxChange('smsNotifications', e?.target?.checked)}
          />
          <Checkbox
            label="Marketing communications"
            description="Receive information about similar events and platform updates"
            checked={formData?.marketingEmails}
            onChange={(e) => handleCheckboxChange('marketingEmails', e?.target?.checked)}
          />
        </div>
      </div>
    </div>
  );
};

export default PreferencesForm;