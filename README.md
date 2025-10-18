# Mainstack Frontend Engineering Task

A modern financial dashboard built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Dashboard**: Clean, modern UI with mobile-first design
- **Real-time Data**: Fetches user, wallet, and transaction data from API
- **Interactive Charts**: Revenue trends visualization using Recharts
- **Transaction Management**: View, filter, and export transaction data
- **Type Safety**: Full TypeScript implementation
- **Unit Tests**: Comprehensive test coverage for components

## Tech Stack

- **Framework**: Next.js 15.5.6
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Testing**: Jest + React Testing Library
- **HTTP Client**: Axios

## API Endpoints

The application integrates with the following endpoints:
- `GET /user` - Retrieve user data
- `GET /wallet` - Retrieve wallet data  
- `GET /transactions` - Retrieve all transactions

Base URL: `https://fe-task-api.mainstack.io`

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mainstack-fe-task
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run test` - Run unit tests
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── ui/            # Reusable UI components
│   ├── Dashboard.tsx  # Main dashboard component
│   ├── Navigation.tsx # Navigation bar
│   ├── RevenueChart.tsx # Revenue chart component
│   └── Transactions.tsx # Transactions list
├── services/          # API services
│   └── api.ts        # API client
├── types/            # TypeScript type definitions
│   └── index.ts     # API response types
└── __tests__/       # Unit tests
    ├── Button.test.tsx
    └── Navigation.test.tsx
```

## Key Components

### Dashboard
- Displays user welcome message
- Shows available balance with withdraw button
- Financial metrics (ledger balance, total payout, etc.)
- Interactive revenue chart

### Navigation
- Responsive navigation bar
- Active state highlighting
- Mobile-friendly menu
- User profile section

### Transactions
- Transaction list with filtering
- Export functionality (CSV)
- Responsive design
- Error handling

## Testing

The project includes comprehensive unit tests:

```bash
npm test
```

Tests cover:
- Component rendering
- User interactions
- API service functionality
- Responsive behavior

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Manual Deployment

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm run start
```

## Design Implementation

The application faithfully implements the provided Figma design with:
- Pixel-perfect UI components
- Consistent color scheme (black, white, gray, orange accent)
- Responsive breakpoints
- Modern typography
- Smooth animations and transitions

## Performance Optimizations

- Server-side rendering with Next.js
- Optimized bundle size
- Lazy loading for charts
- Efficient API calls with error handling
- Responsive images and icons

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is part of the Mainstack Frontend Engineering Task.