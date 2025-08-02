# Saint Louis University Student Government Association - Rebrand

## 📚 Academic Project Overview

**Course**: ENGL 4000  
**Institution**: Saint Louis University  
**Organization**: Student Government Association (SGA)

## 🎯 Project Objectives

This project represents a comprehensive digital rebranding initiative for the Saint Louis University Student Government Association website. The rebrand aims to:

- **Modernize Visual Identity**: Create a contemporary, professional web presence that reflects SLU's values
- **Enhance User Experience**: Improve navigation, accessibility, and overall user engagement
- **Strengthen Communication**: Provide clear pathways for student engagement and information access
- **Establish Digital Authority**: Position SGA as an approachable yet authoritative student organization

## 🏗️ Technical Architecture

### Technology Stack
- **Framework**: Next.js 15.4.5 (React 19.1.0)
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives for accessibility
- **Icons**: Lucide React icon library
- **Typography**: Inter font family
- **Theme**: Light/dark mode support with next-themes

### Key Features
- **Responsive Design**: Mobile-first approach ensuring accessibility across all devices
- **Modern Navigation**: Intuitive menu system with dropdown navigation
- **Accessibility**: WCAG compliant components using Radix UI
- **Performance**: Optimized with Next.js App Router and static generation
- **SEO Optimized**: Meta tags and semantic HTML structure

## 📁 Project Structure

```
slu-sga-website/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout with theme provider
│   │   └── globals.css        # Global styles and Tailwind
│   ├── components/            # React components
│   │   ├── site-header.tsx    # Main navigation header
│   │   ├── site-footer.tsx    # Footer with links and info
│   │   ├── theme-provider.tsx # Dark/light theme management
│   │   └── ui/               # Reusable UI components
│   └── lib/                  # Utility functions
├── public/                   # Static assets (images, logos)
└── package.json             # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation & Development

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd slu-sga-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **View the website**
   Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint code quality checks

## 🎨 Design System

### Brand Colors
The website employs SLU's official color palette while introducing modern UI patterns:
- **Primary Blue**: Used for navigation, buttons, and accent elements
- **Neutral Grays**: Background layers and text hierarchy
- **Interactive States**: Hover and focus states for accessibility

### Typography
- **Primary Font**: Inter - chosen for excellent readability and modern appearance
- **Font Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)
- **Responsive Scaling**: Fluid typography that adapts to screen size

### Components
- **Navigation Menu**: Multi-level dropdown system for complex site structure
- **Cards**: Information display with consistent spacing and elevation
- **Buttons**: Multiple variants (primary, secondary, ghost, outline)
- **Forms**: Accessible form controls with proper validation states

## 🎓 Academic Context & Learning Outcomes

### ENGL 4000 Relevance
This project demonstrates practical application of:

1. **Digital Rhetoric**: Strategic use of design elements to persuade and inform
2. **Audience Analysis**: Understanding diverse student body needs and technical literacy
3. **Information Architecture**: Organizing complex institutional information logically
4. **Accessibility**: Ensuring inclusive design for all users
5. **Professional Communication**: Balancing authority with approachability

### Communication Strategies
- **Clear Hierarchy**: Visual and content organization that guides user attention
- **Inclusive Language**: Welcoming, action-oriented copy that encourages participation
- **Progressive Disclosure**: Complex information presented in digestible chunks
- **Call-to-Action Optimization**: Strategic placement of engagement opportunities

## 📊 Key Pages & Content Areas

### Primary Navigation
- **Home**: Landing page with key announcements and quick actions
- **About**: Mission, history, and organizational structure
- **Leadership**: Executive board, senate, and committee information
- **Initiatives**: Current projects and policy work
- **Events**: Upcoming meetings, town halls, and social events
- **Resources**: Student services, documents, and helpful links
- **Contact**: Multiple engagement pathways and office information

### Content Strategy
Each section is designed with specific user journeys in mind:
- **Prospective Members**: Clear pathways to get involved
- **Current Students**: Easy access to resources and representation
- **Faculty/Staff**: Collaborative opportunities and communication channels
- **Campus Organizations**: Partnership and funding information

## 🔧 Technical Improvements Made

### Code Quality
- ✅ **Fixed React Hydration Issues**: Resolved theme-related SSR/client mismatches
- ✅ **Eliminated Nested Anchor Tags**: Proper use of Next.js Link components
- ✅ **Component Architecture**: Clean separation of concerns and reusability
- ✅ **TypeScript Integration**: Type safety throughout the application

### Performance Optimizations
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **CSS Optimization**: Tailwind CSS purging for minimal bundle size
- **Font Loading**: Optimized web font loading strategy

## 🎯 Future Enhancements

### Phase 2 Considerations
- **Content Management**: Integration with a headless CMS for easy updates
- **User Authentication**: Student portal for personalized experiences
- **Interactive Features**: Polling, feedback forms, and real-time updates
- **Analytics Integration**: Data-driven insights for continuous improvement

### Accessibility Roadmap
- **Screen Reader Testing**: Comprehensive testing with assistive technologies
- **Keyboard Navigation**: Enhanced keyboard-only navigation patterns
- **Color Contrast**: Further refinement of color accessibility
- **Content Alternatives**: Alt text, captions, and descriptive content

## 📚 Learning Resources

### Technical Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI Components](https://www.radix-ui.com/primitives)

### Design & UX References
- [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)
- [Material Design Accessibility](https://m3.material.io/foundations/accessibility/overview)
- [Government Digital Service Design System](https://design-system.service.gov.uk/)

## 📝 Project Reflection

This rebranding project demonstrates the intersection of technical skills and communication strategy. By leveraging modern web technologies, the new SLU SGA website creates a more engaging, accessible, and effective platform for student government communication.

The project showcases how thoughtful design decisions, from color psychology to information architecture, can significantly impact user engagement and organizational effectiveness in the digital realm.

---

**Developed for ENGL 4000**  