# Student Dashboard Backend

This is the backend API for my student dashboard project. It's built with Node.js and Express, and it handles all the data operations for announcements and quizzes.

## What This Does

Think of this as the brain of the student dashboard. When students interact with the frontend, this API is what actually stores and retrieves their data. It's responsible for:

- Managing announcements (create, read, update, delete)
- Handling quizzes and questions
- Validating input data
- Keeping everything secure and fast

## Tech Stack

- **Node.js** - The runtime environment
- **Express.js** - Web framework (keeps things simple)
- **MongoDB** - Database (stores everything reliably)
- **Mongoose** - Makes working with MongoDB easier
- **express-validator** - Validates input (prevents bad data)
- **helmet** - Security headers (keeps things safe)
- **cors** - Handles cross-origin requests

## Getting Started

### Prerequisites
- Node.js 16+ installed
- MongoDB running locally
- Basic knowledge of terminal commands

### Installation

1. **Navigate to the backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Then edit the `.env` file with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/student-dashboard
   PORT=5001
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```

The API will be running on `http://localhost:5001`

## API Endpoints

### Announcements

**Get all announcements:**
```http
GET /api/announcements
```

**Create new announcement:**
```http
POST /api/announcements
Content-Type: application/json

{
  "title": "Important Update",
  "content": "This is the announcement content",
  "author": "Admin",
  "priority": "high",
  "category": "academic"
}
```

**Update announcement:**
```http
PUT /api/announcements/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content"
}
```

**Delete announcement:**
```http
DELETE /api/announcements/:id
```

### Quizzes

**Get all quizzes:**
```http
GET /api/quizzes
```

**Create new quiz:**
```http
POST /api/quizzes
Content-Type: application/json

{
  "title": "Math Quiz",
  "description": "Basic math questions",
  "courseCode": "MATH101",
  "questions": [
    {
      "questionText": "What is 2 + 2?",
      "options": ["3", "4", "5", "6"],
      "correctAnswer": 1
    }
  ]
}
```

**Update quiz:**
```http
PUT /api/quizzes/:id
Content-Type: application/json

{
  "title": "Updated Quiz Title"
}
```

**Delete quiz:**
```http
DELETE /api/quizzes/:id
```

## Data Models

### Announcement Schema
```javascript
{
  title: String,           // Required, max 200 characters
  content: String,         // Required, max 2000 characters
  author: String,           // Required, max 100 characters
  priority: String,         // low, medium, high, urgent
  category: String,         // general, academic, exam, event, etc.
  semester: String,         // Required
  academicYear: String,    // Required
  isActive: Boolean,       // Default: true
  isPinned: Boolean,       // Default: false
  publishedAt: Date,       // Default: now
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-generated
}
```

### Quiz Schema
```javascript
{
  title: String,           // Required
  description: String,     // Required
  courseCode: String,      // Required
  type: String,            // multiple-choice, true-false, essay
  difficulty: String,      // easy, medium, hard
  status: String,          // draft, published, closed
  questions: [Object],     // Array of question objects
  scheduledStart: Date,    // Optional
  scheduledEnd: Date,      // Optional
  timeLimit: Number,       // In minutes
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-generated
}
```

## Features

### Input Validation
Every endpoint validates input data using express-validator. This prevents bad data from entering the database and provides clear error messages.

### Error Handling
The API returns proper HTTP status codes and meaningful error messages. No more guessing what went wrong!

### Security
- Helmet.js adds security headers
- CORS is configured for cross-origin requests
- Input sanitization prevents injection attacks
- Rate limiting prevents abuse

### Performance
- MongoDB indexes for fast queries
- Lean queries to reduce memory usage
- Proper pagination for large datasets

## Testing the API

You can test the API using curl, Postman, or any HTTP client:

```bash
# Get all announcements
curl http://localhost:5001/api/announcements

# Create a new announcement
curl -X POST http://localhost:5001/api/announcements \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Test content","author":"Test Author","semester":"Fall 2024","academicYear":"2024-2025"}'

# Get all quizzes
curl http://localhost:5001/api/quizzes
```

## Sample Data

I included a seeder script that creates sample data for testing:

```bash
node src/seeders/announcementSeeder.js
node src/seeders/quizSeeder.js
```

This creates realistic sample announcements and quizzes so you can see how everything works.

## Project Structure

```
backend/
├── src/
│   ├── models/
│   │   ├── Announcement.js      # Announcement data model
│   │   └── Quiz.js             # Quiz data model
│   ├── routes/
│   │   ├── announcements.js    # Announcement API routes
│   │   └── quizzes.js         # Quiz API routes
│   ├── seeders/
│   │   ├── announcementSeeder.js # Sample announcement data
│   │   └── quizSeeder.js       # Sample quiz data
│   └── index.js               # Main server file
├── package.json               # Dependencies and scripts
├── env.example               # Environment variables template
└── README.md                 # This file
```

## Environment Variables

Create a `.env` file with these variables:

```env
NODE_ENV=development
PORT=5001
MONGODB_URI=mongodb://localhost:27017/student-dashboard
FRONTEND_URL=http://localhost:3000
```

## Common Issues

**MongoDB connection error:**
- Make sure MongoDB is running
- Check your connection string in `.env`
- Verify the database name is correct

**Port already in use:**
- Change the PORT in your `.env` file
- Or kill the process using that port

**CORS errors:**
- Make sure FRONTEND_URL in `.env` matches your frontend URL
- Check that the frontend is running on the expected port

## Contributing

Found a bug? Want to add a feature? Here's how:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test everything works
5. Submit a pull request

## License

This project is open source under the MIT License.

---

**Built with ❤️ by Yahia**

*Questions? Feel free to reach out!*