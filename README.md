# Index Isuzu (Next.js)

Vehicle images expected under `public/images/vehicles/`:
`v-cross.jpg`, `hi-lander.jpg`, `mu-x.jpg`, `d-max.jpg`, `s-cab.jpg`, `s-cab-z.jpg`.

Slideshows are dynamic:
- Hero slideshow reads all images from `public/images/hero/`.
- Family section slideshow reads all images from `public/images/family/`.
Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`.

## Getting Started

### Prerequisites

- Node.js 16.0 or later
- npm or yarn package manager

### Installation

1. Extract the project files
2. Navigate to the project directory:
   ```bash
   cd index-isuzu
   ```

3. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
index-isuzu/
├── src/
│   └── components/               # All React UI components
│       ├── Header.js             # Top navigation
│       ├── ShowroomSlideshow.js  # Hero slideshow (id="home")
│       ├── FloatingActions.js    # Persistent side buttons
│       ├── VehicleTabs.js        # Vehicle tabs
│       ├── FeaturedVehicle.js    # Vehicle showcase (slanted/full-bleed)
│       ├── CompanyInfo.js        # Index Isuzu family section
│       └── AboutSection.js       # About, Sales, Service cards
├── pages/
│   ├── index.js                  # Main page (imports from src/components)
│   └── _app.js                   # Custom App; imports global CSS
├── styles/
│   └── globals.css               # Global styles & shared utilities
├── public/
│   └── images/
│       ├── header.png
│       ├── hero/
│       │   ├── showroom.jpg
│       │   ├── showroom-2.jpg
│       │   └── showroom-3.jpg
│       └── vehicles/
│           ├── v-cross.jpg
│           ├── hi-lander.jpg
│           ├── mu-x.jpg
│           ├── d-max.jpg
│           ├── s-cab.jpg
│           └── s-cab-z.jpg
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
├── package.json
└── .gitignore
```

Notes:
- The app uses the root `pages/` directory for routing.
- All UI components reside in `src/components/`.

## Customization

### Placeholders and where to change things

- Hero slideshow sources: `src/components/ShowroomSlideshow.js`
  - Images auto-detected from `public/images/hero/`.
- Vehicle showcase data: `src/components/FeaturedVehicle.js`
  - Update the `vehicleData` map for titles, copy, and image paths.
- Side buttons (Test Drive / Download): `src/components/FloatingActions.js`
  - Adjust targets or links (e.g., brochure path) here.
- Colors and design tokens: `tailwind.config.js`
  - Primary: `isuzu-red`, hover: `isuzu-red-dark`, etc.
- Shared styles/utilities: `styles/globals.css`
  - Button variants (`.btn-primary`, `.btn-secondary`), slanted clip (`.clip-slant-left`), fade helper (`.fade-layer`).
  
- Family slideshow: `src/components/CompanyInfo.js`
  - Images auto-detected from `public/images/family/`.

### Colors

Key palette in `tailwind.config.js`:
- `isuzu-red` `#D71920`
- `isuzu-red-dark` `#B5151B`
- `isuzu-red-bright` `#F03A3E`
- Light surfaces: `#F5F7FA`, `#E5E7EB`

### Content

Update the content in each component file to match your specific requirements.

## Contact Form → Google Sheets

1) Create a Google Sheets webhook with Google Apps Script

- Create a new Google Apps Script project
- Add a doPost handler that appends JSON fields to a sheet
- Deploy as Web App with access set to Anyone
- Copy the deployment URL

Example Apps Script:

```javascript
function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.openById('YOUR_SHEET_ID');
  const sheet = ss.getSheetByName('Sheet1');
  sheet.appendRow([new Date(), body.name, body.email, body.phone, body.message]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```

2) Configure environment variable

- Create a `.env.local` in project root
- Add `GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/XXXX/exec"`

3) Run locally

`npm run dev`

Spam protections included

- Honeypot field
- Minimum time to submit
- Basic IP rate limiting in API

## Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

1. Push your code to a Git repository
2. Connect your repository to Vercel
3. Deploy with automatic builds

### Deploy to Vercel/Netlify

- Vercel: connect repo; framework auto-detected.
- Netlify (Next): connect repo with Next adapter, or build with `npm run build` and configure functions if needed.

## Technologies Used

- **Next.js 14**: React framework for production
- **React 18**: JavaScript library for building user interfaces
- **Tailwind CSS 3**: Utility-first CSS framework
- **Inter Font**: Modern typography from Google Fonts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is built for educational/demonstration purposes.
