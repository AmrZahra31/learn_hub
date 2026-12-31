import Weeks from "./Weeks";

export default interface CourseType{
    course_Id:number,
    course_Name:string,
    instructor?: string,
    category: string,
    price: number,
    rating: number,
    students: string,
    image: string,
    color?: string,
    vedio_url?:string,
    duration?: string,
    courseLink: string
    weeks?: Weeks[]
}