# Little Lemon Restaurant - Project Research & Implementation Guide

## Project Overview

This is the Meta Front-End Developer Professional Certificate Capstone Project. The project must demonstrate proficiency in React, HTML/CSS, responsive design, accessibility, testing, and code organization.

## Peer Review Rubric Requirements

The project will be evaluated on the following criteria:

1. **UX/UI Design Compliance**: The design and implementation must follow established UX/UI principles with proper visual hierarchy, consistent spacing, and intuitive navigation.

2. **Accessibility Tags**: All interactive elements must include proper ARIA labels, semantic HTML, focus management, and keyboard navigation support.

3. **Unit Tests**: Comprehensive test coverage for components, forms, and utility functions using React Testing Library or Jest.

4. **Booking Form Functionality**: A fully functional reservation form that validates user input, handles edge cases, and provides meaningful error messages.

5. **Semantics & Responsiveness**: Proper HTML semantic structure (header, nav, main, footer, etc.) and responsive design that works across all device sizes.

6. **Git Repository**: Code must be committed to a GitHub repository with clear commit history and proper .gitignore.

7. **Code Structure & Comments**: Well-organized code with appropriate comments, clear naming conventions, and maintainable architecture.

8. **Edge Case Handling**: Proper error handling, validation, and user feedback for all user interactions.

9. **Documentation**: Clear README file with setup instructions, project overview, and usage guidelines.

## Design System

**Design Philosophy**: Mediterranean Warmth & Hospitality

### Color Palette
- **Primary Yellow**: #F4D03F (warmth, sun, hospitality)
- **Deep Olive Green**: #556B2F (earthy, sophisticated)
- **Warm Terracotta**: #D2691E (Mediterranean clay, welcoming)
- **Soft Cream**: #FFF8E7 (warm, inviting background)
- **Deep Charcoal**: #2C3E50 (text, readable)
- **White**: #FFFFFF (clean, contrast)

### Typography
- **Headers**: Georgia or Playfair Display (serif, elegant)
- **Body**: Poppins or Raleway (clean, modern)
- **Hierarchy**: 3.5rem (hero) → 2.5rem (section) → 1.5rem (subsection) → 1rem (body)

### Spacing & Layout
- Asymmetric hero with diagonal dividers
- Generous padding reflecting Mediterranean dining culture
- Staggered card layouts for menu items
- Organic, flowing sections with proper whitespace

## Project Structure

```
client/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components
│   │   ├── Header.tsx
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Menu.tsx
│   │   ├── BookingForm.tsx
│   │   ├── Footer.tsx
│   │   └── ErrorBoundary.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Booking.tsx
│   │   └── NotFound.tsx
│   ├── hooks/
│   │   ├── useBooking.ts
│   │   └── useMobile.tsx
│   ├── lib/
│   │   ├── api.ts                 # Mock API functions
│   │   ├── validation.ts
│   │   └── utils.ts
│   ├── contexts/
│   │   └── ThemeContext.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── __tests__/
│   ├── components/
│   │   ├── BookingForm.test.tsx
│   │   ├── Header.test.tsx
│   │   └── Navigation.test.tsx
│   ├── lib/
│   │   ├── validation.test.ts
│   │   └── api.test.ts
│   └── pages/
│       └── Booking.test.tsx
├── package.json
└── tsconfig.json
```

## Mock API Implementation

The project uses a mock API with the following functions:

### `generateDateOptions(numberOfDays: number): string[]`
Generates an array of available dates in YYYY-MM-DD format, starting from today for the specified number of days.

### `generateTimeOptions(date: string): string[]`
Generates available time slots (HH:00 or HH:30 format) for a given date using seeded randomization to ensure consistency.

### `submitAPI(data: BookingData): boolean`
Submits booking data and returns true on success. Logs the submission data to console.

## Accessibility Requirements

- Semantic HTML structure (header, nav, main, section, footer)
- ARIA labels for all interactive elements
- Proper heading hierarchy (h1, h2, h3)
- Form labels associated with inputs
- Focus management and keyboard navigation
- Color contrast ratios meeting WCAG AA standards
- Alt text for all images
- Skip navigation link

## Testing Strategy

- Unit tests for form validation logic
- Component tests for BookingForm, Header, Navigation
- Integration tests for booking flow
- Accessibility tests using jest-axe
- Minimum 70% code coverage

## Key Features to Implement

1. **Homepage**: Hero section, about section, featured menu items, testimonials
2. **Booking Page**: Full-featured reservation form with date/time selection, party size, guest info
3. **Navigation**: Responsive header with mobile menu
4. **Footer**: Contact info, social links, opening hours
5. **Responsive Design**: Mobile-first approach, works on all screen sizes
6. **Form Validation**: Client-side validation with meaningful error messages
7. **Accessibility**: Full keyboard navigation, screen reader support

## Development Workflow

1. Create design system and global styles
2. Build core layout components (Header, Footer, Navigation)
3. Implement homepage sections
4. Build booking form with validation
5. Add unit tests
6. Optimize for accessibility
7. Test responsive design
8. Create comprehensive README
9. Final polish and bug fixes
10. Commit to GitHub

## Technologies

- React 19 with TypeScript
- Tailwind CSS 4 for styling
- shadcn/ui for component library
- React Hook Form for form management
- Zod for validation
- Vitest for testing
- React Testing Library for component tests
- Wouter for routing

## Notes

- All images should be uploaded using manus-upload-file and referenced via returned URLs
- No hardcoded image paths in the code
- Focus on clean, maintainable code with proper comments
- Ensure all forms have proper error handling and user feedback
- Test on multiple devices and browsers
