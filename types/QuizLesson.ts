import BaseLesson from "./BaseLesson";

export default interface QuizLesson extends BaseLesson {
  type: "quiz";
  duration: string;
  numberOfQuestions: string;
}