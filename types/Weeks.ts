import VideoLesson from "./VideoLesson";
import QuizLesson from "./QuizLesson";


type Weeks = {
  _id: number;
  title: string;
  description: string;
  lessons: (VideoLesson | QuizLesson)[];
}
export default  Weeks;