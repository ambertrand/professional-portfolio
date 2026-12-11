import { profile } from "@/data/profile";

const credentials = [
  {
    value: `${profile.yearsExperience}+`,
    label: "Years of experience",
  },
  {
    value: "Full stack",
    label: "End-to-end engineering",
  },
  {
    value: "AWS",
    label: "Cloud & infrastructure",
  },
];

export function CredibilityStrip() {
  return (
    <section
      aria-label="Professional highlights"
      className="container-page"
    >
      <ul className="bg-secondary grid gap-5 rounded-xl px-5 py-5 text-center sm:grid-cols-3 sm:gap-4">
        {credentials.map(({ label, value }) => (
          <li key={value}>
            <p className="text-primary text-2xl leading-tight font-bold">
              {value}
            </p>
            <p className="text-muted-foreground mt-1 text-xs">{label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
