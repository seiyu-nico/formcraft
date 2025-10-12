import type { Meta, StoryObj } from '@storybook/react-vite';
import { SurveyForm } from './SurveyForm';

const meta: Meta<typeof SurveyForm> = {
  title: 'Examples/Survey Form',
  component: SurveyForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
A comprehensive product experience survey demonstrating advanced form patterns and diverse input types:

## Features Demonstrated

### Navigation & Organization
- **Tabbed Interface**: Multi-section survey with tab navigation
- **Progress Indicator**: Visual feedback on completion status
- **Logical Sections**: Organized into Demographics, Usage, Satisfaction, and Feedback
- **Icon System**: Each tab has a descriptive icon for visual clarity

### Diverse Input Types
- **Select Dropdowns**: Age group, role, experience level, company size
- **Radio Buttons**: Frequency of use, primary use case
- **Checkbox Lists**: Multi-select for features and improvement areas
- **Slider Inputs**:
  - Net Promoter Score (1-10 scale)
  - Rating scales for various attributes (1-5 scale)
- **Toggle Switches**: Boolean preferences (recommend, beta tester)
- **Text Areas**: Open-ended feedback questions
- **Text Inputs**: Optional email for follow-up

### UX Best Practices
- **Survey Metadata**: Duration estimate and anonymity badges
- **Interactive Sliders**:
  - Visual scale labels (1-10, 1-5)
  - Real-time value display
  - Descriptive endpoints (e.g., "Difficult" to "Very Easy")
- **Helper Text**: Contextual guidance throughout
- **Optional Fields**: Clearly marked optional inputs
- **Save Progress**: Ability to complete survey later
- **Anonymous Option**: Privacy-conscious default

### Design Elements
- **Centered Header**: Eye-catching survey introduction
- **Progress Bar**: Animated completion indicator
- **Card Components**: Clean section separation
- **Responsive Grid**: Two-column layouts on desktop
- **Color-Coded Icons**: Visual variety in section icons

### Rating Categories
- **Overall Satisfaction**: 1-10 Net Promoter Score
- **Specific Attributes**:
  - Ease of Use
  - Documentation Quality
  - Performance
  - Customization

### Feedback Collection
- **Positive Feedback**: What users like most
- **Improvement Areas**: What needs work
- **Feature Requests**: Future product direction
- **Beta Testing**: Engage power users

This example demonstrates how to create an engaging, comprehensive survey that balances thoroughness with user experience, showcasing the full range of FormCraft components.
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof SurveyForm>;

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
