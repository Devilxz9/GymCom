import Link from "next/link";
import { cardioPlans } from "../cardio";
import type { WorkoutLevelId } from "../workouts";
import CardioExerciseCard from "./cardio-exercise-card";

export default function CardioLibrary({
  level,
}: {
  level: WorkoutLevelId;
}) {
  const plan = cardioPlans[level];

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
          aria-labelledby="cardio-title"
          className="workout-hero cardio-hero"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(40, 44, 48, 0.28) 0%, rgba(248, 246, 241, 0.34) 48%, var(--background) 100%), url("${plan.heroImage}")`,
          }}
        >
          <h1 id="cardio-title">{plan.name} Cardio</h1>
        </section>

        <section
          aria-label={`${plan.name} cardio exercises`}
          className="cardio-content"
        >
          <p className="cardio-focus">{plan.focus}</p>
          <div className="exercise-grid">
            {plan.exercises.map((exercise) => (
              <CardioExerciseCard exercise={exercise} key={exercise.name} />
            ))}
          </div>
        </section>

        <footer className="workout-footer">
          <Link className="footer-brand" href="/">
            GymCom
          </Link>
        </footer>
      </div>
    </main>
  );
}
