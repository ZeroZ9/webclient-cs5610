"use client";

import { Suspense, useEffect, type ReactNode } from "react";
import { useParams, usePathname } from "next/navigation";
import NavigationView from "./navbar/NavigationView";
import FolderFilterView from "./folderFilters/FolderFilterView";
import { loadDummyData } from "./viewModels/shared/loadDummyData";

export default function PazzaLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const { cid } = useParams<{ cid: string }>();
  const pathname = usePathname() ?? "";
  // The folder bar is only part of the Q&A screen, not Manage Class
  const onManage = pathname.startsWith(`/courses/${cid}/pazza/manage`);

  // q&a and manage both need folders and posts, so load them here
  useEffect(() => {
    loadDummyData(cid);
  }, [cid]);

  return (
    <div id="wd-pazza" className="border border-neutral-300 rounded-t-lg">
      {/* Both bars stay pinned at the top together while the content scrolls */}
      <div className="sticky top-0 z-20">
        <NavigationView />
        {!onManage && (
          // FolderFilterView reads the URL's ?folder=, which Next.js wants inside Suspense
          <Suspense fallback={null}>
            <FolderFilterView />
          </Suspense>
        )}
      </div>
      {children}
    </div>
  );
}
