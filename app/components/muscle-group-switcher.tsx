"use client";

import { useState } from "react";
import ExerciseCard from "./exercise-card";
import type { MuscleGroup, WorkoutLevelId } from "../workouts";

export default function MuscleGroupSwitcher({
  groups,
  level,
}: {
  groups: MuscleGroup[];
  level: WorkoutLevelId;
}) {
  const [activeGroupId, setActiveGroupId] = useState(groups[0]?.id);
  const activeGroup = groups.find((group) => group.id === activeGroupId);

  if (!activeGroup) {
    return null;
  }

  return (
    <>
      <nav aria-label="Muscle groups" className="muscle-nav">
        {groups.map((group) => (
          <button
            aria-pressed={group.id === activeGroup.id}
            className={
              group.id === activeGroup.id ? "muscle-tab is-active" : "muscle-tab"
            }
            key={group.id}
            onClick={() => setActiveGroupId(group.id)}
            type="button"
          >
            {group.name}
          </button>
        ))}
      </nav>

      <section
        aria-labelledby={`group-title-${activeGroup.id}`}
        className="muscle-section muscle-section-enter"
        key={activeGroup.id}
      >
        <h2 id={`group-title-${activeGroup.id}`}>{activeGroup.name}</h2>
        <div className="exercise-grid">
          {activeGroup.exercises.map((exercise) => (
            <ExerciseCard
              exercise={exercise}
              key={exercise.name}
              level={level}
            />
          ))}
        </div>
      </section>
    </>
  );
}
