import React, { useState } from 'react';
import { Section } from '../../src/components/organisms/Section';
import { Grid } from '../../src/components/molecules/Grid';
import { TextInput } from '../../src/components/molecules/TextInput';
import { Select } from '../../src/components/molecules/Select';
import { Checkbox } from '../../src/components/molecules/Checkbox';
import { Radio } from '../../src/components/molecules/Radio';
import { Card } from '../../src/components/molecules/Card';
import { Badge } from '../../src/components/atoms/Badge';

export const CheckoutForm: React.FC = () => {
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Checkout</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Complete your purchase securely
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Form - 2 columns */}
        <div className="space-y-6 lg:col-span-2">
          {/* Shipping Information */}
          <Section
            heading="Shipping Information"
            description="Where should we deliver your order?"
            icon={
              <svg className="h-full w-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                />
              </svg>
            }
            iconColor="primary"
          >
            <Grid columns={{ default: 1, md: 2 }}>
              <TextInput
                name="shipping_firstName"
                label="First Name"
                placeholder="John"
                required
                validate={(value) => {
                  if (!value) return 'First name is required';
                  return undefined;
                }}
              />
              <TextInput
                name="shipping_lastName"
                label="Last Name"
                placeholder="Doe"
                required
                validate={(value) => {
                  if (!value) return 'Last name is required';
                  return undefined;
                }}
              />
            </Grid>

            <TextInput
              name="shipping_email"
              label="Email Address"
              type="email"
              placeholder="john.doe@example.com"
              required
              helperText="Order confirmation will be sent to this email"
              validate={(value) => {
                if (!value) return 'Email is required';
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format';
                return undefined;
              }}
            />

            <TextInput
              name="shipping_phone"
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 123-4567"
              required
              helperText="For delivery updates"
              validate={(value) => {
                if (!value) return 'Phone number is required';
                return undefined;
              }}
            />

            <TextInput
              name="shipping_address"
              label="Street Address"
              placeholder="123 Main Street, Apt 4B"
              required
              validate={(value) => {
                if (!value) return 'Street address is required';
                return undefined;
              }}
            />

            <Grid columns={{ default: 1, md: 2 }}>
              <TextInput
                name="shipping_city"
                label="City"
                placeholder="New York"
                required
                validate={(value) => {
                  if (!value) return 'City is required';
                  return undefined;
                }}
              />
              <TextInput
                name="shipping_zipCode"
                label="ZIP/Postal Code"
                placeholder="10001"
                required
                validate={(value) => {
                  if (!value) return 'ZIP code is required';
                  return undefined;
                }}
              />
            </Grid>

            <Grid columns={{ default: 1, md: 2 }}>
              <Select
                name="shipping_state"
                label="State/Province"
                required
                options={[
                  { value: '', label: 'Select a state' },
                  { value: 'NY', label: 'New York' },
                  { value: 'CA', label: 'California' },
                  { value: 'TX', label: 'Texas' },
                  { value: 'FL', label: 'Florida' },
                ]}
              />
              <Select
                name="shipping_country"
                label="Country"
                required
                options={[
                  { value: 'US', label: 'United States' },
                  { value: 'CA', label: 'Canada' },
                  { value: 'UK', label: 'United Kingdom' },
                  { value: 'AU', label: 'Australia' },
                ]}
              />
            </Grid>
          </Section>

          {/* Billing Information */}
          <Section
            heading="Billing Information"
            description="Payment will be charged to this address"
            icon={
              <svg className="h-full w-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            }
            iconColor="success"
          >
            <Checkbox
              name="sameAsShipping"
              label="Same as shipping address"
              checked={sameAsShipping}
              onChange={(e) => setSameAsShipping(e.target.checked)}
            />

            {!sameAsShipping && (
              <div className="space-y-4 pl-6">
                <Grid columns={{ default: 1, md: 2 }}>
                  <TextInput
                    name="billing_firstName"
                    label="First Name"
                    placeholder="John"
                    required
                  />
                  <TextInput name="billing_lastName" label="Last Name" placeholder="Doe" required />
                </Grid>

                <TextInput
                  name="billing_address"
                  label="Street Address"
                  placeholder="456 Oak Avenue"
                  required
                />

                <Grid columns={{ default: 1, md: 2 }}>
                  <TextInput name="billing_city" label="City" placeholder="Los Angeles" required />
                  <TextInput name="billing_zipCode" label="ZIP Code" placeholder="90001" required />
                </Grid>
              </div>
            )}
          </Section>

          {/* Payment Method */}
          <Section
            heading="Payment Method"
            description="Choose how you'd like to pay"
            icon={
              <svg className="h-full w-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            }
            iconColor="info"
          >
            <Radio
              name="paymentMethod"
              label="Select Payment Method"
              options={[
                {
                  value: 'card',
                  label: 'Credit or Debit Card',
                  description: 'Visa, Mastercard, American Express',
                },
                {
                  value: 'paypal',
                  label: 'PayPal',
                  description: "You'll be redirected to PayPal",
                },
                {
                  value: 'bank',
                  label: 'Bank Transfer',
                  description: 'Manual verification required (2-3 business days)',
                },
              ]}
              defaultValue="card"
              onChange={(value) => setPaymentMethod(value)}
            />

            {paymentMethod === 'card' && (
              <div className="mt-4 space-y-4 rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                <TextInput
                  name="cardNumber"
                  label="Card Number"
                  placeholder="1234 5678 9012 3456"
                  required
                  maxLength={19}
                  validate={(value) => {
                    if (!value) return 'Card number is required';
                    if (value.replace(/\s/g, '').length < 13) return 'Invalid card number';
                    return undefined;
                  }}
                />

                <TextInput
                  name="cardName"
                  label="Cardholder Name"
                  placeholder="JOHN DOE"
                  required
                />

                <Grid columns={{ default: 2 }}>
                  <TextInput
                    name="cardExpiry"
                    label="Expiry Date"
                    placeholder="MM/YY"
                    required
                    maxLength={5}
                  />
                  <TextInput
                    name="cardCvc"
                    label="CVC"
                    placeholder="123"
                    type="password"
                    required
                    maxLength={4}
                    helperText="3-4 digits on back"
                  />
                </Grid>
              </div>
            )}
          </Section>

          {/* Additional Options */}
          <Section
            heading="Additional Options"
            description="Customize your order"
            collapsible
            collapsed
          >
            <Checkbox name="giftWrap" label="Add gift wrapping (+$5.00)" />
            <Checkbox name="expressDelivery" label="Express delivery (+$15.00)" />
            <TextInput
              name="orderNotes"
              label="Order Notes"
              placeholder="Any special instructions?"
              helperText="Optional delivery instructions or gift message"
            />
          </Section>
        </div>

        {/* Order Summary - 1 column */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <Card variant="elevated">
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Order Summary
                  </h2>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Review your items
                  </p>
                </div>

                {/* Order Items */}
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="h-16 w-16 flex-shrink-0 rounded-lg bg-gray-200 dark:bg-gray-700"></div>
                    <div className="flex-1 space-y-1">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                        Premium Wireless Headphones
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Qty: 1</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">$199.99</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="h-16 w-16 flex-shrink-0 rounded-lg bg-gray-200 dark:bg-gray-700"></div>
                    <div className="flex-1 space-y-1">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                        USB-C Cable (3-pack)
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Qty: 1</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">$29.99</p>
                    </div>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="rounded-lg border border-dashed border-gray-300 p-3 dark:border-gray-600">
                  <TextInput
                    name="promoCode"
                    label="Promo Code"
                    placeholder="Enter code"
                    helperText="Have a discount code?"
                  />
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 border-t border-gray-200 pt-4 dark:border-gray-700">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="font-medium text-gray-900 dark:text-white">$229.98</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                    <span className="font-medium text-gray-900 dark:text-white">$9.99</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Tax (8%)</span>
                    <span className="font-medium text-gray-900 dark:text-white">$18.40</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-200 pt-3 dark:border-gray-700">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      $258.37
                    </span>
                  </div>
                </div>

                {/* Security Badge */}
                <div className="rounded-lg bg-green-50 p-3 dark:bg-green-900/20">
                  <div className="flex items-start gap-2">
                    <svg
                      className="h-5 w-5 flex-shrink-0 text-green-600 dark:text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                    <div>
                      <p className="text-xs font-medium text-green-800 dark:text-green-300">
                        Secure Checkout
                      </p>
                      <p className="text-xs text-green-700 dark:text-green-400">
                        Your payment information is encrypted
                      </p>
                    </div>
                  </div>
                </div>

                {/* Place Order Button */}
                <button
                  type="submit"
                  className="w-full rounded-lg bg-primary-600 px-4 py-3 text-center text-base font-semibold text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-600"
                >
                  Place Order
                </button>

                <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                  By placing this order, you agree to our{' '}
                  <a href="#" className="underline hover:text-gray-700 dark:hover:text-gray-300">
                    Terms of Service
                  </a>
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
