const mongoose = require('mongoose');
const Quiz = require('./src/models/Quiz');
require('dotenv').config();

// Sample quiz data
const sampleQuizzes = [
  {
    title: "Introduction to Programming Quiz",
    description: "Test your understanding of basic programming concepts including variables, data types, and control structures.",
    instructor: "Dr. Sarah Johnson",
    course: "Introduction to Computer Science",
    courseCode: "CS101",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    type: "quiz",
    status: "published",
    difficulty: "easy",
    duration: 30,
    totalPoints: 100,
    passingScore: 60,
    maxAttempts: 2,
    instructions: "Answer all questions carefully. You have 30 minutes to complete this quiz. Good luck!",
    questions: [
      {
        questionText: "What is a variable in programming?",
        questionType: "multiple-choice",
        points: 20,
        options: [
          { text: "A storage location with an associated name", isCorrect: true },
          { text: "A function that performs calculations", isCorrect: false },
          { text: "A type of loop", isCorrect: false },
          { text: "A programming language", isCorrect: false }
        ],
        explanation: "A variable is a storage location with an associated name that can hold a value."
      },
      {
        questionText: "Which data type is used to store whole numbers?",
        questionType: "multiple-choice",
        points: 20,
        options: [
          { text: "String", isCorrect: false },
          { text: "Integer", isCorrect: true },
          { text: "Float", isCorrect: false },
          { text: "Boolean", isCorrect: false }
        ],
        explanation: "Integer is the data type used to store whole numbers."
      },
      {
        questionText: "A for loop is used to repeat a block of code a specific number of times.",
        questionType: "true-false",
        points: 20,
        correctAnswer: "true",
        explanation: "Yes, a for loop is indeed used to repeat a block of code a specific number of times."
      },
      {
        questionText: "What is the purpose of an if statement?",
        questionType: "short-answer",
        points: 20,
        correctAnswer: "conditional execution",
        explanation: "An if statement is used for conditional execution - to execute code only when a certain condition is true."
      },
      {
        questionText: "Explain the difference between a compiler and an interpreter.",
        questionType: "essay",
        points: 20,
        explanation: "A compiler translates the entire program at once, while an interpreter translates and executes line by line."
      }
    ],
    scheduledStart: new Date('2024-10-15T10:00:00Z'),
    scheduledEnd: new Date('2024-10-15T10:30:00Z'),
    timeLimit: 30,
    isTimed: true,
    allowReview: true,
    showCorrectAnswers: true,
    randomizeQuestions: false,
    randomizeOptions: true,
    targetAudience: ["students"],
    tags: ["programming", "basics", "variables", "control-structures"]
  },
  {
    title: "Data Structures Midterm Exam",
    description: "Comprehensive examination covering arrays, linked lists, stacks, queues, and trees.",
    instructor: "Prof. Michael Chen",
    course: "Data Structures and Algorithms",
    courseCode: "CS201",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    type: "midterm",
    status: "published",
    difficulty: "hard",
    duration: 120,
    totalPoints: 200,
    passingScore: 120,
    maxAttempts: 1,
    instructions: "This is a comprehensive midterm exam. You have 2 hours to complete it. Show all your work for partial credit.",
    questions: [
      {
        questionText: "What is the time complexity of inserting an element at the beginning of a linked list?",
        questionType: "multiple-choice",
        points: 25,
        options: [
          { text: "O(1)", isCorrect: true },
          { text: "O(n)", isCorrect: false },
          { text: "O(log n)", isCorrect: false },
          { text: "O(n²)", isCorrect: false }
        ],
        explanation: "Inserting at the beginning of a linked list is O(1) because we only need to update the head pointer."
      },
      {
        questionText: "Which data structure follows LIFO (Last In, First Out) principle?",
        questionType: "multiple-choice",
        points: 25,
        options: [
          { text: "Queue", isCorrect: false },
          { text: "Stack", isCorrect: true },
          { text: "Array", isCorrect: false },
          { text: "Tree", isCorrect: false }
        ],
        explanation: "Stack follows LIFO principle where the last element added is the first one to be removed."
      },
      {
        questionText: "A binary search tree guarantees O(log n) search time.",
        questionType: "true-false",
        points: 25,
        correctAnswer: "false",
        explanation: "A balanced binary search tree guarantees O(log n) search time, but an unbalanced tree can have O(n) worst case."
      },
      {
        questionText: "Implement a function to reverse a linked list.",
        questionType: "essay",
        points: 50,
        explanation: "The solution involves iterating through the list and reversing the pointers of each node."
      },
      {
        questionText: "What is the space complexity of a recursive implementation of binary tree traversal?",
        questionType: "short-answer",
        points: 25,
        correctAnswer: "O(h)",
        explanation: "The space complexity is O(h) where h is the height of the tree due to the call stack."
      },
      {
        questionText: "Compare the advantages and disadvantages of arrays vs linked lists.",
        questionType: "essay",
        points: 50,
        explanation: "Arrays have better cache locality and random access but fixed size. Linked lists are dynamic but have overhead and no random access."
      }
    ],
    scheduledStart: new Date('2024-10-20T14:00:00Z'),
    scheduledEnd: new Date('2024-10-20T16:00:00Z'),
    timeLimit: 120,
    isTimed: true,
    allowReview: false,
    showCorrectAnswers: false,
    randomizeQuestions: true,
    randomizeOptions: true,
    requirePassword: true,
    password: "midterm2024",
    targetAudience: ["students"],
    tags: ["data-structures", "algorithms", "midterm", "trees", "linked-lists"]
  },
  {
    title: "Web Development Assignment",
    description: "Create a responsive web page using HTML, CSS, and JavaScript. Submit your code and screenshots.",
    instructor: "Dr. Emily Rodriguez",
    course: "Web Development Fundamentals",
    courseCode: "WEB101",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    type: "assignment",
    status: "published",
    difficulty: "medium",
    duration: 180,
    totalPoints: 150,
    passingScore: 90,
    maxAttempts: 3,
    instructions: "Create a responsive portfolio website. Include at least 3 pages with navigation, forms, and interactive elements. Submit your code files and screenshots.",
    questions: [
      {
        questionText: "What is the purpose of CSS media queries?",
        questionType: "multiple-choice",
        points: 30,
        options: [
          { text: "To add animations to web pages", isCorrect: false },
          { text: "To make web pages responsive", isCorrect: true },
          { text: "To validate HTML forms", isCorrect: false },
          { text: "To optimize images", isCorrect: false }
        ],
        explanation: "CSS media queries are used to apply different styles based on device characteristics, making web pages responsive."
      },
      {
        questionText: "Which HTML element is used to create a form?",
        questionType: "multiple-choice",
        points: 30,
        options: [
          { text: "<div>", isCorrect: false },
          { text: "<form>", isCorrect: true },
          { text: "<input>", isCorrect: false },
          { text: "<button>", isCorrect: false }
        ],
        explanation: "The <form> element is used to create HTML forms."
      },
      {
        questionText: "JavaScript is a case-sensitive language.",
        questionType: "true-false",
        points: 30,
        correctAnswer: "true",
        explanation: "Yes, JavaScript is case-sensitive, meaning 'variable' and 'Variable' are different."
      },
      {
        questionText: "Describe the box model in CSS.",
        questionType: "essay",
        points: 60,
        explanation: "The CSS box model consists of content, padding, border, and margin. It determines how elements are sized and spaced."
      }
    ],
    scheduledStart: new Date('2024-10-10T09:00:00Z'),
    scheduledEnd: new Date('2024-10-17T23:59:00Z'),
    timeLimit: 180,
    isTimed: false,
    allowReview: true,
    showCorrectAnswers: true,
    randomizeQuestions: false,
    randomizeOptions: false,
    targetAudience: ["students"],
    prerequisites: ["Basic HTML knowledge", "CSS fundamentals"],
    tags: ["web-development", "html", "css", "javascript", "responsive-design"],
    attachments: [
      {
        filename: "Assignment_Requirements.pdf",
        url: "/uploads/web-dev-assignment-requirements.pdf",
        fileType: "pdf",
        fileSize: 1024000
      },
      {
        filename: "Sample_Template.zip",
        url: "/uploads/web-dev-template.zip",
        fileType: "zip",
        fileSize: 2048000
      }
    ]
  },
  {
    title: "Database Design Final Exam",
    description: "Final examination covering database design, normalization, SQL queries, and database management.",
    instructor: "Prof. David Kim",
    course: "Database Systems",
    courseCode: "DB301",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    type: "final",
    status: "published",
    difficulty: "hard",
    duration: 180,
    totalPoints: 300,
    passingScore: 180,
    maxAttempts: 1,
    instructions: "This is your final exam. You have 3 hours to complete it. Answer all questions thoroughly. Show your work for SQL queries.",
    questions: [
      {
        questionText: "What is the primary purpose of database normalization?",
        questionType: "multiple-choice",
        points: 30,
        options: [
          { text: "To increase database performance", isCorrect: false },
          { text: "To reduce data redundancy", isCorrect: true },
          { text: "To encrypt sensitive data", isCorrect: false },
          { text: "To backup data", isCorrect: false }
        ],
        explanation: "Database normalization primarily aims to reduce data redundancy and improve data integrity."
      },
      {
        questionText: "Which SQL command is used to retrieve data from a database?",
        questionType: "multiple-choice",
        points: 30,
        options: [
          { text: "INSERT", isCorrect: false },
          { text: "UPDATE", isCorrect: false },
          { text: "SELECT", isCorrect: true },
          { text: "DELETE", isCorrect: false }
        ],
        explanation: "The SELECT command is used to retrieve data from a database."
      },
      {
        questionText: "A foreign key must reference a primary key in another table.",
        questionType: "true-false",
        points: 30,
        correctAnswer: "true",
        explanation: "Yes, a foreign key must reference a primary key (or unique key) in another table to maintain referential integrity."
      },
      {
        questionText: "Write a SQL query to find all customers who have placed orders worth more than $1000.",
        questionType: "essay",
        points: 60,
        explanation: "SELECT DISTINCT c.* FROM customers c JOIN orders o ON c.id = o.customer_id WHERE o.total_amount > 1000;"
      },
      {
        questionText: "Explain the differences between INNER JOIN and LEFT JOIN.",
        questionType: "essay",
        points: 60,
        explanation: "INNER JOIN returns only matching records from both tables, while LEFT JOIN returns all records from the left table and matching records from the right table."
      },
      {
        questionText: "What is the difference between DELETE and TRUNCATE?",
        questionType: "short-answer",
        points: 30,
        correctAnswer: "DELETE removes specific rows, TRUNCATE removes all rows",
        explanation: "DELETE removes specific rows based on WHERE clause, while TRUNCATE removes all rows from a table."
      },
      {
        questionText: "Design a database schema for a library management system.",
        questionType: "essay",
        points: 60,
        explanation: "Include tables for books, authors, members, loans, and reservations with appropriate relationships and constraints."
      }
    ],
    scheduledStart: new Date('2024-12-15T09:00:00Z'),
    scheduledEnd: new Date('2024-12-15T12:00:00Z'),
    timeLimit: 180,
    isTimed: true,
    allowReview: false,
    showCorrectAnswers: false,
    randomizeQuestions: true,
    randomizeOptions: true,
    requirePassword: true,
    password: "final2024",
    targetAudience: ["students"],
    tags: ["database", "sql", "normalization", "final-exam", "design"]
  },
  {
    title: "Software Engineering Project",
    description: "Group project to develop a complete software application following software engineering principles.",
    instructor: "Dr. Lisa Wang",
    course: "Software Engineering",
    courseCode: "SE401",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    type: "project",
    status: "published",
    difficulty: "hard",
    duration: 1440, // 24 hours total project time
    totalPoints: 500,
    passingScore: 300,
    maxAttempts: 1,
    instructions: "Work in groups of 3-4 students. Develop a complete software application with documentation, testing, and deployment. Submit code, documentation, and presentation.",
    questions: [
      {
        questionText: "What is the purpose of version control in software development?",
        questionType: "multiple-choice",
        points: 50,
        options: [
          { text: "To track changes and collaborate", isCorrect: true },
          { text: "To compile code", isCorrect: false },
          { text: "To debug applications", isCorrect: false },
          { text: "To design user interfaces", isCorrect: false }
        ],
        explanation: "Version control helps track changes, collaborate with team members, and maintain code history."
      },
      {
        questionText: "Which software development methodology emphasizes iterative development?",
        questionType: "multiple-choice",
        points: 50,
        options: [
          { text: "Waterfall", isCorrect: false },
          { text: "Agile", isCorrect: true },
          { text: "Spiral", isCorrect: false },
          { text: "V-Model", isCorrect: false }
        ],
        explanation: "Agile methodology emphasizes iterative development with short sprints and continuous feedback."
      },
      {
        questionText: "Unit testing should be performed by developers during development.",
        questionType: "true-false",
        points: 50,
        correctAnswer: "true",
        explanation: "Yes, unit testing is typically performed by developers during the development phase."
      },
      {
        questionText: "Describe the key principles of object-oriented programming.",
        questionType: "essay",
        points: 100,
        explanation: "Key principles include encapsulation, inheritance, polymorphism, and abstraction."
      },
      {
        questionText: "What are the benefits of using design patterns in software development?",
        questionType: "essay",
        points: 100,
        explanation: "Design patterns provide reusable solutions to common problems, improve code maintainability, and facilitate communication among developers."
      },
      {
        questionText: "Explain the importance of code documentation in software projects.",
        questionType: "essay",
        points: 100,
        explanation: "Code documentation helps with maintenance, onboarding new developers, understanding complex logic, and ensuring long-term project success."
      },
      {
        questionText: "What is the difference between functional and non-functional requirements?",
        questionType: "short-answer",
        points: 50,
        correctAnswer: "Functional requirements describe what the system does, non-functional describe how well it performs",
        explanation: "Functional requirements specify what the system should do, while non-functional requirements specify how well it should perform."
      }
    ],
    scheduledStart: new Date('2024-11-01T08:00:00Z'),
    scheduledEnd: new Date('2024-12-10T23:59:00Z'),
    timeLimit: 1440,
    isTimed: false,
    allowReview: true,
    showCorrectAnswers: true,
    randomizeQuestions: false,
    randomizeOptions: false,
    targetAudience: ["students"],
    prerequisites: ["Programming experience", "Database knowledge", "Web development basics"],
    tags: ["software-engineering", "project", "group-work", "documentation", "testing"],
    attachments: [
      {
        filename: "Project_Guidelines.pdf",
        url: "/uploads/se-project-guidelines.pdf",
        fileType: "pdf",
        fileSize: 1536000
      },
      {
        filename: "Rubric.xlsx",
        url: "/uploads/se-project-rubric.xlsx",
        fileType: "xlsx",
        fileSize: 512000
      }
    ]
  }
];

