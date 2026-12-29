
import { CommentType } from "@/types";
import Comment from "./Comment";
import Line from "./Line";
import { useState } from "react";
import WritingSection from "./WritingSection";

type Props = {
  CommentData: CommentType[];
}

export default function CommentsSection({CommentData}:Props) {
  const [massage, setMasage] = useState("");

  const handleClick = (comment: string) => {
    if (comment == null) {
      console.log("comment is null");
      return;
    }
    if (comment.length === 0) {
      console.log("content length is 0");
      return;
    }
    const comm: CommentType = {
      id: CommentData[0].id + 1,
      image: "/user.svg",
      content: massage,
      date: "Now",
      fullName: "You",
    };
    CommentData.unshift(comm);
    setMasage("");
  };

  const prameter = {
    defaultText: "Write a Comment",
    massege: massage,
    setChange: setMasage,
    handleClick: handleClick,
  };

  return (
    <>
      <p id="comment" className="font-bold py-6 text-2xl">
        Comments
      </p>
      <section className="flex flex-col justify-between gap-4">
        {CommentData.map((comment) => (
          <div key={comment.id}>
            <Comment comment={comment} />

            <Line />
          </div>
        ))}
        <WritingSection pra={prameter} />
      </section>
    </>
  );
}
