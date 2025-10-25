const mongoose = require('mongoose');
const Announcement = require('./src/models/Announcement');
require('dotenv').config();

// Sample announcement data
const sampleAnnouncements = [
  {
    title: "Welcome to Fall 2024 Semester",
    content: "We are excited to welcome all students to the Fall 2024 semester. Classes begin on September 2nd, 2024. Please ensure you have completed your course registration and paid your tuition fees.",
    author: "Academic Affairs Office",
    priority: "high",
    category: "academic",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    targetAudience: ["all", "students"],
    isPinned: true,
    tags: ["welcome", "semester", "registration"],
    publishedAt: new Date('2024-08-15T09:00:00Z'),
    attachments: [
      {
        filename: "Fall_2024_Academic_Calendar.pdf",
        url: "/uploads/academic-calendar-fall-2024.pdf",
        fileType: "pdf",
        fileSize: 2048576
      }
    ]
  },
  {
    title: "Midterm Exam Schedule Released",
    content: "The midterm exam schedule for Fall 2024 has been released. Please check your student portal for your specific exam dates and locations. Exams will begin on October 15th, 2024.",
    author: "Examination Office",
    priority: "high",
    category: "exam",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    targetAudience: ["students"],
    tags: ["midterm", "exams", "schedule"],
    publishedAt: new Date('2024-09-20T10:30:00Z'),
    expiresAt: new Date('2024-10-30T23:59:59Z')
  },
  {
    title: "Library System Maintenance",
    content: "The library system will undergo scheduled maintenance on Sunday, September 29th, 2024, from 2:00 AM to 6:00 AM. During this time, online services will be unavailable. We apologize for any inconvenience.",
    author: "IT Services",
    priority: "medium",
    category: "maintenance",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    targetAudience: ["all"],
    tags: ["maintenance", "library", "system"],
    publishedAt: new Date('2024-09-25T14:00:00Z'),
    expiresAt: new Date('2024-09-30T06:00:00Z')
  },
  {
    title: "Student Orientation Week Events",
    content: "Join us for exciting orientation week events from September 2nd to September 6th, 2024. Events include campus tours, club fairs, academic workshops, and social activities. All new students are encouraged to participate.",
    author: "Student Life Office",
    priority: "medium",
    category: "event",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    targetAudience: ["students"],
    tags: ["orientation", "events", "new-students"],
    publishedAt: new Date('2024-08-28T11:00:00Z'),
    expiresAt: new Date('2024-09-07T23:59:59Z')
  },
  {
    title: "Emergency Contact Information Update",
    content: "All students are required to update their emergency contact information in the student portal by September 15th, 2024. This information is crucial for campus safety and emergency procedures.",
    author: "Campus Security",
    priority: "urgent",
    category: "emergency",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    targetAudience: ["students"],
    isPinned: true,
    tags: ["emergency", "contact", "safety"],
    publishedAt: new Date('2024-09-01T08:00:00Z'),
    expiresAt: new Date('2024-09-16T23:59:59Z')
  },
  {
    title: "Research Grant Applications Open",
    content: "Applications for undergraduate research grants are now open. Students can apply for funding up to $5,000 for research projects. Application deadline is October 31st, 2024. Visit the research office for more information.",
    author: "Research Office",
    priority: "medium",
    category: "academic",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    targetAudience: ["students"],
    tags: ["research", "grants", "funding"],
    publishedAt: new Date('2024-09-10T13:30:00Z'),
    expiresAt: new Date('2024-11-01T23:59:59Z')
  },
  {
    title: "Cafeteria Menu Updates",
    content: "The campus cafeteria has updated its menu for Fall 2024. New healthy options and international cuisine are now available. Special dietary requirements can be accommodated with advance notice.",
    author: "Food Services",
    priority: "low",
    category: "general",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    targetAudience: ["all"],
    tags: ["cafeteria", "menu", "food"],
    publishedAt: new Date('2024-09-05T12:00:00Z')
  },
  {
    title: "Parking Permit Renewal",
    content: "Student parking permits for Fall 2024 are now available for renewal. Current permit holders can renew online through the student portal. New permits will be issued starting August 20th, 2024.",
    author: "Parking Services",
    priority: "medium",
    category: "general",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    targetAudience: ["students"],
    tags: ["parking", "permits", "renewal"],
    publishedAt: new Date('2024-08-18T09:15:00Z'),
    expiresAt: new Date('2024-09-15T23:59:59Z')
  },
  {
    title: "Career Fair 2024",
    content: "The annual career fair will be held on October 25th, 2024, from 9:00 AM to 4:00 PM in the Student Center. Over 50 companies will be participating. Bring your resume and dress professionally.",
    author: "Career Services",
    priority: "high",
    category: "event",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    targetAudience: ["students"],
    tags: ["career", "fair", "jobs"],
    publishedAt: new Date('2024-09-15T10:00:00Z'),
    expiresAt: new Date('2024-10-26T23:59:59Z')
  },
  {
    title: "WiFi Network Upgrade Complete",
    content: "The campus WiFi network has been successfully upgraded to provide faster and more reliable internet access. All students can now enjoy improved connectivity throughout the campus.",
    author: "IT Services",
    priority: "low",
    category: "maintenance",
    semester: "Fall 2024",
    academicYear: "2024-2025",
    targetAudience: ["all"],
    tags: ["wifi", "network", "upgrade"],
    publishedAt: new Date('2024-09-12T16:45:00Z')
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
    console.log('🌱 Starting database seeding...');
    
    // Clear existing announcements
    await Announcement.deleteMany({});
    console.log('🗑️  Cleared existing announcements');
    
    // Insert sample announcements
    const announcements = await Announcement.insertMany(sampleAnnouncements);
    console.log(`✅ Inserted ${announcements.length} sample announcements`);
    
    // Display summary
    console.log('\n📊 Database Seeding Summary:');
    console.log(`Total announcements: ${announcements.length}`);
    
    const categories = await Announcement.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    console.log('\n📋 Categories:');
    categories.forEach(cat => {
      console.log(`  ${cat._id}: ${cat.count} announcements`);
    });
    
    const priorities = await Announcement.aggregate([
      { $group: { _id: '$priority', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    console.log('\n⚡ Priorities:');
    priorities.forEach(pri => {
      console.log(`  ${pri._id}: ${pri.count} announcements`);
    });
    
    console.log('\n🎉 Database seeding completed successfully!');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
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

module.exports = { sampleAnnouncements, seedDatabase };
