
import {CourseType,Weeks}from "@/types";

 const CourseData: CourseType[] = [
  {
    course_Id: 1,
    course_Name:"Starting SEO as your Home",
    instructor: "Edward Norton",
    category: "Development",
    price: 49.99,
    rating: 4.9,
    students: "2.5k",
    image: "🌐",
    color: "bg-blue-100",
    vedio_url:"\watermarked_preview.mp4",
    duration: "32 Hours",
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
        
      ]
  },

  
  ]

  const CoursesData={
    courseData: [CourseData,CourseData],
  }

  export default CourseData;

