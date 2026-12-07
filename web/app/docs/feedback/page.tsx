import { FeedbackForm } from "@/components/site/feedback";
import { Email } from "@/components/site/email";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Feedback and bug reports",
  description: "Send a suggestion or report a bug for DD/UI.",
  path: "/docs/feedback",
});

export default function Page() {
  return (
    <>
      <h1>Feedback</h1>
      <p className="lead">
        Suggest an improvement, report a bug or ask for a component. You can
        also write to <Email />.
      </p>
      <div className="mt-8">
        <FeedbackForm />
      </div>
    </>
  );
}
