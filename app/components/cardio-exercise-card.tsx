import type { CardioExercise } from "../cardio";
import YouTubePlayer from "./youtube-player";

export default function CardioExerciseCard({
  exercise,
}: {
  exercise: CardioExercise;
}) {
  return (
    <article className="exercise-card cardio-exercise-card">
      <h3>{exercise.name}</h3>
      <YouTubePlayer title={exercise.name} videoId={exercise.videoId} />
      <div className="exercise-card-details">
        <p className="exercise-feel">
          <span>ABOUT THIS EXERCISE</span>
          {exercise.description}
        </p>
      </div>
    </article>
  );
}
