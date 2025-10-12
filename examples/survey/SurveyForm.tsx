import React, { useState } from 'react';
import { Section } from '../../src/components/organisms/Section';
import { Tabs } from '../../src/components/organisms/Tabs';
import { Grid } from '../../src/components/molecules/Grid';
import { TextInput } from '../../src/components/molecules/TextInput';
import { TextArea } from '../../src/components/molecules/TextArea';
import { Select } from '../../src/components/molecules/Select';
import { CheckboxList } from '../../src/components/molecules/CheckboxList';
import { Radio } from '../../src/components/molecules/Radio';
import { Slider } from '../../src/components/molecules/Slider';
import { Toggle } from '../../src/components/molecules/Toggle';
import { Card } from '../../src/components/molecules/Card';
import { Badge } from '../../src/components/atoms/Badge';

export const SurveyForm: React.FC = () => {
  const [satisfactionScore, setSatisfactionScore] = useState(7);

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      {/* Header */}
      <div className="text-center">
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-primary-100 p-4 dark:bg-primary-900/30">
            <svg
              className="h-12 w-12 text-primary-600 dark:text-primary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Product Experience Survey
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Help us improve by sharing your experience with FormCraft
        </p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <Badge variant="info">5-10 minutes</Badge>
          <Badge variant="success">Anonymous</Badge>
        </div>
      </div>

      {/* Progress Indicator */}
      <Card variant="outlined">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium text-gray-700 dark:text-gray-300">Progress</span>
              <span className="text-gray-500 dark:text-gray-400">40% Complete</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div className="h-full w-[40%] rounded-full bg-primary-600 transition-all dark:bg-primary-500"></div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabbed Survey Sections */}
      <Tabs
        items={[
          {
            id: 'demographics',
            label: 'About You',
            icon: (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            ),
            content: (
              <div className="space-y-6">
                <Section
                  heading="Demographics"
                  description="Tell us a bit about yourself"
                >
                  <Select
                    name="ageGroup"
                    label="Age Group"
                    options={[
                      { value: '', label: 'Prefer not to say' },
                      { value: '18-24', label: '18-24' },
                      { value: '25-34', label: '25-34' },
                      { value: '35-44', label: '35-44' },
                      { value: '45-54', label: '45-54' },
                      { value: '55+', label: '55+' },
                    ]}
                  />

                  <Select
                    name="role"
                    label="What is your role?"
                    required
                    options={[
                      { value: '', label: 'Select your role' },
                      { value: 'developer', label: 'Software Developer' },
                      { value: 'designer', label: 'Designer' },
                      { value: 'product-manager', label: 'Product Manager' },
                      { value: 'founder', label: 'Founder/CEO' },
                      { value: 'student', label: 'Student' },
                      { value: 'other', label: 'Other' },
                    ]}
                  />

                  <Select
                    name="experience"
                    label="Years of experience in tech"
                    options={[
                      { value: '', label: 'Select experience' },
                      { value: '0-2', label: '0-2 years' },
                      { value: '3-5', label: '3-5 years' },
                      { value: '6-10', label: '6-10 years' },
                      { value: '10+', label: '10+ years' },
                    ]}
                  />

                  <Select
                    name="companySize"
                    label="Company Size"
                    options={[
                      { value: '', label: 'Select company size' },
                      { value: 'solo', label: 'Solo/Freelancer' },
                      { value: '2-10', label: '2-10 employees' },
                      { value: '11-50', label: '11-50 employees' },
                      { value: '51-200', label: '51-200 employees' },
                      { value: '201-1000', label: '201-1000 employees' },
                      { value: '1000+', label: '1000+ employees' },
                    ]}
                  />
                </Section>
              </div>
            ),
          },
          {
            id: 'usage',
            label: 'Usage',
            icon: (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            ),
            content: (
              <div className="space-y-6">
                <Section
                  heading="Product Usage"
                  description="How do you use FormCraft?"
                >
                  <Radio
                    name="frequency"
                    label="How often do you use FormCraft?"
                    options={[
                      { value: 'daily', label: 'Daily' },
                      { value: 'weekly', label: 'Weekly' },
                      { value: 'monthly', label: 'Monthly' },
                      { value: 'rarely', label: 'Rarely' },
                    ]}
                  />

                  <CheckboxList
                    name="features"
                    label="Which features do you use most?"
                    helperText="Select all that apply"
                    options={[
                      { value: 'text-inputs', label: 'Text Input Fields' },
                      { value: 'selects', label: 'Select Dropdowns' },
                      { value: 'checkboxes', label: 'Checkboxes & Radio Buttons' },
                      { value: 'validation', label: 'Form Validation' },
                      { value: 'sections', label: 'Section Components' },
                      { value: 'grid', label: 'Grid Layouts' },
                      { value: 'theming', label: 'Dark Mode / Theming' },
                      { value: 'typescript', label: 'TypeScript Support' },
                    ]}
                  />

                  <Radio
                    name="useCase"
                    label="What is your primary use case?"
                    options={[
                      {
                        value: 'admin',
                        label: 'Admin dashboards',
                        description: 'Internal tools and management interfaces',
                      },
                      {
                        value: 'customer',
                        label: 'Customer-facing forms',
                        description: 'Registration, checkout, contact forms',
                      },
                      {
                        value: 'data',
                        label: 'Data collection',
                        description: 'Surveys, research, feedback forms',
                      },
                      {
                        value: 'prototype',
                        label: 'Rapid prototyping',
                        description: 'Quick mockups and proof of concepts',
                      },
                    ]}
                  />

                  <Toggle
                    name="recommendToOthers"
                    label="Would you recommend FormCraft to others?"
                    helperText="Help us understand your satisfaction"
                  />
                </Section>
              </div>
            ),
          },
          {
            id: 'satisfaction',
            label: 'Satisfaction',
            icon: (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            ),
            content: (
              <div className="space-y-6">
                <Section
                  heading="Overall Satisfaction"
                  description="Rate your experience"
                >
                  <div>
                    <label className="mb-4 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      How satisfied are you with FormCraft overall?
                    </label>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                        <span>Very Dissatisfied</span>
                        <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
                          {satisfactionScore}
                        </span>
                        <span>Very Satisfied</span>
                      </div>
                      <Slider
                        name="satisfaction"
                        min={1}
                        max={10}
                        step={1}
                        defaultValue={satisfactionScore}
                        onChange={(value) => setSatisfactionScore(value)}
                      />
                      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>1</span>
                        <span>2</span>
                        <span>3</span>
                        <span>4</span>
                        <span>5</span>
                        <span>6</span>
                        <span>7</span>
                        <span>8</span>
                        <span>9</span>
                        <span>10</span>
                      </div>
                    </div>
                  </div>

                  <Grid columns={{ default: 1, md: 2 }}>
                    <div>
                      <label className="mb-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Ease of Use
                      </label>
                      <Slider name="easeOfUse" min={1} max={5} step={1} defaultValue={4} />
                      <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>Difficult</span>
                        <span>Very Easy</span>
                      </div>
                    </div>

                    <div>
                      <label className="mb-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Documentation Quality
                      </label>
                      <Slider name="documentation" min={1} max={5} step={1} defaultValue={4} />
                      <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>Poor</span>
                        <span>Excellent</span>
                      </div>
                    </div>

                    <div>
                      <label className="mb-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Performance
                      </label>
                      <Slider name="performance" min={1} max={5} step={1} defaultValue={5} />
                      <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>Slow</span>
                        <span>Fast</span>
                      </div>
                    </div>

                    <div>
                      <label className="mb-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Customization
                      </label>
                      <Slider name="customization" min={1} max={5} step={1} defaultValue={4} />
                      <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>Limited</span>
                        <span>Flexible</span>
                      </div>
                    </div>
                  </Grid>

                  <CheckboxList
                    name="improvements"
                    label="What could we improve?"
                    helperText="Select all that apply"
                    options={[
                      { value: 'more-components', label: 'More component variety' },
                      { value: 'better-docs', label: 'Better documentation' },
                      { value: 'more-examples', label: 'More examples' },
                      { value: 'performance', label: 'Performance optimization' },
                      { value: 'accessibility', label: 'Accessibility features' },
                      { value: 'mobile', label: 'Mobile responsiveness' },
                      { value: 'theming', label: 'Theming options' },
                      { value: 'typescript', label: 'TypeScript improvements' },
                    ]}
                  />
                </Section>
              </div>
            ),
          },
          {
            id: 'feedback',
            label: 'Feedback',
            icon: (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                />
              </svg>
            ),
            content: (
              <div className="space-y-6">
                <Section
                  heading="Your Feedback"
                  description="Share your thoughts with us"
                >
                  <TextArea
                    name="whatYouLike"
                    label="What do you like most about FormCraft?"
                    placeholder="Tell us what you love..."
                    rows={4}
                    helperText="Your positive feedback helps us know what to keep doing"
                  />

                  <TextArea
                    name="whatToImprove"
                    label="What should we improve?"
                    placeholder="Tell us how we can do better..."
                    rows={4}
                    helperText="Constructive criticism helps us improve"
                  />

                  <TextArea
                    name="featureRequest"
                    label="What features would you like to see?"
                    placeholder="Share your ideas for new features..."
                    rows={4}
                    helperText="Help shape the future of FormCraft"
                  />

                  <TextInput
                    name="contactEmail"
                    label="Email (optional)"
                    type="email"
                    placeholder="your.email@example.com"
                    helperText="In case we need to follow up on your feedback"
                  />

                  <Toggle
                    name="betaTester"
                    label="I'd like to be a beta tester for new features"
                    helperText="Get early access to upcoming features"
                  />
                </Section>
              </div>
            ),
          },
        ]}
        defaultTab="demographics"
      />

      {/* Submit Section */}
      <Card variant="outlined">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="anonymous"
              defaultChecked
              className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="anonymous" className="text-sm text-gray-700 dark:text-gray-300">
              Submit anonymously (your email will not be collected unless you provide it)
            </label>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Save Progress
            </button>
            <button
              type="submit"
              className="rounded-lg bg-primary-600 px-8 py-3 text-sm font-semibold text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-600"
            >
              Submit Survey
            </button>
          </div>

          <p className="text-center text-xs text-gray-500 dark:text-gray-400">
            Thank you for taking the time to share your feedback!
          </p>
        </div>
      </Card>
    </div>
  );
};
