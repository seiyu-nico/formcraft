import React from 'react';
import { Section } from '../../src/components/organisms/Section';
import { Grid } from '../../src/components/molecules/Grid';
import { TextInput } from '../../src/components/molecules/TextInput';
import { TextArea } from '../../src/components/molecules/TextArea';
import { Select } from '../../src/components/molecules/Select';
import { Checkbox } from '../../src/components/molecules/Checkbox';
import { Card } from '../../src/components/molecules/Card';

export const ContactForm: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl p-6">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Get in Touch</h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Contact Info Cards - Left Side */}
        <div className="space-y-4 lg:col-span-1">
          <Card variant="outlined">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30">
                <svg
                  className="h-6 w-6 text-primary-600 dark:text-primary-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Email</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  support@formcraft.dev
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">hello@formcraft.dev</p>
              </div>
            </div>
          </Card>

          <Card variant="outlined">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-success-100 dark:bg-success-900/30">
                <svg
                  className="h-6 w-6 text-success-600 dark:text-success-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Phone</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Mon-Fri, 9am-6pm EST</p>
              </div>
            </div>
          </Card>

          <Card variant="outlined">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-info-100 dark:bg-info-900/30">
                <svg
                  className="h-6 w-6 text-info-600 dark:text-info-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Office</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  123 Innovation Street
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  San Francisco, CA 94103
                </p>
              </div>
            </div>
          </Card>

          <Card variant="outlined">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-warning-100 dark:bg-warning-900/30">
                <svg
                  className="h-6 w-6 text-warning-600 dark:text-warning-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Response Time</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  We typically respond within 24 hours during business days
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Contact Form - Right Side */}
        <div className="lg:col-span-2">
          <Card variant="elevated">
            <Section
              heading="Send us a Message"
              description="Fill out the form below and we'll get back to you soon"
            >
              <Grid columns={{ default: 1, md: 2 }}>
                <TextInput
                  name="firstName"
                  label="First Name"
                  placeholder="John"
                  required
                  validate={(value) => {
                    if (!value) return 'First name is required';
                    if (value.length < 2) return 'Name must be at least 2 characters';
                    return undefined;
                  }}
                />
                <TextInput
                  name="lastName"
                  label="Last Name"
                  placeholder="Doe"
                  required
                  validate={(value) => {
                    if (!value) return 'Last name is required';
                    if (value.length < 2) return 'Name must be at least 2 characters';
                    return undefined;
                  }}
                />
              </Grid>

              <Grid columns={{ default: 1, md: 2 }}>
                <TextInput
                  name="email"
                  label="Email Address"
                  type="email"
                  placeholder="john.doe@example.com"
                  required
                  validate={(value) => {
                    if (!value) return 'Email is required';
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                      return 'Please enter a valid email';
                    return undefined;
                  }}
                />
                <TextInput
                  name="phone"
                  label="Phone Number"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  helperText="Optional - for urgent matters"
                />
              </Grid>

              <TextInput
                name="company"
                label="Company"
                placeholder="Acme Inc."
                helperText="Optional"
              />

              <Select
                name="subject"
                label="Subject"
                required
                options={[
                  { value: '', label: 'Please select a subject' },
                  { value: 'general', label: 'General Inquiry' },
                  { value: 'support', label: 'Technical Support' },
                  { value: 'sales', label: 'Sales & Pricing' },
                  { value: 'partnership', label: 'Partnership Opportunities' },
                  { value: 'feedback', label: 'Feedback & Suggestions' },
                  { value: 'bug', label: 'Report a Bug' },
                  { value: 'other', label: 'Other' },
                ]}
                validate={(value) => {
                  if (!value) return 'Please select a subject';
                  return undefined;
                }}
              />

              <TextArea
                name="message"
                label="Message"
                placeholder="Tell us how we can help you..."
                rows={6}
                required
                maxLength={1000}
                helperText="Maximum 1000 characters"
                validate={(value) => {
                  if (!value) return 'Message is required';
                  if (value.length < 10) return 'Please provide more details (minimum 10 characters)';
                  return undefined;
                }}
              />

              <Select
                name="priority"
                label="Priority"
                options={[
                  { value: 'low', label: 'Low - General inquiry' },
                  { value: 'medium', label: 'Medium - Response needed soon' },
                  { value: 'high', label: 'High - Urgent matter' },
                ]}
                helperText="How urgent is your inquiry?"
              />

              <div className="space-y-3">
                <Checkbox
                  name="newsletter"
                  label="Subscribe to our newsletter for updates and tips"
                />
                <Checkbox
                  name="terms"
                  label="I agree to the privacy policy and terms of service"
                  required
                  validate={(value) => {
                    if (!value) return 'You must agree to continue';
                    return undefined;
                  }}
                />
              </div>

              <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-between sm:gap-4">
                <button
                  type="button"
                  className="order-2 rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 sm:order-1"
                >
                  Clear Form
                </button>
                <button
                  type="submit"
                  className="order-1 rounded-lg bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-600 sm:order-2"
                >
                  Send Message
                </button>
              </div>

              <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                We respect your privacy. Your information will never be shared with third parties.
              </p>
            </Section>
          </Card>
        </div>
      </div>
    </div>
  );
};
