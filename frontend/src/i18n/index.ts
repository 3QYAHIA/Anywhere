// Custom i18n implementation without external dependencies
export interface Translations {
  [key: string]: string | Translations;
}

export interface LanguageResources {
  [language: string]: Translations;
}

// Translation data
const translations: LanguageResources = {
  en: {
    common: {
      login: "Login",
      logout: "Logout",
      welcome: "Welcome",
      dashboard: "Dashboard",
      settings: "Settings",
      profile: "Profile",
      cancel: "Cancel",
      save: "Save",
      edit: "Edit",
      delete: "Delete",
      confirm: "Confirm",
      loading: "Loading...",
      error: "Error",
      success: "Success",
      create: "Create",
      update: "Update",
      remove: "Remove",
      dismiss: "Dismiss",
      back: "Back"
    },
    navigation: {
      dashboard: "Dashboard",
      quizzes: "Quizzes",
      announcements: "Announcements",
      grades: "Grades",
      profile: "Profile",
      settings: "Settings"
    },
    home: {
      title: "Student Dashboard",
      subtitle: "Your comprehensive academic management platform",
      description: "Access announcements, take quizzes, track grades, and manage your academic journey all in one place.",
      loginButton: "Get Started",
      getStarted: "Get Started",
      features: {
        announcements: {
          title: "Announcements",
          description: "Stay updated with important news, events, and academic updates from your institution."
        },
        quizzes: {
          title: "Online Quizzes",
          description: "Take quizzes and exams online with real-time feedback and instant results."
        },
        grades: {
          title: "Grade Tracking",
          description: "Monitor your academic progress with detailed grade reports and analytics."
        },
        profile: {
          title: "Profile Management",
          description: "Manage your personal information and academic preferences."
        }
      },
      footer: {
        title: "Ready to Get Started?",
        description: "Join thousands of students who are already using our platform to enhance their academic experience."
      }
    },
    auth: {
      login: {
        title: "Welcome Back",
        subtitle: "Sign in to your account to continue",
        button: "Sign In",
        noAccount: "Don't have an account?",
        signUpLink: "Sign up"
      },
      signup: {
        title: "Create Account",
        subtitle: "Sign up to get started with your academic journey",
        button: "Create Account",
        hasAccount: "Already have an account?",
        loginLink: "Sign in"
      },
      fields: {
        name: "Full Name",
        email: "Email Address",
        password: "Password",
        confirmPassword: "Confirm Password"
      },
      placeholders: {
        name: "Enter your full name",
        email: "Enter your email address",
        password: "Enter your password",
        confirmPassword: "Confirm your password"
      },
      validation: {
        nameRequired: "Name is required",
        emailRequired: "Email is required",
        emailInvalid: "Please enter a valid email address",
        passwordRequired: "Password is required",
        passwordMinLength: "Password must be at least 6 characters",
        confirmPasswordRequired: "Please confirm your password",
        passwordMismatch: "Passwords do not match"
      }
    },
    dashboard: {
      title: "Student Dashboard",
      welcomeMessage: "Welcome, {{name}}",
      contentTitle: "Dashboard Content",
      contentDescription: "This is where the quizzes and announcements will be displayed."
    },
    quizzes: {
      title: "Quizzes",
      upcoming: "Upcoming Quizzes",
      completed: "Completed Quizzes",
      active: "Active Quizzes",
      noQuizzes: "No quizzes available",
      createNew: "Create New Quiz",
      createTitle: "Create Quiz",
      editTitle: "Edit Quiz",
      confirmDelete: "Are you sure you want to delete this quiz?",
      startQuiz: "Start Quiz",
      viewResults: "View Results",
      dueDate: "Due Date",
      timeLimit: "Time Limit",
      questions: "Questions",
      types: {
        quiz: "Quiz",
        midterm: "Midterm",
        final: "Final",
        assignment: "Assignment",
        project: "Project"
      },
      statuses: {
        draft: "Draft",
        published: "Published",
        active: "Active",
        completed: "Completed",
        cancelled: "Cancelled"
      },
      difficulties: {
        easy: "Easy",
        medium: "Medium",
        hard: "Hard"
      },
      questionTypes: {
        multipleChoice: "Multiple Choice",
        trueFalse: "True/False",
        shortAnswer: "Short Answer",
        essay: "Essay",
        fillBlank: "Fill in the Blank"
      },
      fields: {
        title: "Title",
        description: "Description",
        instructor: "Instructor",
        course: "Course",
        courseCode: "Course Code",
        semester: "Semester",
        academicYear: "Academic Year",
        type: "Type",
        difficulty: "Difficulty",
        duration: "Duration",
        totalPoints: "Total Points",
        passingScore: "Passing Score",
        maxAttempts: "Max Attempts",
        instructions: "Instructions",
        scheduledStart: "Scheduled Start",
        scheduledEnd: "Scheduled End",
        timeLimit: "Time Limit",
        isTimed: "Timed Quiz",
        allowReview: "Allow Review",
        showCorrectAnswers: "Show Correct Answers",
        randomizeQuestions: "Randomize Questions",
        randomizeOptions: "Randomize Options",
        requirePassword: "Require Password",
        password: "Password",
        targetAudience: "Target Audience",
        prerequisites: "Prerequisites",
        tags: "Tags",
        questionText: "Question Text",
        questionType: "Question Type",
        points: "Points",
        options: "Options",
        correctAnswer: "Correct Answer",
        explanation: "Explanation",
        correct: "Correct",
        optionText: "Option Text",
        totalSubmissions: "Total Submissions",
        averageScore: "Average Score",
        passRate: "Pass Rate"
      },
      sections: {
        basicInfo: "Basic Information",
        quizSettings: "Quiz Settings",
        schedule: "Schedule",
        questions: "Questions",
        additionalSettings: "Additional Settings",
        tagsAndPrerequisites: "Tags and Prerequisites"
      },
      filters: {
        title: "Filter Quizzes",
        subtitle: "Find exactly what you're looking for",
        courseCode: "Course Code",
        type: "Type",
        status: "Status",
        difficulty: "Difficulty",
        search: "Search",
        allTypes: "All Types",
        allStatuses: "All Statuses",
        allDifficulties: "All Difficulties",
        courseCodePlaceholder: "Enter course code...",
        searchPlaceholder: "Search quizzes..."
      },
      results: "quizzes found",
      empty: {
        title: "No Quizzes Yet",
        message: "There are no quizzes to display at the moment. Check back later or create a new quiz."
      },
      createFirst: "Create Your First Quiz",
      validation: {
        titleRequired: "Title is required",
        descriptionRequired: "Description is required",
        instructorRequired: "Instructor is required",
        courseRequired: "Course is required",
        courseCodeRequired: "Course code is required",
        semesterRequired: "Semester is required",
        academicYearRequired: "Academic year is required",
        scheduledStartRequired: "Scheduled start time is required",
        scheduledEndRequired: "Scheduled end time is required",
        scheduledEndInvalid: "End time must be after start time",
        passingScoreInvalid: "Passing score cannot exceed total points",
        questionsRequired: "At least one question is required"
      },
      tagsPlaceholder: "Enter a tag...",
      prerequisitesPlaceholder: "Enter a prerequisite...",
      addTag: "Add Tag",
      addPrerequisite: "Add Prerequisite",
      addQuestion: "Add Question",
      addOption: "Add Option"
    },
    announcements: {
      title: "Announcements",
      subtitle: "Stay updated with the latest news and important information",
      newAnnouncement: "New Announcement",
      noAnnouncements: "No announcements available",
      createNew: "Create New Announcement",
      createFirst: "Create Your First Announcement",
      createTitle: "Create Announcement",
      editTitle: "Edit Announcement",
      confirmDelete: "Are you sure you want to delete this announcement?",
      results: "announcements found",
      empty: {
        title: "No Announcements Yet",
        message: "There are no announcements to display at the moment. Check back later or create a new announcement."
      },
      pinned: "Pinned",
      pin: "Pin",
      unpin: "Unpin",
      activate: "Activate",
      deactivate: "Deactivate",
      author: "Author",
      published: "Published",
      views: "Views",
      likes: "Likes",
      priority: {
        high: "High Priority",
        medium: "Medium Priority",
        low: "Low Priority",
        urgent: "Urgent"
      },
      priorities: {
        low: "Low",
        medium: "Medium",
        high: "High",
        urgent: "Urgent"
      },
      categories: {
        general: "General",
        academic: "Academic",
        exam: "Exam",
        event: "Event",
        maintenance: "Maintenance",
        emergency: "Emergency"
      },
      filters: {
        title: "Filter Announcements",
        subtitle: "Find exactly what you're looking for",
        category: "Category",
        priority: "Priority",
        search: "Search",
        allCategories: "All Categories",
        allPriorities: "All Priorities",
        searchPlaceholder: "Search announcements..."
      },
      fields: {
        title: "Title",
        content: "Content",
        author: "Author",
        priority: "Priority",
        category: "Category",
        semester: "Semester",
        academicYear: "Academic Year",
        targetAudience: "Target Audience",
        expiresAt: "Expires At",
        tags: "Tags",
        isPinned: "Pin this announcement",
        isActive: "Active"
      },
      targetAudience: {
        all: "All",
        students: "Students",
        faculty: "Faculty",
        staff: "Staff",
        specificYear: "Specific Year",
        specificMajor: "Specific Major"
      },
      validation: {
        titleRequired: "Title is required",
        contentRequired: "Content is required",
        authorRequired: "Author is required",
        semesterRequired: "Semester is required",
        academicYearRequired: "Academic year is required",
        expiresAtInvalid: "Expiration date must be in the future"
      },
      tagsPlaceholder: "Enter a tag...",
      addTag: "Add Tag",
      readMore: "Read More",
      markAsRead: "Mark as Read"
    },
    language: {
      switch: "Switch Language",
      english: "English",
      arabic: "العربية",
      current: "Current Language"
    },
    errors: {
      networkError: "Network error. Please check your connection.",
      unauthorized: "You are not authorized to access this resource.",
      notFound: "The requested resource was not found.",
      serverError: "Server error. Please try again later.",
      validationError: "Please check your input and try again."
    }
  },
  ar: {
    common: {
      login: "تسجيل الدخول",
      logout: "تسجيل الخروج",
      welcome: "مرحباً",
      dashboard: "لوحة التحكم",
      settings: "الإعدادات",
      profile: "الملف الشخصي",
      cancel: "إلغاء",
      save: "حفظ",
      edit: "تعديل",
      delete: "حذف",
      confirm: "تأكيد",
      loading: "جاري التحميل...",
      error: "خطأ",
      success: "نجح",
      create: "إنشاء",
      update: "تحديث",
      remove: "إزالة",
      dismiss: "تجاهل",
      back: "رجوع"
    },
    navigation: {
      dashboard: "لوحة التحكم",
      quizzes: "الاختبارات",
      announcements: "الإعلانات",
      grades: "الدرجات",
      profile: "الملف الشخصي",
      settings: "الإعدادات"
    },
    home: {
      title: "لوحة تحكم الطالب",
      subtitle: "منصتك الشاملة لإدارة شؤونك الأكاديمية",
      description: "احصل على الإعلانات، وشارك في الاختبارات، وتتبع درجاتك، وأدر رحلتك الأكاديمية كلها في مكان واحد.",
      loginButton: "ابدأ الآن",
      getStarted: "ابدأ الآن",
      features: {
        announcements: {
          title: "الإعلانات",
          description: "ابق على اطلاع بالأخبار المهمة والأحداث والتحديثات الأكاديمية من مؤسستك."
        },
        quizzes: {
          title: "الاختبارات الإلكترونية",
          description: "شارك في الاختبارات والامتحانات عبر الإنترنت مع الحصول على تعليقات فورية ونتائج لحظية."
        },
        grades: {
          title: "تتبع الدرجات",
          description: "راقب تقدمك الأكاديمي مع تقارير مفصلة للدرجات والتحليلات."
        },
        profile: {
          title: "إدارة الملف الشخصي",
          description: "أدر معلوماتك الشخصية والتفضيلات الأكاديمية."
        }
      },
      footer: {
        title: "مستعد للبدء؟",
        description: "انضم إلى آلاف الطلاب الذين يستخدمون بالفعل منصتنا لتعزيز تجربتهم الأكاديمية."
      }
    },
    auth: {
      login: {
        title: "مرحباً بعودتك",
        subtitle: "سجل دخولك إلى حسابك للمتابعة",
        button: "تسجيل الدخول",
        noAccount: "ليس لديك حساب؟",
        signUpLink: "إنشاء حساب"
      },
      signup: {
        title: "إنشاء حساب",
        subtitle: "سجل للحصول على رحلتك الأكاديمية",
        button: "إنشاء الحساب",
        hasAccount: "لديك حساب بالفعل؟",
        loginLink: "تسجيل الدخول"
      },
      fields: {
        name: "الاسم الكامل",
        email: "عنوان البريد الإلكتروني",
        password: "كلمة المرور",
        confirmPassword: "تأكيد كلمة المرور"
      },
      placeholders: {
        name: "أدخل اسمك الكامل",
        email: "أدخل عنوان بريدك الإلكتروني",
        password: "أدخل كلمة المرور",
        confirmPassword: "أكد كلمة المرور"
      },
      validation: {
        nameRequired: "الاسم مطلوب",
        emailRequired: "البريد الإلكتروني مطلوب",
        emailInvalid: "يرجى إدخال عنوان بريد إلكتروني صحيح",
        passwordRequired: "كلمة المرور مطلوبة",
        passwordMinLength: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
        confirmPasswordRequired: "يرجى تأكيد كلمة المرور",
        passwordMismatch: "كلمات المرور غير متطابقة"
      }
    },
    dashboard: {
      title: "لوحة تحكم الطالب",
      welcomeMessage: "مرحباً، {{name}}",
      contentTitle: "محتوى لوحة التحكم",
      contentDescription: "هنا سيتم عرض الاختبارات والإعلانات."
    },
    quizzes: {
      title: "الاختبارات",
      upcoming: "الاختبارات القادمة",
      completed: "الاختبارات المكتملة",
      active: "الاختبارات النشطة",
      noQuizzes: "لا توجد اختبارات متاحة",
      createNew: "إنشاء اختبار جديد",
      createTitle: "إنشاء اختبار",
      editTitle: "تعديل الاختبار",
      confirmDelete: "هل أنت متأكد من حذف هذا الاختبار؟",
      startQuiz: "بدء الاختبار",
      viewResults: "عرض النتائج",
      dueDate: "تاريخ الاستحقاق",
      timeLimit: "الحد الزمني",
      questions: "الأسئلة",
      types: {
        quiz: "اختبار",
        midterm: "امتحان نصفي",
        final: "امتحان نهائي",
        assignment: "واجب",
        project: "مشروع"
      },
      statuses: {
        draft: "مسودة",
        published: "منشور",
        active: "نشط",
        completed: "مكتمل",
        cancelled: "ملغي"
      },
      difficulties: {
        easy: "سهل",
        medium: "متوسط",
        hard: "صعب"
      },
      questionTypes: {
        multipleChoice: "اختيار من متعدد",
        trueFalse: "صحيح/خطأ",
        shortAnswer: "إجابة قصيرة",
        essay: "مقال",
        fillBlank: "ملء الفراغات"
      },
      fields: {
        title: "العنوان",
        description: "الوصف",
        instructor: "المدرس",
        course: "المقرر",
        courseCode: "رمز المقرر",
        semester: "الفصل الدراسي",
        academicYear: "السنة الأكاديمية",
        type: "النوع",
        difficulty: "الصعوبة",
        duration: "المدة",
        totalPoints: "إجمالي النقاط",
        passingScore: "درجة النجاح",
        maxAttempts: "الحد الأقصى للمحاولات",
        instructions: "التعليمات",
        scheduledStart: "وقت البداية المحدد",
        scheduledEnd: "وقت النهاية المحدد",
        timeLimit: "الحد الزمني",
        isTimed: "اختبار مؤقت",
        allowReview: "السماح بالمراجعة",
        showCorrectAnswers: "إظهار الإجابات الصحيحة",
        randomizeQuestions: "ترتيب الأسئلة عشوائياً",
        randomizeOptions: "ترتيب الخيارات عشوائياً",
        requirePassword: "يتطلب كلمة مرور",
        password: "كلمة المرور",
        targetAudience: "الجمهور المستهدف",
        prerequisites: "المتطلبات المسبقة",
        tags: "العلامات",
        questionText: "نص السؤال",
        questionType: "نوع السؤال",
        points: "النقاط",
        options: "الخيارات",
        correctAnswer: "الإجابة الصحيحة",
        explanation: "التفسير",
        correct: "صحيح",
        optionText: "نص الخيار",
        totalSubmissions: "إجمالي التسليمات",
        averageScore: "متوسط الدرجات",
        passRate: "معدل النجاح"
      },
      sections: {
        basicInfo: "المعلومات الأساسية",
        quizSettings: "إعدادات الاختبار",
        schedule: "الجدولة",
        questions: "الأسئلة",
        additionalSettings: "إعدادات إضافية",
        tagsAndPrerequisites: "العلامات والمتطلبات المسبقة"
      },
      filters: {
        title: "تصفية الاختبارات",
        subtitle: "ابحث عن ما تريد بالضبط",
        courseCode: "رمز المقرر",
        type: "النوع",
        status: "الحالة",
        difficulty: "الصعوبة",
        search: "البحث",
        allTypes: "جميع الأنواع",
        allStatuses: "جميع الحالات",
        allDifficulties: "جميع مستويات الصعوبة",
        courseCodePlaceholder: "أدخل رمز المقرر...",
        searchPlaceholder: "البحث في الاختبارات..."
      },
      results: "اختبار موجود",
      empty: {
        title: "لا توجد اختبارات بعد",
        message: "لا توجد اختبارات للعرض في الوقت الحالي. تحقق مرة أخرى لاحقاً أو أنشئ اختباراً جديداً."
      },
      createFirst: "أنشئ اختبارك الأول",
      validation: {
        titleRequired: "العنوان مطلوب",
        descriptionRequired: "الوصف مطلوب",
        instructorRequired: "المدرس مطلوب",
        courseRequired: "المقرر مطلوب",
        courseCodeRequired: "رمز المقرر مطلوب",
        semesterRequired: "الفصل الدراسي مطلوب",
        academicYearRequired: "السنة الأكاديمية مطلوبة",
        scheduledStartRequired: "وقت البداية المحدد مطلوب",
        scheduledEndRequired: "وقت النهاية المحدد مطلوب",
        scheduledEndInvalid: "وقت النهاية يجب أن يكون بعد وقت البداية",
        passingScoreInvalid: "درجة النجاح لا يمكن أن تتجاوز إجمالي النقاط",
        questionsRequired: "يجب أن يكون هناك سؤال واحد على الأقل"
      },
      tagsPlaceholder: "أدخل علامة...",
      prerequisitesPlaceholder: "أدخل متطلب مسبق...",
      addTag: "إضافة علامة",
      addPrerequisite: "إضافة متطلب مسبق",
      addQuestion: "إضافة سؤال",
      addOption: "إضافة خيار"
    },
    announcements: {
      title: "الإعلانات",
      subtitle: "ابق على اطلاع بأحدث الأخبار والمعلومات المهمة",
      newAnnouncement: "إعلان جديد",
      noAnnouncements: "لا توجد إعلانات متاحة",
      createNew: "إنشاء إعلان جديد",
      createFirst: "أنشئ إعلانك الأول",
      createTitle: "إنشاء إعلان",
      editTitle: "تعديل الإعلان",
      confirmDelete: "هل أنت متأكد من حذف هذا الإعلان؟",
      results: "إعلان موجود",
      empty: {
        title: "لا توجد إعلانات بعد",
        message: "لا توجد إعلانات للعرض في الوقت الحالي. تحقق مرة أخرى لاحقاً أو أنشئ إعلاناً جديداً."
      },
      pinned: "مثبت",
      pin: "تثبيت",
      unpin: "إلغاء التثبيت",
      activate: "تفعيل",
      deactivate: "إلغاء التفعيل",
      author: "المؤلف",
      published: "منشور",
      views: "المشاهدات",
      likes: "الإعجابات",
      priority: {
        high: "أولوية عالية",
        medium: "أولوية متوسطة",
        low: "أولوية منخفضة",
        urgent: "عاجل"
      },
      priorities: {
        low: "منخفضة",
        medium: "متوسطة",
        high: "عالية",
        urgent: "عاجل"
      },
      categories: {
        general: "عام",
        academic: "أكاديمي",
        exam: "امتحان",
        event: "حدث",
        maintenance: "صيانة",
        emergency: "طوارئ"
      },
      filters: {
        title: "تصفية الإعلانات",
        subtitle: "ابحث عن ما تريد بالضبط",
        category: "الفئة",
        priority: "الأولوية",
        search: "البحث",
        allCategories: "جميع الفئات",
        allPriorities: "جميع الأولويات",
        searchPlaceholder: "البحث في الإعلانات..."
      },
      fields: {
        title: "العنوان",
        content: "المحتوى",
        author: "المؤلف",
        priority: "الأولوية",
        category: "الفئة",
        semester: "الفصل الدراسي",
        academicYear: "السنة الأكاديمية",
        targetAudience: "الجمهور المستهدف",
        expiresAt: "تاريخ الانتهاء",
        tags: "العلامات",
        isPinned: "تثبيت هذا الإعلان",
        isActive: "نشط"
      },
      targetAudience: {
        all: "الجميع",
        students: "الطلاب",
        faculty: "الهيئة التدريسية",
        staff: "الموظفين",
        specificYear: "سنة محددة",
        specificMajor: "تخصص محدد"
      },
      validation: {
        titleRequired: "العنوان مطلوب",
        contentRequired: "المحتوى مطلوب",
        authorRequired: "المؤلف مطلوب",
        semesterRequired: "الفصل الدراسي مطلوب",
        academicYearRequired: "السنة الأكاديمية مطلوبة",
        expiresAtInvalid: "تاريخ الانتهاء يجب أن يكون في المستقبل"
      },
      tagsPlaceholder: "أدخل علامة...",
      addTag: "إضافة علامة",
      readMore: "اقرأ المزيد",
      markAsRead: "وضع علامة كمقروء"
    },
    language: {
      switch: "تغيير اللغة",
      english: "English",
      arabic: "العربية",
      current: "اللغة الحالية"
    },
    errors: {
      networkError: "خطأ في الشبكة. يرجى التحقق من اتصالك.",
      unauthorized: "غير مخول لك للوصول إلى هذا المورد.",
      notFound: "لم يتم العثور على المورد المطلوب.",
      serverError: "خطأ في الخادم. يرجى المحاولة مرة أخرى لاحقاً.",
      validationError: "يرجى التحقق من المدخلات والمحاولة مرة أخرى."
    }
  }
};

// Get nested value from object using dot notation
function getNestedValue(obj: any, path: string): string {
  return path.split('.').reduce((current, key) => current?.[key], obj) || path;
}

// Simple interpolation function
function interpolate(text: string, values: Record<string, any> = {}): string {
  return text.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return values[key] || match;
  });
}

// Translation function
export function t(key: string, values?: Record<string, any>): string {
  const currentLanguage = getCurrentLanguage();
  const translation = getNestedValue(translations[currentLanguage], key);
  return interpolate(translation, values);
}

// Language management
export function getCurrentLanguage(): string {
  return localStorage.getItem('language') || 'en';
}

export function setCurrentLanguage(language: string): void {
  localStorage.setItem('language', language);
  // Update document direction and language
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = language;
  document.body.className = language === 'ar' ? 'rtl' : 'ltr';
}

export function isRTL(): boolean {
  return getCurrentLanguage() === 'ar';
}

// Initialize language on app start
export function initializeLanguage(): void {
  const language = getCurrentLanguage();
  setCurrentLanguage(language);
}
