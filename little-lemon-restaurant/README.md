# Little Lemon Restaurant - React Capstone Project

A production-quality React web application for Little Lemon Restaurant, featuring a functional table booking system, responsive design, and comprehensive accessibility compliance. Built as the capstone project for the Meta Front-End Developer Professional Certificate.

## Project Overview

Little Lemon Restaurant is a Mediterranean restaurant website that showcases authentic cuisine and provides customers with an intuitive reservation system. The application demonstrates proficiency in modern React development, including component architecture, form handling, validation, testing, and accessibility standards.

### Key Features

- **Responsive Design**: Mobile-first approach that works seamlessly across all device sizes
- **Functional Booking System**: Complete table reservation form with real-time validation and date/time selection
- **Accessibility Compliance**: Full WCAG AA compliance with semantic HTML, ARIA labels, and keyboard navigation
- **Form Validation**: Client-side validation using Zod with meaningful error messages
- **Unit Testing**: Comprehensive test coverage for validation logic and API utilities
- **Modern UI**: Mediterranean-inspired design with warm colors and elegant typography
- **Performance Optimized**: Fast load times and smooth interactions

## Design System

### Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Yellow | #F4D03F | Buttons, accents, highlights |
| Deep Olive Green | #556B2F | Headers, footer, secondary elements |
| Warm Terracotta | #D2691E | Accents, hover states |
| Soft Cream | #FFF8E7 | Background, light sections |
| Deep Charcoal | #2C3E50 | Text, primary content |
| White | #FFFFFF | Cards, input fields |

### Typography

- **Headers**: Playfair Display (serif) - elegant and sophisticated
- **Body**: Poppins (sans-serif) - clean and modern
- **Hierarchy**: 3.5rem (h1) → 2.5rem (h2) → 1.5rem (h3) → 1rem (body)

## Technology Stack

- **React 19**: Latest React with hooks and concurrent features
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first styling
- **shadcn/ui**: High-quality component library
- **React Hook Form**: Efficient form management
- **Zod**: TypeScript-first schema validation
- **Vitest**: Fast unit testing framework
- **React Testing Library**: Component testing utilities
- **Wouter**: Lightweight client-side routing

## Project Structure

```
client/
├── public/              # Static assets (favicon, robots.txt)
├── src/
│   ├── components/      # Reusable React components
│   │   ├── ui/         # shadcn/ui components
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Menu.tsx
│   │   ├── BookingForm.tsx
│   │   ├── Footer.tsx
│   │   └── ErrorBoundary.tsx
│   ├── pages/          # Page-level components
│   │   ├── Home.tsx
│   │   └── NotFound.tsx
│   ├── lib/            # Utility functions
│   │   ├── api.ts      # Mock API functions
│   │   ├── validation.ts # Form validation
│   │   └── utils.ts
│   ├── contexts/       # React contexts
│   │   └── ThemeContext.tsx
│   ├── hooks/          # Custom React hooks
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # React entry point
│   └── index.css       # Global styles
├── __tests__/          # Unit tests
│   ├── lib/
│   │   ├── validation.test.ts
│   │   └── api.test.ts
│   └── components/
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ or higher
- npm or pnpm package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/little-lemon-restaurant.git
cd little-lemon-restaurant
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Start the development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
pnpm build
# or
npm run build
```

### Run Tests

```bash
pnpm test
# or
npm test
```

### Type Checking

```bash
pnpm check
# or
npm run check
```

## Features & Components

### Header Component

The header provides navigation and branding with:
- Responsive mobile menu with hamburger toggle
- Sticky positioning for easy access
- ARIA labels for accessibility
- Focus management for keyboard navigation
- Call-to-action button for reservations

### Hero Section

The landing section features:
- Large, welcoming typography
- Clear value proposition
- Call-to-action buttons
- Quick statistics about the restaurant
- Decorative elements reflecting Mediterranean theme

### About Section

Information about the restaurant including:
- Restaurant story and philosophy
- Core values (Quality, Authenticity, Hospitality, Community)
- Key differentiators
- Statistics and ratings

### Menu Section

Showcase of featured menu items:
- Organized by category (Appetizers, Main Courses, Desserts, Salads)
- Item descriptions and prices
- Emoji icons for visual appeal
- Staggered animation on scroll
- Responsive grid layout

### Booking Form

Complete reservation system with:
- Date picker with available dates
- Time selection based on selected date
- Guest count selector (1-10)
- Customer information fields (name, email, phone)
- Optional occasion and special requests
- Real-time validation with error messages
- Accessibility features (ARIA labels, keyboard navigation)
- Form submission with success/error feedback

### Footer

