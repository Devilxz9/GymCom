import { getYoutubeVideoId } from "../youtube-videos";
import type { Exercise, WorkoutLevelId } from "../workouts";
import YouTubePlayer from "./youtube-player";

function getPrescription(level: WorkoutLevelId, exercise: Exercise) {
  if (exercise.prescription) return exercise.prescription;
  if (level === "beginners") return "3 sets × 10–12 reps";
  if (level === "intermediate") {
    return exercise.isolation
      ? "3–4 sets × 10–15 reps"
      : "3–4 sets × 8–12 reps";
  }

  return exercise.isolation
    ? "4 sets × 12–15 reps"
    : "4 sets × 6–10 reps";
}

export default function ExerciseCard({
  exercise,
  level,
}: {
  exercise: Exercise;
  level: WorkoutLevelId;
}) {
  const videoId = getYoutubeVideoId(exercise.name);

  return (
    <article className="exercise-card">
      <h3>{exercise.name}</h3>
      <YouTubePlayer title={exercise.name} videoId={videoId} />
      <div className="exercise-card-details">
        <div className="exercise-prescription">
          <span>SETS &amp; REPS</span>
          <strong>{getPrescription(level, exercise)}</strong>
        </div>
        <p className="exercise-feel">
          <span>FEEL IT HERE</span>
          {exercise.feel}
        </p>
      </div>
    </article>
  );
}
