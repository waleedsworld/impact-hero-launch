import { useEffect, useState } from "react";
import { TOURNAMENT } from "@/lib/tournament";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const getTimeLeft = (target: number): TimeLeft => {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const Countdown = () => {
  const target = new Date(TOURNAMENT.startDate).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(target));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const started = target - Date.now() <= 0;

  const units: { label: string; value: number }[] = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="bg-secondary py-14 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <p className="mb-2 font-body text-xs font-bold uppercase tracking-[0.3em] text-secondary-foreground/70">
          First Pitch
        </p>
        <h2 className="mb-8 font-headline text-3xl font-black uppercase tracking-tighter text-secondary-foreground md:text-5xl">
          {started ? "The Games Are On" : "Countdown to Game Day"}
        </h2>

        {started ? (
          <p className="font-body text-lg text-secondary-foreground/80">
            {TOURNAMENT.datesLabel} • {TOURNAMENT.location}
          </p>
        ) : (
          <div className="mx-auto flex max-w-2xl items-stretch justify-center gap-3 sm:gap-6">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-1 flex-col items-center bg-primary px-2 py-4 sm:px-6 sm:py-6"
              >
                <span className="font-headline text-3xl font-black tabular-nums text-primary-foreground sm:text-5xl md:text-6xl">
                  {String(unit.value).padStart(2, "0")}
                </span>
                <span className="mt-1 font-body text-[10px] font-bold uppercase tracking-widest text-primary-foreground/70 sm:text-xs">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Countdown;