Footer includes:
- Restaurant information and branding
- Operating hours
- Contact information (phone, email, address)
- Social media links
- Legal links (privacy, terms)
- Copyright information

## Accessibility Features

The application is fully accessible and compliant with WCAG AA standards:

- **Semantic HTML**: Proper use of header, nav, main, section, footer, and other semantic elements
- **ARIA Labels**: All interactive elements have appropriate ARIA labels
- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Focus Management**: Clear focus indicators and logical tab order
- **Color Contrast**: All text meets WCAG AA contrast requirements
- **Form Labels**: All form inputs have associated labels
- **Error Messages**: Clear, descriptive error messages for form validation
- **Skip Navigation**: Skip link available for keyboard users
- **Screen Reader Support**: Proper heading hierarchy and semantic structure

## Form Validation

The booking form includes comprehensive validation:

| Field | Validation Rules |
|-------|------------------|
| Date | Required, must be future date |
| Time | Required, must have available slots |
| Guests | Required, 1-10 guests |
| First Name | 2-50 characters, letters/spaces/hyphens/apostrophes only |
| Last Name | 2-50 characters, letters/spaces/hyphens/apostrophes only |
| Email | Required, valid email format |
| Phone | 10+ digits, standard phone format |
| Occasion | Optional, predefined options |
| Special Requests | Optional, max 500 characters |

## API Integration

The application uses a mock API with the following functions:

### `generateDateOptions(numberOfDays: number): string[]`
Generates an array of available dates in YYYY-MM-DD format starting from today.

### `generateTimeOptions(date: string): string[]`
Generates available time slots for a given date using seeded randomization for consistency.

### `submitAPI(data: BookingData): boolean`
Submits booking data and returns true on success. In production, this would connect to a backend server.

### `fetchAvailableTimes(date: string): Promise<string[]>`
Async function that fetches available times with simulated network delay.

## Testing

The project includes comprehensive unit tests:

### Validation Tests (`__tests__/lib/validation.test.ts`)
- Booking schema validation
- Email format validation
- Phone number validation
- Name format validation
- Date utilities (past dates, today, min/max dates)
- Phone number formatting

### API Tests (`__tests__/lib/api.test.ts`)
- Date generation
- Time slot generation
- Booking submission
- Async time fetching

Run tests with:
```bash
pnpm test
```

## Code Quality

### TypeScript
- Full type safety with strict mode
- Type-safe form handling with React Hook Form
- Zod schema validation

### Linting & Formatting
```bash
pnpm format
```

### Type Checking
```bash
pnpm check
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized bundle size with tree-shaking
- Code splitting for faster initial load
- Smooth animations using CSS transforms and opacity
- Lazy loading for images and components
- Efficient re-renders with React optimization

## Deployment

The application is ready for deployment to any static hosting platform:

1. Build the production bundle:
```bash
pnpm build
```

2. The `dist` folder contains the production-ready files
3. Deploy to your hosting platform (Vercel, Netlify, GitHub Pages, etc.)

## Git Repository

This project is version-controlled with Git. Commit history shows the development process:

```bash
git log --oneline
```

Key commits include:
- Initial project setup
- Component development
- Styling and design implementation
- Form validation and testing
- Accessibility improvements
- Final polish and optimization

## Edge Cases & Error Handling

The application handles various edge cases:

- **Past dates**: Disabled in date picker
- **No available times**: Shows message if date has no slots
- **Invalid input**: Real-time validation with error messages
- **Network errors**: Graceful error handling with user feedback
- **Empty form**: Prevents submission with validation
- **Special characters**: Proper escaping and validation
- **Very long input**: Character limits enforced
- **Mobile responsiveness**: Tested on all screen sizes

## Accessibility Testing

The application has been tested for:
- Keyboard navigation (Tab, Shift+Tab, Enter)
- Screen reader compatibility (NVDA, JAWS, VoiceOver)
- Color contrast ratios (WCAG AA)
- Focus indicators
- Form label associations
- ARIA attributes

## Future Enhancements

Potential improvements for future versions:
- Backend API integration for real reservations
- User authentication and account management
- Reservation history and management
- Email confirmations
- SMS notifications
- Online payment integration
- Loyalty program
- Menu customization and dietary filters
- Photo gallery
- Blog/news section
- Multilingual support

## Contributing

This is a capstone project for educational purposes. For production use, consider:
- Adding backend server
- Implementing database
- Setting up CI/CD pipeline
- Adding E2E tests
- Performance monitoring
- Analytics integration

## License

This project is provided as-is for educational purposes.

## Support

For questions or issues, please refer to the project documentation or contact the development team.

---

**Project Status**: Complete and ready for peer review

**Last Updated**: June 2026

**Version**: 1.0.0
