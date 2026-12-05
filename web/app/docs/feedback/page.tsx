import { FeedbackForm } from "@/components/site/feedback";
import { Email } from "@/components/site/email";

export const metadata = { title: "Feedback and bug reports" };

export default function Page() {
  return (<>
    <h1>Feedback</h1>
    <p className="lead">Suggest an improvement, report a bug or ask for a component. You can also write to <Email />.</p>
    <div className="mt-8"><FeedbackForm /></div>
  </>);
}