// Connect to MongoDB
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/student-dashboard';
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

// Seed the database
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting quiz database seeding...');
    
    // Clear existing quizzes
    await Quiz.deleteMany({});
    console.log('🗑️  Cleared existing quizzes');
    
    // Insert sample quizzes
    const quizzes = await Quiz.insertMany(sampleQuizzes);
    console.log(`✅ Inserted ${quizzes.length} sample quizzes`);
    
    // Display summary
    console.log('\n📊 Quiz Database Seeding Summary:');
    console.log(`Total quizzes: ${quizzes.length}`);
    
    const types = await Quiz.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    console.log('\n📋 Quiz Types:');
    types.forEach(type => {
      console.log(`  ${type._id}: ${type.count} quizzes`);
    });
    
    const difficulties = await Quiz.aggregate([
      { $group: { _id: '$difficulty', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    console.log('\n⚡ Difficulties:');
    difficulties.forEach(diff => {
      console.log(`  ${diff._id}: ${diff.count} quizzes`);
    });
    
    const courses = await Quiz.aggregate([
      { $group: { _id: '$courseCode', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    console.log('\n📚 Courses:');
    courses.forEach(course => {
      console.log(`  ${course._id}: ${course.count} quizzes`);
    });
    
    console.log('\n🎉 Quiz database seeding completed successfully!');
    
  } catch (error) {
    console.error('❌ Error seeding quiz database:', error);
  } finally {
    mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

// Run the seeder
const runSeeder = async () => {
  await connectDB();
  await seedDatabase();
};

// Check if this file is being run directly
if (require.main === module) {
  runSeeder();
}

module.exports = { sampleQuizzes, seedDatabase };
