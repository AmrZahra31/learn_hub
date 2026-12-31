import { InstructorType } from "@/types";

const instructors: InstructorType[] = [
  {
    id: 1,
    name: "Edward Norton",
    specialty: "Web Development",
    experience: "8 Years Experience",
    rating: 4.9,
    students: 12500,
    courses: 8,
    image: "https://i.pravatar.cc/300?img=12",
    email: "Edward@example.com",
    location: "Cairo, Egypt",
    description:
      "Experienced web development instructor passionate about helping students become professional developers. I focus on practical projects and real-world development skills.",
    skills: ["React", "Next.js", "JavaScript", "TypeScript", "Node.js"],
    coursesList: [
      {
        course_Id: 1,
        course_Name: "Starting SEO as your Home",
        category: "Web Development",
        students: "3200",
        rating: 4.9,
        price: 750,
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
        courseLink:"/courses/details/1"
      },
      
    ],
  },
  {
    id: 2,
    name: "Sara Ali",
    specialty: "UI/UX Design",
    experience: "6 Years Experience",
    rating: 4.8,
    students: 8500,
    courses: 5,
    image: "https://i.pravatar.cc/300?img=47",
    email: "sara@example.com",
    location: "Alexandria, Egypt",
    description:
      "UI/UX designer and instructor focused on creating user-friendly digital experiences.",
    skills: ["Figma", "UI Design", "UX Research", "Prototyping","Python","Data Science"],
    coursesList: [
      {
        course_Id: 3,
        course_Name: "Mastering UI/UX Design",
        category: "Design",
        students: "3200",
        rating: 4.9,
        price: 750,
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
        courseLink: "/courses/details/3"
      },
    ],
  },
  
  {
    id: 3,
    name: "Omar Hassan",
    specialty: "Data Science",
    experience: "10 Years Experience",
    rating: 4.9,
    students: 4500,
    courses: 15,
    image: "👨‍🏫",
    description:
      "Software engineer specializing in programming fundamentals and problem solving.",
      skills: ["React", "Next.js", "JavaScript", "TypeScript", "Node.js","Python"],
      coursesList: [
        {
          course_Id: 2,
          course_Name: "Python for Data Science",
          category: "Data Science",
          students: "3200",
          rating: 4.9,
          price: 750,
          image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
          courseLink: "/courses/details/2"
        },
      ],
      email:"Hassan@example.com"
  },
  {
    id: 4,
    name: "Mariam Hassan",
    specialty: "Business",
    experience: "7 Years Experience",
    rating: 4.7,
    students: 1800,
    courses: 9,
    image: "👩‍💼",
    description:
      "Business consultant helping students understand entrepreneurship and marketing.",
      skills: ["React", "Next.js", "JavaScript", "TypeScript", "Node.js"],
      coursesList: [],
      email:"mariam_hassan@example.com"
  },
  {
    id: 5,
    name: "Mohamed Samir",
    specialty: "Programming",
    experience: "5 Years Experience",
    rating: 4.8,
    students: 2600,
    courses: 7,
    image: "👨‍💻",
    description:
      "Backend developer teaching databases, APIs, and software architecture.",
      skills: ["C#", "Express", "JavaScript", "TypeScript", "Node.js"],
      coursesList: [],
      email:"mohamed_samir@example.com"
  },
  {
    id: 6,
    name: "Nour Adel",
    specialty: "Digital Marketing",
    experience: "4 Years Experience",
    rating: 4.6,
    students: 1500,
    courses: 6,
    image: "👩‍💻",
    description:
      "Digital marketing specialist focused on SEO, social media, and growth strategies.",
      skills: ["Marketing", "Next.js", "JavaScript", "TypeScript", "Node.js"],
      coursesList: [],
      email:"nour_ali@example.com"
  },
  ];

  export default instructors
  