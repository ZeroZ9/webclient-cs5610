"use client";

import { Suspense, type ReactNode } from "react";
import { useParams, usePathname } from "next/navigation";
import PazzaNavBar from "./PazzaNavBar";
import FolderFilters from "./FolderFilters";

export default function PazzaLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const { cid } = useParams<{ cid: string }>();
  const pathname = usePathname() ?? "";
  // The folder bar is only part of the Q&A screen, not Manage Class
  const onManage = pathname.startsWith(`/courses/${cid}/pazza/manage`);

  return (
    <div id="wd-pazza" className="border border-neutral-300 rounded-t-lg">
      {/* Both bars stay pinned at the top together while the content scrolls */}
      <div className="sticky top-0 z-20">
        <PazzaNavBar />
        {!onManage && (
          // FolderFilters reads the URL's ?folder=, which Next.js wants inside Suspense
          <Suspense fallback={null}>
            <FolderFilters />
          </Suspense>
        )}
      </div>
      {children}
    </div>
  );
}
