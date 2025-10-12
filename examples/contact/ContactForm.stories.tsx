import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContactForm } from './ContactForm';

const meta: Meta<typeof ContactForm> = {
  title: 'Examples/Contact Form',
  component: ContactForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
A modern, user-friendly contact form showcasing clean design and effective information architecture:

## Features Demonstrated

### Layout & Visual Design
- **Two-Column Layout**: Contact information cards on the left, form on the right
- **Information Cards**: Quick access to contact methods with icons
- **Elevated Card**: Form contained in a visually distinct card component
- **Responsive Grid**: Stacks vertically on mobile devices
- **Color-Coded Icons**: Different colors for each contact method for visual variety

### Form Elements
- **Personal Information**: Name, email, phone fields with validation
- **Subject Selection**: Categorized dropdown for routing inquiries
- **Message Area**: Large text area for detailed messages with character limit
- **Priority Selection**: Helps team prioritize responses
- **Opt-in Checkboxes**: Newsletter subscription and terms agreement

### UX Best Practices
- **Clear Hierarchy**: Header with title and description
- **Contact Options**: Multiple ways to reach out (email, phone, office)
- **Response Time**: Sets expectations with estimated response time
- **Validation Messages**: Helpful error messages for required fields
- **Privacy Assurance**: Clear statement about data privacy
- **Action Buttons**: Primary and secondary actions with proper hierarchy

### Accessibility Features
- **Required Field Indicators**: Clear marking of mandatory fields
- **Helper Text**: Contextual guidance for each input
- **Validation Feedback**: Immediate feedback on form errors
- **Semantic HTML**: Proper form structure and labels

This example demonstrates how to create a professional, conversion-focused contact form that balances aesthetics with functionality.
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ContactForm>;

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
