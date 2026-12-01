"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import { useParams, usePathname } from "next/navigation";
import NavigationView from "./navbar/NavigationView";
import FolderFilterView from "./folderFilters/FolderFilterView";
import { useAccountContext } from "../../../account/AccountContext";
import { loadPazzaData } from "./viewModels/shared/loadPazzaData";
import { errorMessage } from "./viewModels/shared/errors";

export default function PazzaLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const { cid } = useParams<{ cid: string }>();
  const pathname = usePathname() ?? "";
  // The folder bar is only part of the Q&A screen, not Manage Class
  const onManage = pathname.startsWith(`/courses/${cid}/pazza/manage`);

  const { currentUser } = useAccountContext();
  const userId = currentUser?._id;
  const [loadError, setLoadError] = useState("");

  // q&a and manage both need the data, so load it here.
  // again when the user changes, since private posts depend on who you are
  useEffect(() => {
    if (!userId) return;
    setLoadError("");
    loadPazzaData(cid, currentUser).catch((e) => setLoadError(errorMessage(e)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cid, userId]);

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
      {loadError && (
        <p
          id="wd-pazza-load-error"
          className="m-0 bg-red-50 px-4 py-2 text-sm text-red-700"
        >
          Couldn&apos;t load Pazza: {loadError}
        </p>
      )}
      {children}
    </div>
  );
}
