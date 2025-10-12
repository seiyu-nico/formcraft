import React, { useState } from 'react';
import { Section } from '../../src/components/organisms/Section';
import { Grid } from '../../src/components/molecules/Grid';
import { TextInput } from '../../src/components/molecules/TextInput';
import { TextArea } from '../../src/components/molecules/TextArea';
import { Select } from '../../src/components/molecules/Select';
import { CheckboxList } from '../../src/components/molecules/CheckboxList';
import { Radio } from '../../src/components/molecules/Radio';
import { Slider } from '../../src/components/molecules/Slider';
import { Toggle } from '../../src/components/molecules/Toggle';
import { Badge } from '../../src/components/atoms/Badge';
import { Divider } from '../../src/components/atoms/Divider';

export const JobApplicationForm: React.FC = () => {
  const [hasExperience, setHasExperience] = useState(true);

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      {/* Header */}
      <div className="rounded-xl bg-gradient-to-r from-primary-600 to-primary-800 p-8 text-white dark:from-primary-500 dark:to-primary-700">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Job Application</h1>
            <p className="mt-2 text-lg text-primary-100">Senior Frontend Developer</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge color="info">Remote</Badge>
              <Badge color="success">Full-time</Badge>
              <Badge color="warning">$120k - $180k</Badge>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-primary-100">Job ID</p>
            <p className="text-lg font-semibold">#FE-2024-001</p>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <Section
        heading="Personal Information"
        description="Tell us about yourself"
        icon={
          <svg className="h-full w-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        }
        iconColor="primary"
      >
        <Grid columns={{ default: 1, md: 2 }}>
          <TextInput
            name="firstName"
            label="First Name"
            placeholder="John"
            required
            validate={(value) => {
              if (!value) return 'First name is required';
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
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format';
              return undefined;
            }}
          />
          <TextInput
            name="phone"
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 123-4567"
            required
          />
        </Grid>

        <Grid columns={{ default: 1, md: 2 }}>
          <TextInput name="location" label="Current Location" placeholder="San Francisco, CA" />
          <TextInput
            name="linkedin"
            label="LinkedIn Profile"
            placeholder="linkedin.com/in/johndoe"
            helperText="Optional but recommended"
          />
        </Grid>

        <Grid columns={{ default: 1, md: 2 }}>
          <TextInput
            name="portfolio"
            label="Portfolio Website"
            type="url"
            placeholder="https://johndoe.dev"
          />
          <TextInput
            name="github"
            label="GitHub Profile"
            placeholder="github.com/johndoe"
            helperText="Optional"
          />
        </Grid>
      </Section>

      {/* Position Details */}
      <Section
        heading="Position Details"
        description="Tell us about your interest in this role"
        icon={
          <svg className="h-full w-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        }
        iconColor="success"
      >
        <Radio
          name="workType"
          label="Work Type Preference"
          options={[
            {
              value: 'full-time',
              label: 'Full-time',
              description: '40 hours per week',
            },
            {
              value: 'part-time',
              label: 'Part-time',
              description: '20-30 hours per week',
            },
            {
              value: 'contract',
              label: 'Contract',
              description: 'Project-based engagement',
            },
          ]}
          defaultValue="full-time"
        />

        <Grid columns={{ default: 1, md: 2 }}>
          <Select
            name="availability"
            label="When can you start?"
            required
            options={[
              { value: '', label: 'Select availability' },
              { value: 'immediately', label: 'Immediately' },
              { value: '2weeks', label: 'Within 2 weeks' },
              { value: '1month', label: 'Within 1 month' },
              { value: '2months', label: 'Within 2 months' },
              { value: 'flexible', label: 'Flexible' },
            ]}
          />
          <Select
            name="workLocation"
            label="Work Location Preference"
            options={[
              { value: 'remote', label: 'Fully Remote' },
              { value: 'hybrid', label: 'Hybrid' },
              { value: 'onsite', label: 'On-site' },
              { value: 'flexible', label: 'Flexible' },
            ]}
          />
        </Grid>

        <div>
          <label className="mb-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Expected Salary Range (USD/year)
          </label>
          <Slider
            name="salaryRange"
            min={60000}
            max={250000}
            step={10000}
            defaultValue={120000}
            helperText="Move the slider to set your expected salary"
          />
        </div>

        <Toggle
          name="willingToRelocate"
          label="Willing to relocate if required"
          helperText="For hybrid or on-site positions"
        />
      </Section>

      {/* Experience & Skills */}
      <Section
        heading="Experience & Skills"
        description="Share your professional background"
        icon={
          <svg className="h-full w-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
            />
          </svg>
        }
        iconColor="info"
      >
        <Grid columns={{ default: 1, md: 2 }}>
          <Select
            name="yearsExperience"
            label="Years of Experience"
            required
            options={[
              { value: '', label: 'Select experience level' },
              { value: '0-1', label: '0-1 years' },
              { value: '1-3', label: '1-3 years' },
              { value: '3-5', label: '3-5 years' },
              { value: '5-8', label: '5-8 years' },
              { value: '8+', label: '8+ years' },
            ]}
            onChange={(value) => setHasExperience(value !== '0-1')}
          />
          <TextInput
            name="currentJobTitle"
            label="Current/Most Recent Job Title"
            placeholder="Senior Frontend Developer"
          />
        </Grid>

        <CheckboxList
          name="technicalSkills"
          label="Technical Skills"
          helperText="Select all that apply"
          options={[
            { value: 'react', label: 'React.js' },
            { value: 'typescript', label: 'TypeScript' },
            { value: 'nextjs', label: 'Next.js' },
            { value: 'vue', label: 'Vue.js' },
            { value: 'angular', label: 'Angular' },
            { value: 'nodejs', label: 'Node.js' },
            { value: 'graphql', label: 'GraphQL' },
            { value: 'rest', label: 'REST APIs' },
            { value: 'testing', label: 'Testing (Jest, Vitest, etc.)' },
            { value: 'tailwind', label: 'Tailwind CSS' },
            { value: 'webpack', label: 'Webpack/Vite' },
            { value: 'git', label: 'Git' },
          ]}
        />

        {hasExperience && (
          <TextArea
            name="experience"
            label="Professional Experience"
            placeholder="Describe your relevant work experience, key achievements, and projects..."
            rows={6}
            required
            helperText="Highlight your most relevant experience for this role"
            validate={(value) => {
              if (!value) return 'Please describe your experience';
              if (value.length < 50)
                return 'Please provide more details (minimum 50 characters)';
              return undefined;
            }}
          />
        )}

        <TextInput
          name="resume"
          label="Resume/CV"
          placeholder="Upload URL or Google Drive link"
          required
          helperText="Link to your resume (PDF format preferred)"
          validate={(value) => {
            if (!value) return 'Resume is required';
            return undefined;
          }}
        />
      </Section>

      {/* Additional Information */}
      <Section
        heading="Additional Information"
        description="Help us get to know you better"
        icon={
          <svg className="h-full w-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        }
        iconColor="warning"
        collapsible
      >
        <TextArea
          name="coverLetter"
          label="Cover Letter"
          placeholder="Why are you interested in this position? What makes you a great fit?"
          rows={8}
          helperText="Optional but recommended"
        />

        <TextArea
          name="motivation"
          label="What excites you most about this opportunity?"
          placeholder="Share what attracts you to this role and our company..."
          rows={4}
        />

        <Select
          name="howDidYouHear"
          label="How did you hear about this position?"
          options={[
            { value: '', label: 'Select an option' },
            { value: 'linkedin', label: 'LinkedIn' },
            { value: 'company-website', label: 'Company Website' },
            {
              value: 'job-board',
              label: 'Job Board (Indeed, Glassdoor, etc.)', // cspell:disable-line
            },
            { value: 'referral', label: 'Employee Referral' },
            { value: 'social-media', label: 'Social Media' },
            { value: 'other', label: 'Other' },
          ]}
        />

        <TextInput
          name="referralName"
          label="Referral Name (if applicable)"
          placeholder="Name of employee who referred you"
          helperText="Leave blank if not referred by an employee"
        />
      </Section>

      <Divider />

      {/* Submit Actions */}
      <div className="flex flex-col gap-4 rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="consent"
            className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <label htmlFor="consent" className="text-sm text-gray-700 dark:text-gray-300">
            I consent to the processing of my personal data for recruitment purposes and confirm
            that all information provided is accurate and complete.
          </label>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            Save as Draft
          </button>
          <div className="flex gap-3">
            <button
              type="button"
              className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              Preview
            </button>
            <button
              type="submit"
              className="rounded-lg bg-primary-600 px-8 py-3 text-sm font-semibold text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-600"
            >
              Submit Application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
