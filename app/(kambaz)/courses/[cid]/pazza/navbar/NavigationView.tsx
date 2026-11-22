"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { FaUserCircle } from "react-icons/fa";
import { useCoursesStore } from "../../../../store/coursesStore";
import { useAccountContext } from "../../../../account/AccountContext";
import { isInstructor } from "../../../../store/pazzaTypes";

// Pazza Navigation Bar (PNB): stays at the top of every Pazza screen while scrolling
export default function NavigationView() {
  const { cid } = useParams<{ cid: string }>();
  const pathname = usePathname() ?? "";
  const course = useCoursesStore((state) =>
    state.courses.find((c) => c._id === cid),
  );
  const { currentUser } = useAccountContext();

  const base = `/courses/${cid}/pazza`;
  const tabs = [
    { id: "wd-pazza-tab-qa", label: "Q & A", href: base, show: true },
    {
      id: "wd-pazza-tab-manage",
      label: "Manage Class",
      href: `${base}/manage`,
      show: isInstructor(currentUser?.role),
    },
  ];
  // Manage Class is active on /pazza/manage...; Q&A is active everywhere else in Pazza
  const isActive = (href: string) =>
    href === base
      ? !pathname.startsWith(`${base}/manage`)
      : pathname.startsWith(href);

  return (
    <nav
      id="wd-pazza-navbar"
      className="flex items-center justify-between gap-4 bg-[#9FE2BF] px-4 py-2 rounded-t-lg text-black"
    >
      {/* Left group: logo, course, tabs. Wraps inside itself if space runs out */}
      <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2">
        <span id="wd-pazza-logo" className="text-xl font-semibold lowercase">
          pazza
        </span>

        <span id="wd-pazza-course-name" className="font-semibold">
          {course?.number || course?.name || cid}
        </span>

        <div className="flex gap-4">
          {tabs
            .filter((tab) => tab.show)
            .map((tab) => (
              <Link
                key={tab.id}
                id={tab.id}
                href={tab.href}
                className={`rounded-xl border p-2 text-red-700 no-underline ${
                  isActive(tab.href)
                    ? "border-current font-bold"
                    : "border-transparent opacity-90 hover:opacity-100"
                }`}
              >
                {tab.label}
              </Link>
            ))}
        </div>
      </div>

      {/* Right group: current user, always on the far right */}
      <span
        id="wd-pazza-current-user"
        className="flex shrink-0 items-center gap-2 font-semibold whitespace-nowrap"
      >
        <FaUserCircle className="text-lg" />
        {currentUser
          ? `${currentUser.firstName} ${currentUser.lastName}`
          : "Guest"}
      </span>
    </nav>
  );
}
