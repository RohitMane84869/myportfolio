# Professional Portfolio Website

A modern, responsive portfolio website built with Next.js 16, React 19, and Tailwind CSS. Features smooth animations, dark mode support, and optimized performance.

## Features

- **Responsive Design**: Mobile-first approach with perfect responsiveness across all devices
- **Dark Mode**: Automatic detection of system preference with manual toggle and persistence
- **Smooth Animations**: Scroll-triggered reveal animations and floating background effects
- **Modern Stack**: Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4
- **Performance Optimized**: Lazy loading, image optimization, and smooth interactions
- **SEO Friendly**: Comprehensive metadata and semantic HTML structure
- **Accessibility**: ARIA labels, semantic elements, and keyboard navigation support

## Sections

1. **Hero Section** - Eye-catching introduction with CTAs and stats
2. **About Me** - Personal background and career goals
3. **Education** - Educational timeline and achievements
4. **Skills** - Technical and soft skills with progress indicators
5. **Projects** - Featured projects with ratings and technologies
6. **Client Reviews** - Testimonials from clients and collaborators
7. **Contact** - Contact form with alternative contact methods
8. **Footer** - Social links and quick navigation

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

\`\`\`bash
# Clone the repository
git clone <repository-url>
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Personal Information
Update the following files with your information:

- `components/hero-section.tsx` - Update name and introduction
- `components/about-section.tsx` - Update about me content
- `components/education-section.tsx` - Update education details
- `components/skills-section.tsx` - Update skills and expertise
- `components/projects-section.tsx` - Add your projects
- `components/reviews-section.tsx` - Update client reviews
- `components/contact-section.tsx` - Update contact information
- `components/footer.tsx` - Update social links and footer content

### Styling

The portfolio uses a custom color system defined in `app/globals.css`:

- **Primary Color**: Deep teal/blue (#4a5dc5)
- **Accent Color**: Bright teal accent (#9dd0d8)
- **Dark Mode**: Automatically switches to dark theme

Modify the CSS variables in `:root` and `.dark` sections to change colors.

## Dark Mode

Dark mode is automatically detected from system preferences and can be toggled manually. The preference is saved to localStorage.

## Animations

The portfolio features smooth scroll-triggered animations using the `ScrollReveal` component. Animations are defined in `app/globals.css` and can be customized.

## Performance

- Optimized images with Next.js Image component
- Smooth CSS animations with GPU acceleration
- Lazy loading for non-critical components
- Efficient rendering with React.memo where needed

## Deployment

### Deploy to Vercel

\`\`\`bash
npm run build
npm run start
\`\`\`

Or connect your GitHub repository to Vercel for automatic deployments.

### Environment Variables

No environment variables required for the base portfolio. Optional:

\`\`\`
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: Latest versions

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please open an issue on GitHub or contact through the portfolio contact form.
