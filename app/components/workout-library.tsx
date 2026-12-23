import Link from "next/link";
import MuscleGroupSwitcher from "./muscle-group-switcher";
import { workoutPlans, type WorkoutLevelId } from "../workouts";

export default function WorkoutLibrary({
  level,
}: {
  level: WorkoutLevelId;
}) {
  const plan = workoutPlans[level];

  return (
    <main className="workout-page">
      <header className="workout-header">
        <Link aria-label="GymCom home" className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">
            G
          </span>
          <span>GymCom</span>
        </Link>
        <Link className="workout-home-link" href="/">
          <span aria-hidden="true">←</span> All levels
        </Link>
      </header>

      <div className="workout-container">
        <section
          aria-labelledby="workout-title"
          className={`workout-hero workout-hero-${level}`}
        >
          <h1 id="workout-title">{plan.name}</h1>
        </section>

        <div className="workout-groups">
          <MuscleGroupSwitcher groups={plan.groups} level={level} />
        </div>

        <footer className="workout-footer">
          <Link className="footer-brand" href="/">
            GymCom
          </Link>
        </footer>
      </div>
    </main>
  );
}
