# Student Dashboard Frontend

This is the frontend part of my student dashboard project. It's a React application that students actually enjoy using - clean, modern, and works great on any device.

## What This Is

This is the user interface that students interact with. It's built with React and TypeScript, and it provides a smooth, responsive experience whether you're on your phone, tablet, or laptop.

## Features

### 🎨 **Clean Design**
- Modern, uncluttered interface
- Beautiful gradients and smooth animations
- No confusing menus or overwhelming layouts

### 📱 **Responsive**
- Works perfectly on phones, tablets, and desktops
- Touch-friendly buttons and interactions
- Mobile-first design approach

### 🌍 **Bilingual Support**
- English and Arabic languages
- Right-to-left (RTL) support for Arabic
- Language preference saved in browser

### 🔐 **Authentication**
- Simple login/signup system
- Protected routes
- User state management with Redux

### 📊 **Dashboard**
- Clean overview of announcements and quizzes
- Easy navigation between sections
- Intuitive user interface

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety and better development experience
- **Redux Toolkit** - State management
- **Custom CSS** - No external CSS frameworks, just clean code
- **Responsive Design** - Mobile-first approach

## Getting Started

### Prerequisites
- Node.js 16+ installed
- Basic knowledge of terminal commands

### Installation

1. **Navigate to the frontend folder**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Go to `http://localhost:3000`

## Project Structure

```
frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── Button.tsx         # Button component
│   │   ├── Card.tsx           # Card component
│   │   ├── Header.tsx         # Header component
│   │   ├── Sidebar.tsx        # Navigation sidebar
│   │   ├── Home.tsx           # Welcome page
│   │   ├── Dashboard.tsx      # Main dashboard
│   │   ├── AuthForm.tsx       # Login/signup form
│   │   ├── AnnouncementList.tsx # Announcements page
│   │   ├── QuizList.tsx       # Quizzes page
│   │   └── ...                # Other components
│   ├── store/                 # Redux store
│   │   ├── index.ts           # Store configuration
│   │   └── authSlice.ts       # Authentication state
│   ├── contexts/              # React contexts
│   │   └── LanguageContext.tsx # Language management
│   ├── i18n/                  # Translation system
│   │   └── index.ts           # Translation data
│   ├── styles/                # Global styles
│   │   └── rtl.css            # RTL support
│   ├── App.tsx                # Main app component
│   └── index.tsx              # App entry point
├── package.json               # Dependencies and scripts
└── tsconfig.json             # TypeScript configuration
```

## Components

### Core Components

**Button** - Multiple variants and sizes
```tsx
<Button variant="primary" size="large">
  Click me
</Button>
```

**Card** - Flexible container with padding and shadows
```tsx
<Card padding="medium" shadow="large">
  Card content
</Card>
```

**Container** - Layout wrapper with max-width constraints
```tsx
<Container maxWidth="lg" center>
  Content here
</Container>
```

### Page Components

**Home** - Welcome page with feature overview
**Dashboard** - Main dashboard with announcements and quizzes
**AuthForm** - Login and signup forms
**AnnouncementList** - Display and manage announcements
**QuizList** - Display and manage quizzes

## State Management

The app uses Redux Toolkit for state management:

```typescript
// Authentication state
interface AuthState {
  isAuthenticated: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  } | null;
}
```

## Internationalization

The app supports English and Arabic with a custom i18n implementation:

```typescript
// Usage in components
const { t } = useLanguage();
return <h1>{t('home.title')}</h1>;
```

### Adding New Translations

1. Add translations to `src/i18n/index.ts`
2. Update the language switcher if needed
3. Test both languages work correctly

## Styling

The app uses custom CSS with CSS variables for theming:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #10b981;
  --text-color: #1f2937;
  --background-color: #ffffff;
}
```

### Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## Available Scripts

```bash
npm start              # Start development server
npm run build          # Build for production
npm test              # Run tests
npm run test:coverage  # Run tests with coverage
```

## Testing

The app includes comprehensive tests:

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage
```

Tests cover:
- Component rendering
- User interactions
- Redux state management
- Internationalization
- Responsive behavior

## Customization

### Theme Customization
Modify CSS variables in `src/theme/index.css` to change colors, fonts, and spacing.

### Component Customization
All components accept props for customization:
- Variants (primary, secondary, danger)
- Sizes (small, medium, large)
- Custom CSS classes

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

The app is optimized for performance:
- Code splitting with React.lazy
- Optimized bundle size
- Efficient re-renders
- Fast loading times

## Common Issues

**Port already in use:**
- The app will ask if you want to run on another port
- Or kill the process using port 3000

**TypeScript errors:**
- Make sure all imports are correct
- Check that types are properly defined

**Styling issues:**
- Clear browser cache
- Check CSS variables are defined
- Verify responsive breakpoints

## Contributing

Want to contribute? Here's how:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test everything works
5. Submit a pull request

## License

This project is open source under the MIT License.

---

**Built with ❤️ by Yahia**

*Questions? Suggestions? Feel free to reach out!*