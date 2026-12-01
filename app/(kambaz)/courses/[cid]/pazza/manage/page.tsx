"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAccountContext } from "../../../../account/AccountContext";
import { isInstructor } from "../../../../store/pazzaTypes";
import ManageClassView from "./ManageClassView";

// manage class, instructors only, everyone else goes back to q&a
export default function ManageClassPage() {
  const { cid } = useParams<{ cid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const allowed = isInstructor(currentUser?.role);

  useEffect(() => {
    if (!allowed) router.replace(`/courses/${cid}/pazza`);
  }, [allowed, cid, router]);

  if (!allowed) return null;
  return <ManageClassView />;
}
