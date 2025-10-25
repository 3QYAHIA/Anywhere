# Student Dashboard

Hey there! 👋 This is my student dashboard project - a full-stack web application I built to help students manage their academic life. Think of it as a digital hub where students can stay on top of announcements, take quizzes, and keep track of everything academic.

## What's This About?

I started this project because I wanted to create something that actually helps students in their daily academic journey. You know how it is - between classes, assignments, and campus announcements, it's easy to miss important stuff. So I built this dashboard to bring everything together in one place.

## What You'll Find Here

### 🎯 **The Frontend** (`/frontend`)
A React app that students actually enjoy using:
- **Clean, modern design** - No cluttered interfaces here
- **Works on any device** - Phone, tablet, laptop, you name it
- **Two languages** - English and Arabic (because accessibility matters)
- **Login system** - Simple and secure
- **Dashboard** - Where all the magic happens

### 🔧 **The Backend** (`/backend`) 
A Node.js API that handles all the heavy lifting:
- **Announcements** - Create, read, update, delete (the full CRUD experience)
- **Quizzes** - Same CRUD operations for quizzes
- **MongoDB** - Stores everything reliably
- **REST API** - Clean endpoints that make sense

## Tech Stack (The Tools I Used)

**Frontend:**
- React with TypeScript (because type safety is awesome)
- Redux for state management
- Custom CSS (no frameworks, just clean code)
- Responsive design that actually works

**Backend:**
- Node.js with Express
- MongoDB with Mongoose
- Input validation and error handling
- CORS and security headers

## Getting Started (The Fun Part)

### Prerequisites
Make sure you have:
- Node.js (version 16 or higher)
- MongoDB running on your machine
- A terminal/command prompt

### Installation

1. **Clone this repo**
   ```bash
   git clone <your-repo-url>
   cd student-dashboard
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   cp env.example .env
   # Edit .env with your MongoDB connection string
   npm run dev
   ```

3. **Set up the frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Open your browser**
   Go to `http://localhost:3000` and you're good to go!

## Features That Actually Matter

### For Students:
- **Announcements** - See what's happening on campus
- **Quizzes** - Take tests and see results
- **Responsive Design** - Works perfectly on your phone
- **Bilingual Support** - English and Arabic
- **Clean Interface** - No confusing menus or buttons

### For Developers:
- **Full CRUD Operations** - Create, read, update, delete everything
- **TypeScript** - Catch errors before they happen
- **Modular Components** - Easy to maintain and extend
- **Comprehensive Testing** - Because bugs are annoying
- **Clean Code** - Comments where they matter, not everywhere

## Project Structure

```
student-dashboard/
├── frontend/          # React app
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── store/         # Redux state management
│   │   ├── contexts/      # React contexts
│   │   └── i18n/          # Translation system
│   └── package.json
├── backend/           # Node.js API
│   ├── src/
│   │   ├── models/        # Database models
│   │   ├── routes/         # API endpoints
│   │   └── seeders/       # Sample data
│   └── package.json
└── README.md          # This file
```

## API Endpoints

The backend provides these endpoints:

**Announcements:**
- `GET /api/announcements` - Get all announcements
- `POST /api/announcements` - Create new announcement
- `PUT /api/announcements/:id` - Update announcement
- `DELETE /api/announcements/:id` - Delete announcement

**Quizzes:**
- `GET /api/quizzes` - Get all quizzes
- `POST /api/quizzes` - Create new quiz
- `PUT /api/quizzes/:id` - Update quiz
- `DELETE /api/quizzes/:id` - Delete quiz

## Testing

I included tests because I believe in code that works:

```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
npm test
```

## Why I Built This

Honestly? I was tired of seeing student portals that looked like they were built in 2005. Students deserve better tools, and I wanted to create something that's both functional and actually pleasant to use.

The bilingual support came from recognizing that not everyone speaks English as their first language, and the responsive design ensures that students can access their dashboard whether they're on their laptop in the library or checking announcements on their phone between classes.

## What's Next?

I'm always thinking about improvements:
- Real-time notifications
- File uploads for assignments
- Grade tracking
- Calendar integration
- Mobile app (maybe?)

## Contributing

Found a bug? Have an idea? Want to add a feature? I'd love to hear from you!

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Test everything works
5. Submit a pull request

## License

This project is open source under the MIT License. Feel free to use it, modify it, or learn from it.

## Contact

Questions? Suggestions? Just want to chat about the project? Feel free to reach out!

---

**Built with ❤️ by Yahia**

*P.S. - If you find this useful, consider giving it a star. It makes my day! ⭐*
