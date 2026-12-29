import Image from "next/image";
import {MaterialType} from "@/types"
import Line from "./Line";
import MaterialRow from "./MaterialRow";
import { notFound } from "next/navigation";

type Props = {
  courseId?: number;
  MaterialsData: MaterialType[];
};


export default function CourseMaterial({ courseId = 1, MaterialsData }: Props) {
  const material =
    MaterialsData.find((item) => item.courseId === courseId) ??
    MaterialsData[0];

  if (!material) {
    return notFound();
  }

  const instructorIcon = (
    <Image
      src="/software-engineer.webp"
      alt="software engineer"
      loading="lazy"
      width={5}
      height={6}
      className="w-5 h-5"
    />
  );

  const durationIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className="size-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
    </svg>
  );

  const lessonsIcon = (
    <Image
      src="/books.svg"
      alt="books"
      loading="lazy"
      width={5}
      height={6}
      className="w-5 h-5"
    />
  );

  const enrolledIcon = (
    <Image
      src="/enrolled.svg"
      alt="enrolled"
      loading="lazy"
      width={5}
      height={5}
      className="w-5 h-5"
    />
  );

  const languageIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className="size-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
      />
    </svg>
  );

  const stats = [
    {
      key: "duration",
      icon: durationIcon,
      label: "Duration",
      value: `${material.Duration} Weeks`,
    },
    {
      key: "lessons",
      icon: lessonsIcon,
      label: "Lessons",
      value: String(material.Lessons),
    },
    {
      key: "enrolled",
      icon: enrolledIcon,
      label: "Enrolled",
      value: `${material.Enrolled} Students`,
    },
    {
      key: "language",
      icon: languageIcon,
      label: "Language",
      value: material.Language,
    },
  ];

  return (
    <div className="p-7 my-7 shadow-[0_0_40px_rgba(0,0,0,0.15)]">
      <p className="font-bold text-xl pb-4">Course Material</p>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-30">
        <div className="flex flex-col item-center gap-1">
          
          <div className="md:hidden">

          <MaterialRow 
            icon={instructorIcon}
            label="Instructor"
            value={material.Instructor}
          />
          <Line />
          </div>
          
          <MaterialRow
            icon={stats[0].icon}
            label={stats[0].label}
            value={stats[0].value}
          />

          

          {stats.slice(1).map((stat) => (
            <div key={stat.key}>
              <Line />
              <MaterialRow
                icon={stat.icon}
                label={stat.label}
                value={stat.value}
              />
            </div>
          ))}

          <div className="md:hidden">
            <Line />
          </div>
        </div>

        <div className="hidden md:flex flex-col gap-1 item-center">
          {stats.map((stat, index) => (
            <div key={stat.key}>
              {index > 0 && <Line />}
              <MaterialRow
                icon={stat.icon}
                label={stat.label}
                value={stat.value}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
