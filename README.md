## Project Structure

property-portal/
├── src/
│   ├── components/
│   │   ├── SummaryCards.tsx
│   │   ├── DuesTable.tsx
│   │   ├── PaymentsTable.tsx
│   │   └── InclusionsExclusionsPanel.tsx
│   ├── hooks/
│   │   └── usePropertyData.ts
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── property.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
└── postcss.config.js

## Usage

### Install dependencies
`npm install`

### Create environment file
`cp .env.example .env`

### Start development server
`npm run dev`

### Start mocked development server
`npm run dev:test`

### Production build
`npm run build`

### Preview production build
`npm run preview`
