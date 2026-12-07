export const CONTACT = "devdynamoltd@gmail.com";
export function Email() {
  return (
    <a
      href={`mailto:${CONTACT}`}
      className="underline [overflow-wrap:anywhere]"
    >
      {CONTACT}
    </a>
  );
}
