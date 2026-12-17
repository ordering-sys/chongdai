"use client";

import { useEffect } from "react";
import { GuestNotice, noticeButton } from "./GuestNotice";

/** Guest link failed to render (app/i/error.tsx). */
export function InvitationError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <GuestNotice
      km="មិនអាចបើកលិខិតអញ្ជើញនេះបានទេ"
      en="This invitation didn’t load."
      bodyKm="សូមពិនិត្យអ៊ីនធឺណិត ហើយព្យាយាមម្ដងទៀត។"
      bodyEn="Please check your connection and try again."
      action={
        <button type="button" onClick={retry} className={noticeButton}>
          <span lang="km">ព្យាយាមម្ដងទៀត</span>&nbsp;·&nbsp;<span lang="en">Try again</span>
        </button>
      }
    />
  );
}
