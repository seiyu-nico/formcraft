import type { Meta, StoryObj } from '@storybook/react-vite';
import { CheckoutForm } from './CheckoutForm';

const meta: Meta<typeof CheckoutForm> = {
  title: 'Examples/E-commerce Checkout',
  component: CheckoutForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
A complete e-commerce checkout form showcasing advanced FormCraft features:

## Features Demonstrated

### Layout & Structure
- **Responsive Grid Layout**: 3-column layout on desktop, stacked on mobile
- **Sticky Order Summary**: Fixed sidebar for easy reference while scrolling
- **Collapsible Sections**: Optional sections for a cleaner interface
- **Card Components**: Elevated card for the order summary

### Form Fields & Validation
- **Comprehensive Shipping Form**: Name, email, phone, full address with validation
- **Conditional Billing Address**: Show/hide based on checkbox state
- **Multiple Payment Methods**: Credit card, PayPal, bank transfer with radio selection
- **Credit Card Form**: Dedicated fields for card details with formatting
- **Promo Code Input**: Integrated discount code application

### UX Enhancements
- **Visual Hierarchy**: Clear sections with descriptive icons and colors
- **Helper Text**: Contextual guidance for each field
- **Security Badge**: Trust signals for secure payment
- **Order Summary**: Live preview of items, pricing, and total
- **Smart Defaults**: "Same as shipping" option to reduce data entry

### Design Elements
- **Icon System**: Consistent iconography for sections
- **Color-coded Sections**: Visual distinction between form areas
- **Price Breakdown**: Transparent cost calculation
- **Call-to-Action**: Prominent "Place Order" button

This example demonstrates how to build a professional, conversion-optimized checkout experience using FormCraft components.
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CheckoutForm>;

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
