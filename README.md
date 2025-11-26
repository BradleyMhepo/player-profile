# Rugby Player Profile

A modern, responsive web application showcasing a rugby player's profile, statistics, highlights, and career information.

## Features

✨ **Clean, Minimal Design**
- Ultra-clean layout with maximum white space
- Light typography with elegant spacing
- Fully responsive design (mobile, tablet, desktop)
- Minimal color palette (black, white, gray)

🏉 **Comprehensive Profile Sections**
- Banner with team branding
- Player profile header with photo and badges
- Quick snapshot card with key stats
- Bio and personal story
- Detailed rugby information and playing history
- Highlights and media gallery (videos & photos)
- Performance stats and season summaries
- Season timeline with achievements

📊 **Player Information**
- Physical stats (height, weight, foot preference)
- Position details (primary, secondary, preferred)
- Playing style and attributes
- Career history and achievements
- Season-by-season statistics

## Tech Stack

- **Framework:** Next.js 15
- **UI Library:** React 18
- **Styling:** Tailwind CSS 3
- **Icons:** Lucide React
- **Language:** TypeScript 5

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (package manager)

### Installation

1. Navigate to the project directory:
\`\`\`bash
cd "player profile"
\`\`\`

2. Install dependencies:
\`\`\`bash
pnpm install
\`\`\`

3. Run the development server:
\`\`\`bash
pnpm dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Customization

### Update Player Information

Edit the data in `app/page.tsx` to customize:
- Player name, school, and age group
- Physical stats and playing style
- Biography and interests
- Position details and playing history
- Season statistics and achievements
- Timeline events

### Add Real Media

Replace placeholder elements with:
- Actual player photos (profile and banner images)
- Video embeds (YouTube, Vimeo, etc.)
- Action photos from matches
- Team photos and achievements

### Color Scheme

The design uses a minimal black and white palette for maximum clarity. To customize:
- `app/page.tsx` - Component-level Tailwind classes
- `app/globals.css` - Global CSS variables
- Replace `bg-black` with your school/team color (e.g., `bg-blue-600`, `bg-green-700`)

## Project Structure

\`\`\`
player profile/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main player profile component
│   └── globals.css     # Global styles
├── public/             # Static assets (images, videos)
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── tailwind.config.ts  # Tailwind CSS configuration
└── README.md          # This file
\`\`\`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Google Cloud Platform

Build command: `pnpm build`
Output directory: `.next`

## Future Enhancements

- [ ] Add video player integration
- [ ] Implement photo lightbox/gallery
- [ ] Add print-friendly stylesheet
- [ ] Create shareable profile links
- [ ] Add downloadable PDF resume
- [ ] Integrate with rugby stats APIs
- [ ] Add player comparison features
- [ ] Social media sharing buttons

## License

This project is open source and available for personal and commercial use.

---

Built with ❤️ for rugby players and their supporters

