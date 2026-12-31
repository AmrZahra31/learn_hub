
import {CourseType,Weeks}from "@/types";

 const CourseData: CourseType[] = [
  {
    course_Id: 1,
    course_Name:"Starting SEO as your Home",
    instructor: "Edward Norton",
    category: "Web Development",
    price: 49.99,
    rating: 4.9,
    students: "2.5k",
    image: "🌐",
    color: "bg-blue-100",
    vedio_url:"\watermarked_preview.mp4",
    duration: "32 Hours",
    courseLink: "/courses/details/1",
    weeks:[
      {
        _id: 1,
        title: "Week 1-4",
        description: "Advanced story telling techniques for writers: Personas, Characters & Plots",
        lessons: [
          {
            id: 1,
            title: "Introduction",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 2,
            title: "Course Overview",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 3,
            title: "Course Overview",
            type: "quiz",
            isCompleted: false,
            duration: "10 MINUTES",
            numberOfQuestions: "5 QUESTIONS",
          },
          {
            id: 4,
            title: "Course Exercise / Reference files",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 5,
            title: "Code Editor Introduction (optional if you have one)",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 6,
            title: "Embedding PHP in HTML",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
        ]
      },
  
      {
        _id: 2,
        title: "Week 5-8",
        description: "Advanced story telling techniques for writers: Personas, Characters & Plots",
        lessons: [
          {
            id: 7,
            title: "Defining Functions",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 8,
            title: "Function Parameters",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 9,
            title: "Return Values From Functions",
            type: "quiz",
            isCompleted: false,
            duration: "15 MINUTES",
            numberOfQuestions: "2 QUESTIONS",
          },
          {
            id: 10,
            title: "Global Variables and Scope",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 11,
            title: "Newer Way of Creating Constant",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 12,
            title: "Constants",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
        ]
      },
      {
        _id: 3,
        title: "Week 5-8",
        description: "Advanced story telling techniques for writers: Personas, Characters & Plots",
        lessons: [
          {
            id: 13,
            title: "Defining Functions",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 14,
            title: "Function Parameters",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 15,
            title: "Return Values From Functions",
            type: "quiz",
            isCompleted: false,
            duration: "15 MINUTES",
            numberOfQuestions: "2 QUESTIONS",
          },
          {
            id: 16,
            title: "Global Variables and Scope",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 17,
            title: "Newer Way of Creating Constant",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 18,
            title: "Constants",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "10 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
        ]
      },
      
    ],
    
  
  },
  {
    course_Id: 2,
    course_Name: "Python for Data Science",
    instructor: "Omar Hassan",
    category: "Data Science",
    price: 59.99,
    rating: 5.0,
    students: "3.2k",
    image: "🐍",
    color: "bg-yellow-100",
    vedio_url:"\intro_Python.mp4",
    duration: "58 Hours",
    courseLink: "/courses/details/2",
    weeks: [
      {
        _id: 1,
        title: "Week 1-2",
        description: "Python fundamentals, programming concepts, and essential tools for data science.",
        lessons: [
          {
            id: 1,
            title: "Introduction to Python for Data Science",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "12 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 2,
            title: "Python Variables and Data Types",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "15 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 3,
            title: "Python Basics Assessment",
            type: "quiz",
            isCompleted: false,
            duration: "15 MINUTES",
            numberOfQuestions: "5 QUESTIONS",
          },
          {
            id: 4,
            title: "Working with Lists, Tuples, and Dictionaries",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "18 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 5,
            title: "Conditional Statements and Loops",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "20 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 6,
            title: "Functions and Modules in Python",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "18 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
        ]
      },
    
      {
        _id: 2,
        title: "Week 3-4",
        description: "Data manipulation, analysis, and visualization using NumPy, Pandas, and Matplotlib.",
        lessons: [
          {
            id: 7,
            title: "Introduction to NumPy Arrays",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "20 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 8,
            title: "Data Manipulation with Pandas",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "25 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 9,
            title: "NumPy and Pandas Assessment",
            type: "quiz",
            isCompleted: false,
            duration: "15 MINUTES",
            numberOfQuestions: "5 QUESTIONS",
          },
          {
            id: 10,
            title: "Data Cleaning and Handling Missing Values",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "22 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 11,
            title: "Data Visualization with Matplotlib",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "20 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 12,
            title: "Creating Charts and Visual Reports",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "18 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
        ]
      },
    
      {
        _id: 3,
        title: "Week 5-6",
        description: "Exploratory data analysis, statistical fundamentals, and building a practical data science project.",
        lessons: [
          {
            id: 13,
            title: "Introduction to Exploratory Data Analysis",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "20 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 14,
            title: "Understanding Basic Statistics",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "22 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 15,
            title: "Data Analysis and Statistics Assessment",
            type: "quiz",
            isCompleted: false,
            duration: "20 MINUTES",
            numberOfQuestions: "8 QUESTIONS",
          },
          {
            id: 16,
            title: "Analyzing Real-World Datasets",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "25 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 17,
            title: "Building a Data Analysis Project",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "30 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
          {
            id: 18,
            title: "Final Project: Data Analysis and Visualization",
            type: "video",
            isCompleted: false,
            isLocked: true,
            duration: "35 MINUTES",
            videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
          },
        ]
      },
    ]
  },

  {
    course_Id: 3,
     course_Name: "Mastering UI/UX Design",
      instructor: "Sara Ali",
      category: "Design",
      price: 39.99,
      rating: 4.8,
      students: "1.8k",
      image: "🎨",
      color: "bg-purple-100",
      vedio_url:"\intro_UI.mp4",
      duration: "21 Hours",
      courseLink: "/courses/details/3",
      weeks: [
        {
          _id: 1,
          title: "Week 1-2",
          description: "Understanding UI/UX fundamentals, design principles, and user-centered design concepts.",
          lessons: [
            {
              id: 1,
              title: "Introduction to UI/UX Design",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "12 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 2,
              title: "Understanding User Experience (UX)",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "18 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 3,
              title: "UI/UX Fundamentals Assessment",
              type: "quiz",
              isCompleted: false,
              duration: "15 MINUTES",
              numberOfQuestions: "5 QUESTIONS",
            },
            {
              id: 4,
              title: "Design Principles and Visual Hierarchy",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "20 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 5,
              title: "User Research and Understanding Personas",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "22 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 6,
              title: "User Journey Mapping",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "18 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
          ]
        },
      
        {
          _id: 2,
          title: "Week 3-4",
          description: "Learning wireframing, prototyping, typography, colors, and professional design tools.",
          lessons: [
            {
              id: 7,
              title: "Introduction to Wireframing",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "18 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 8,
              title: "Getting Started with Figma",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "25 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 9,
              title: "Wireframing and Figma Assessment",
              type: "quiz",
              isCompleted: false,
              duration: "15 MINUTES",
              numberOfQuestions: "5 QUESTIONS",
            },
            {
              id: 10,
              title: "Typography and Color Theory",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "20 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 11,
              title: "Creating Interactive Prototypes",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "25 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 12,
              title: "Responsive Design and Layout Systems",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "22 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
          ]
        },
      
        {
          _id: 3,
          title: "Week 5-6",
          description: "Applying usability testing, accessibility principles, and professional UI/UX design workflows.",
          lessons: [
            {
              id: 13,
              title: "Introduction to Usability Testing",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "20 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 14,
              title: "Accessibility and Inclusive Design",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "22 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 15,
              title: "Usability and Accessibility Assessment",
              type: "quiz",
              isCompleted: false,
              duration: "15 MINUTES",
              numberOfQuestions: "8 QUESTIONS",
            },
            {
              id: 16,
              title: "Gathering Feedback and Improving Designs",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "20 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 17,
              title: "Building a Complete UI Design System",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "25 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
            {
              id: 18,
              title: "Final Project: Designing a Complete Web Application",
              type: "video",
              isCompleted: false,
              isLocked: true,
              duration: "35 MINUTES",
              videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U"
            },
          ]
        },
      ]
  },

  
  ]

  const CoursesData={
    courseData: [CourseData,CourseData],
  }

  export default CourseData;

