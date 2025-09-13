# Satvik Garg - Netflix-Style Portfolio

A modern, Netflix-inspired personal portfolio built with Next.js, React, and Tailwind CSS. This portfolio showcases Satvik Garg's projects, experience, education, and skills in an engaging, interactive format.

## Features

- **Netflix-style UI**: Dark theme with horizontal carousels and hover previews
- **Profile Selection**: Multiple user profiles with customizable avatars
- **Interactive Tiles**: Hover effects with video previews and smooth animations
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Accessibility**: Full keyboard navigation and screen reader support
- **Performance Optimized**: Lazy loading, video preloading, and efficient rendering

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Deployment**: Vercel

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd satvik-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── globals.css     # Global styles and Tailwind config
│   └── page.tsx        # Main page component
├── components/         # React components
│   ├── ProfilePicker.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Carousel.tsx
│   ├── Tile.tsx
│   ├── DetailModal.tsx
│   ├── SkillsCarousel.tsx
│   └── Footer.tsx
├── data/              # Data and content
│   └── cv-data.ts     # CV content in JSON format
├── hooks/             # Custom React hooks
│   └── useVideoPreload.ts
└── types/             # TypeScript type definitions
    └── cv.ts
```

## Content Management

The portfolio content is managed through the `src/data/cv-data.ts` file. This includes:

- Personal information and contact details
- Projects with descriptions, tech stacks, and links
- Work experience and internships
- Education and academic achievements
- Leadership roles and extracurricular activities
- Technical skills organized by category

## Customization

### Adding New Content

1. **Projects**: Add new project objects to the `projects` array in `cv-data.ts`
2. **Experience**: Add new experience entries to the `experience` array
3. **Education**: Add new education entries to the `education` array
4. **Skills**: Update the `skills` object with new technologies

### Styling

The portfolio uses Tailwind CSS for styling. Key customizations can be made in:

- `src/app/globals.css` - Global styles and custom CSS
- Component files - Individual component styling
- Tailwind config (if needed) - Custom theme configuration

### Assets

Place your media assets in the `public/assets/` directory:

```
public/assets/
├── projects/
│   ├── aether/
│   │   ├── poster.jpg
│   │   └── preview.mp4
│   └── ...
├── experience/
├── education/
├── roles/
└── avatars/
```

## Performance Features

- **Lazy Loading**: Images and videos load only when needed
- **Video Preloading**: Smart video loading with hover delays
- **Optimized Images**: Next.js Image component with automatic optimization
- **Efficient Rendering**: React hooks and memoization for smooth performance

## Accessibility Features

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Focus Management**: Clear focus indicators and logical tab order
- **Reduced Motion**: Respects user's motion preferences

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

The portfolio is optimized for deployment on Vercel:

1. **Connect to Vercel**
   - Import your GitHub repository
   - Configure build settings (auto-detected)

2. **Environment Variables** (if needed)
   - Add any required environment variables in Vercel dashboard

3. **Deploy**
   - Automatic deployments on every push to main branch

## License

This project is for personal portfolio use. Please respect copyright when using media assets.

## Contact

- **Email**: gargsatvik31@outlook.com
- **LinkedIn**: [linkedin.com/in/satvikgarg](https://linkedin.com/in/satvikgarg)
- **GitHub**: [github.com/gargsatvik](https://github.com/gargsatvik)
- **Portfolio**: [gargsatvikportfolio.com](https://gargsatvikportfolio.com)

---

Built with ❤️ by Satvik Garg