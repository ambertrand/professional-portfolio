import { Bike, Flag, Medal, Mountain, Plane } from "lucide-react";
import { profile } from "@/data/profile";

const interestIcons = {
  "Former collegiate alpine ski racer": Mountain,
  "Golf enthusiast": Flag,
  "Runner & road cyclist": Bike,
  Marathons: Medal,
  Travel: Plane,
} as const;

export function PersonalInterests() {
  return (
    <section
      aria-labelledby="interests-title"
      className="bg-secondary py-16 md:py-20"
    >
      <div className="container-page text-center">
        <p className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase">
          Beyond the code
        </p>
        <h2 className="text-3xl font-bold" id="interests-title">
          What keeps me curious
        </h2>
        <ul className="mt-7 flex flex-wrap justify-center gap-3">
          {profile.interests.map((interest) => {
            const Icon = interestIcons[interest];

            return (
              <li
                className="border-border bg-card inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium"
                key={interest}
              >
                <Icon aria-hidden="true" className="text-primary size-4" />
                {interest}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
