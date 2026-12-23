import type { WorkoutLevelId } from "./workouts";

export type CardioExercise = {
  name: string;
  description: string;
  videoId: string;
};

export type CardioPlan = {
  name: string;
  focus: string;
  heroImage: string;
  exercises: CardioExercise[];
};

export const cardioPlans: Record<WorkoutLevelId, CardioPlan> = {
  beginners: {
    name: "Beginner",
    focus:
      "Equipment-free cardio that builds stamina and can support weight management when practiced consistently.",
    heroImage:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1800&q=85",
    exercises: [
      {
        name: "Shadow Boxing Intervals",
        description:
          "Use simple punch combinations and light footwork in intervals; slow down or pause as needed.",
        videoId: "Q7VZf-2SwA0",
      },
      {
        name: "Alternating Reverse Lunge to Knee Drive",
        description:
          "Step back into a comfortable lunge, then drive that knee forward as you stand. Use a smaller range to start.",
        videoId: "PyvB_cpVRLI",
      },
      {
        name: "Standing Knee Drives",
        description:
          "Alternate controlled knee lifts with an upright posture and steady breathing.",
        videoId: "z-npwxjp144",
      },
      {
        name: "Bodyweight Squat to Toe Reach",
        description:
          "Squat only as low as comfortable, then stand and reach across toward the opposite foot.",
        videoId: "Y_1GiKHzXcU",
      },
      {
        name: "Step-Back Burpees (No Jump)",
        description:
          "Step your feet back one at a time, then return to standing and reach overhead. Skip the jump and move at your own pace.",
        videoId: "4bkOIruGAho",
      },
    ],
  },
  intermediate: {
    name: "Intermediate",
    focus: "Raise the pace with resistance, intervals, and dynamic conditioning.",
    heroImage:
      "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=1800&q=85",
    exercises: [
      {
        name: "StairMaster (Step Mill)",
        description:
          "Climb at a steady, moderate speed to build leg endurance and cardiovascular stamina.",
        videoId: "xvALAh67UOQ",
      },
      {
        name: "Treadmill Jogging / Tempo Runs",
        description:
          "Run at a sustained, challenging pace to develop speed and endurance.",
        videoId: "m3qpVdtLesE",
      },
      {
        name: "Rowing Machine (500m Repeats)",
        description:
          "Row hard for 500 meters, recover briefly, and repeat at a controlled effort.",
        videoId: "CN3UznuKzoc",
      },
      {
        name: "Kettlebell Swings",
        description:
          "Use a hip hinge and powerful hip drive for a full-body cardio challenge.",
        videoId: "PO343opm22o",
      },
      {
        name: "Battle Ropes (Alternating Waves)",
        description:
          "Hold a half-squat and alternate your arms quickly to keep the ropes moving.",
        videoId: "Ye2z077e9ec",
      },
    ],
  },
  advanced: {
    name: "Advanced",
    focus: "High-intensity intervals and explosive gym conditioning.",
    heroImage:
      "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1800&q=85",
    exercises: [
      {
        name: "Assault Bike / Air Bike Sprints",
        description:
          "Sprint on the fan bike, pushing and pulling with your arms and legs against the resistance.",
        videoId: "PHReR7tC_tw",
      },
      {
        name: "Treadmill HIIT Sprints",
        description:
          "Alternate short, fast treadmill sprints with recovery intervals.",
        videoId: "fYuEW2VWhvw",
      },
      {
        name: "Sled Pushes (Prowler)",
        description:
          "Load the sled appropriately and drive it across the turf with controlled, powerful steps.",
        videoId: "QwscR2BhdEg",
      },
      {
        name: "Plyo Box Jumps",
        description:
          "Jump onto a stable box with a controlled landing, then step down between reps.",
        videoId: "QA2trQuzuQ4",
      },
      {
        name: "SkiErg Intervals",
        description:
          "Pull the overhead cables down in strong, full-body strokes for timed intervals.",
        videoId: "iy97I6PhSco",
      },
    ],
  },
};
