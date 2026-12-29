import BaseLesson from "./BaseLesson";

export default interface VideoLesson extends BaseLesson {
  type: "video";
  videoUrl: string;
  duration: string;
  isLocked: boolean;
}