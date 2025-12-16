# AqroSnG Landing Page

A high-converting, bilingual (Azerbaijani/English) landing page for AqroSnG (AqroSeq + AqroGPT).

## Tech Stack
- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Locally**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

3. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

## Customization

- **Content**: Edit `copy_deck.md` or directly in `components/sections/*.tsx`.
- **Images**: Place images in `public/` folder.
  - `Hero Image`: `public/hero.png`
- **Colors**: Modified in `app/globals.css` (HSL variables).
- **Contact Form**: Currently mocks a submission. Update `components/forms/LeadForm.tsx` to connect to a real API endpoint.

## Features
- **Bilingual**: Toggle between AZ and EN.
- **Responsive**: Mobile-first design.
- **Performance**: Optimized images and code splitting.
- **Accessible**: Semantic HTML and ARIA labels.
