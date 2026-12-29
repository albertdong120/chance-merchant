import ApplicationForm from "./ApplicationForm";
import { listDrafts } from "@/lib/store";

/** The form, with every saved draft (one per college), newest first: it opens the newest. */
export default function Portal() {
  return <ApplicationForm drafts={listDrafts()} />;
}
