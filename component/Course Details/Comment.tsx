import { CommentType } from "@/types";
import Image from "next/image";
type Props = {
  comment: CommentType;
};
export default function Comment({ comment }: Props) {
  return (
    <div className="flex gap-5">
      <Image src={comment.image} alt="User" width={17} height={17} className="w-17 h-17 rounded-full pt-2"/>

      <div className="flex flex-col">
        <p className="font-semibold text-lg text-gray-500 pt-2">{comment.fullName}</p>
        <p className="text-gray-500/80">{comment.date}</p>
        <p className="text-gray-500/80 py-2">{comment.content}</p>

      </div>

    
    </div>
  );
}
