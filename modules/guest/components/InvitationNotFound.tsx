import Link from "next/link";
import { GuestNotice, noticeButton } from "./GuestNotice";

/** 404 for guest links. */
export function InvitationNotFound() {
  return (
    <GuestNotice
      km="រកមិនឃើញលិខិតអញ្ជើញនេះទេ"
      en="We couldn’t find this invitation."
      bodyKm="តំណនេះប្រហែលជាវាយខុស ឬម្ចាស់កម្មវិធីបានដកវាចេញ។ សូមសួរអ្នកដែលបានផ្ញើវាមក។"
      bodyEn="The link may be mistyped, or the hosts may have taken it down. Please check with the person who sent it."
      action={
        <Link href="/" className={noticeButton}>
          <span lang="km">ទៅទំព័រដើម</span>&nbsp;·&nbsp;<span lang="en">Go to Chongdai</span>
        </Link>
      }
    />
  );
}
