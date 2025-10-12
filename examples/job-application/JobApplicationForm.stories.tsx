import type { Meta, StoryObj } from '@storybook/react-vite';
import { JobApplicationForm } from './JobApplicationForm';

const meta: Meta<typeof JobApplicationForm> = {
  title: 'Examples/Job Application',
  component: JobApplicationForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
A comprehensive job application form demonstrating advanced FormCraft features and professional design:

## Features Demonstrated

### Visual Design
- **Gradient Header**: Eye-catching header with job details and badges
- **Badge System**: Visual indicators for job type, location, and salary
- **Color-Coded Sections**: Different icon colors for visual hierarchy
- **Professional Layout**: Clean, organized sections with clear information architecture

### Form Components Showcase
- **Personal Information**: Standard text inputs with validation
- **Radio Buttons**: Work type selection with descriptions
- **Select Dropdowns**: Experience level, availability, work location
- **Slider Input**: Interactive salary range selector
- **Toggle Switch**: Boolean preferences (e.g., willing to relocate)
- **Checkbox List**: Multi-select for technical skills
- **Text Areas**: Long-form responses for experience and cover letter

### Advanced Features
- **Conditional Rendering**: Show/hide fields based on other selections
- **Input Validation**: Comprehensive validation for required fields
- **Helper Text**: Contextual guidance throughout the form
- **Character Limits**: For text areas to ensure concise responses
- **Collapsible Sections**: Optional information sections
- **Multiple Actions**: Save draft, preview, and submit options

### UX Enhancements
- **Progress Indication**: Clear section organization
- **Smart Defaults**: Pre-selected common options
- **Inline Help**: Helper text for complex fields
- **Consent Checkbox**: GDPR-compliant data processing consent
- **Action Hierarchy**: Primary and secondary button styling

### Professional Elements
- **Job Information**: Clear display of position details
- **Portfolio Links**: Fields for LinkedIn, GitHub, portfolio
- **Resume Upload**: Link input for resume/CV
- **Cover Letter**: Optional but recommended section
- **Referral Tracking**: Capture how applicants found the position

This example demonstrates how to create a comprehensive, professional job application form that balances thoroughness with user experience.
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof JobApplicationForm>;

export const Default: Story = {};

export const DarkMode: Story = {
  parameters: {
    backgrounds: {
      default: 'dark',
    },
  },
  decorators: [
    (Story) => (
      <div className="dark">
        <Story />
      </div>
    ),
  ],
};
