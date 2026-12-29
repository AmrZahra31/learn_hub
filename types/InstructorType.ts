import CourseType from "./CourseType";
export default interface InstructorType {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  students: number;
  courses: number;
  image: string;
  email: string;
  location?: string;
  description: string;
  skills: string[];
  coursesList: CourseType[];
  }