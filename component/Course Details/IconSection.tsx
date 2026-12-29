import Image from "next/image";

type Props = {
  onOpenQuestion: () => void;
  onOpenLeaderboard: ()=> void;
}

export default function IconSection({onOpenQuestion, onOpenLeaderboard}: Props) {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (!element) {
      return;
    }

    const stickyPlayer = document.querySelector<HTMLElement>(
      "[data-sticky-player]",
    );
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const offset =
      isMobile && stickyPlayer
        ? stickyPlayer.getBoundingClientRect().height + 8
        : 0;

    const top = element.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="flex gap-5 my-5">
      <button type="button" onClick={() => handleScroll("curriculum")}>
        <Image
          src="/curriculum.svg"
          alt="curriculum"
          width={9}
          height={9}
          className="w-9 h-9 rounded-full p-1 border-1 border-gray-400/80 hover:border-gray-500/30 hover:cursor-pointer"
        />
      </button>

      <button type="button" onClick={() => handleScroll("comment")}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="size-6 w-9 h-9 rounded-full p-1 border-1 border-gray-400/80 hover:border-gray-500/30 hover:cursor-pointer "
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
          />
        </svg>
      </button>

      {/* Question Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="size-6 w-9 h-9 rounded-full p-1 border-1 border-gray-400/80 hover:border-gray-500/30 hover:cursor-pointer"
        onClick={onOpenQuestion}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
        />
      </svg>

      {/* Leaderboard Icon */}
      <Image
        src="/Leaderboard.svg"
        alt="leaderboard"
        width={9}
        height={9}
        className="w-9 h-9 rounded-full p-1 border-1 border-gray-400/80 hover:border-gray-500/30 hover:cursor-pointer"
        onClick={onOpenLeaderboard}
      />
    </div>
  );
}
