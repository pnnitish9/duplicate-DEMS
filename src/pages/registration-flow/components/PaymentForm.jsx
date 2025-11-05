import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const PaymentForm = ({ formData, setFormData, errors, eventPrice }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');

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

  const monthOptions = Array.from({ length: 12 }, (_, i) => ({
    value: String(i + 1)?.padStart(2, '0'),
    label: String(i + 1)?.padStart(2, '0')
  }));

  const currentYear = new Date()?.getFullYear();
  const yearOptions = Array.from({ length: 10 }, (_, i) => ({
    value: String(currentYear + i),
    label: String(currentYear + i)
  }));

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: 'CreditCard' },
    { id: 'paypal', name: 'PayPal', icon: 'Wallet' },
    { id: 'bank', name: 'Bank Transfer', icon: 'Building2' }
  ];

  return (
    <div className="space-y-6">
      {/* Payment Summary */}
      <div className="bg-muted rounded-lg p-4">
        <h4 className="font-semibold text-text-primary mb-3">Payment Summary</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Event Registration</span>
            <span className="text-text-primary">{eventPrice}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Processing Fee</span>
            <span className="text-text-primary">$2.50</span>
          </div>
          <div className="border-t border-border pt-2 mt-2">
            <div className="flex justify-between font-semibold">
              <span className="text-text-primary">Total</span>
              <span className="text-primary">
                ${(parseFloat(eventPrice?.replace('$', '')) + 2.50)?.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Payment Method Selection */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-3">
          Payment Method
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {paymentMethods?.map((method) => (
            <button
              key={method?.id}
              type="button"
              onClick={() => setPaymentMethod(method?.id)}
              className={`flex items-center justify-center p-4 border-2 rounded-lg transition-smooth hover-lift ${
                paymentMethod === method?.id
                  ? 'border-primary bg-primary/5 text-primary' :'border-border bg-card text-text-secondary hover:border-primary/50'
              }`}
            >
              <Icon name={method?.icon} size={20} strokeWidth={2} className="mr-2" />
              <span className="text-sm font-medium">{method?.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Card Payment Form */}
      {paymentMethod === 'card' && (
        <div className="space-y-4">
          <Input
            label="Card Number"
            type="text"
            placeholder="1234 5678 9012 3456"
            value={formData?.cardNumber}
            onChange={(e) => handleInputChange('cardNumber', e?.target?.value)}
            error={errors?.cardNumber}
            required
          />
          
          <Input
            label="Cardholder Name"
            type="text"
            placeholder="Name as it appears on card"
            value={formData?.cardholderName}
            onChange={(e) => handleInputChange('cardholderName', e?.target?.value)}
            error={errors?.cardholderName}
            required
          />

          <div className="grid grid-cols-3 gap-4">
            <Select
              label="Expiry Month"
              placeholder="MM"
              options={monthOptions}
              value={formData?.expiryMonth}
              onChange={(value) => handleInputChange('expiryMonth', value)}
              error={errors?.expiryMonth}
              required
            />
            <Select
              label="Expiry Year"
              placeholder="YYYY"
              options={yearOptions}
              value={formData?.expiryYear}
              onChange={(value) => handleInputChange('expiryYear', value)}
              error={errors?.expiryYear}
              required
            />
            <Input
              label="CVV"
              type="text"
              placeholder="123"
              value={formData?.cvv}
              onChange={(e) => handleInputChange('cvv', e?.target?.value)}
              error={errors?.cvv}
              required
            />
          </div>
        </div>
      )}
      {/* PayPal */}
      {paymentMethod === 'paypal' && (
        <div className="text-center py-8">
          <Icon name="Wallet" size={48} className="mx-auto mb-4 text-primary" />
          <p className="text-text-secondary mb-4">
            You will be redirected to PayPal to complete your payment securely.
          </p>
        </div>
      )}
      {/* Bank Transfer */}
      {paymentMethod === 'bank' && (
        <div className="bg-muted rounded-lg p-4">
          <h4 className="font-semibold text-text-primary mb-3">Bank Transfer Details</h4>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-text-secondary">Account Name:</span>
              <span className="ml-2 text-text-primary font-medium">DEMP Portal Events</span>
            </div>
            <div>
              <span className="text-text-secondary">Account Number:</span>
              <span className="ml-2 text-text-primary font-medium">1234567890</span>
            </div>
            <div>
              <span className="text-text-secondary">Routing Number:</span>
              <span className="ml-2 text-text-primary font-medium">021000021</span>
            </div>
            <div>
              <span className="text-text-secondary">Reference:</span>
              <span className="ml-2 text-text-primary font-medium">REG-{Date.now()}</span>
            </div>
          </div>
        </div>
      )}
      {/* Terms and Conditions */}
      <div className="space-y-3">
        <Checkbox
          label="I agree to the Terms and Conditions"
          description="By registering, you agree to our event policies and terms of service"
          checked={formData?.agreeToTerms}
          onChange={(e) => handleCheckboxChange('agreeToTerms', e?.target?.checked)}
          error={errors?.agreeToTerms}
          required
        />
        <Checkbox
          label="I agree to the Refund Policy"
          description="Refunds are available up to 48 hours before the event start time"
          checked={formData?.agreeToRefundPolicy}
          onChange={(e) => handleCheckboxChange('agreeToRefundPolicy', e?.target?.checked)}
          error={errors?.agreeToRefundPolicy}
          required
        />
      </div>
    </div>
  );
};

export default PaymentForm;