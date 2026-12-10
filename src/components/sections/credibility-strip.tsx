import { profile } from "@/data/profile";

const credentials = [
  `${profile.yearsExperience} years of experience`,
  "Full-stack engineering",
  "AWS & cloud infrastructure",
];

export function CredibilityStrip() {
  return (
    <section
      aria-label="Professional highlights"
      className="bg-secondary text-secondary-foreground"
    >
      <ul className="container-page grid gap-4 py-6 text-center text-sm font-semibold sm:grid-cols-3 sm:text-base">
        {credentials.map((credential) => (
          <li key={credential}>{credential}</li>
        ))}
      </ul>
    </section>
  );
}
