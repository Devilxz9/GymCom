export type WorkoutLevelId = "beginners" | "intermediate" | "advanced";

export type MuscleGroupId =
  | "chest"
  | "back"
  | "legs"
  | "shoulders"
  | "arms-core";

export type Exercise = {
  name: string;
  feel: string;
  isolation?: boolean;
  prescription?: string;
};

export type MuscleGroup = {
  id: MuscleGroupId;
  name: string;
  focus: string;
  cue: string;
  exercises: Exercise[];
};

export type WorkoutPlan = {
  name: string;
  eyebrow: string;
  goal: string;
  volume: string;
  rest: string;
  effort: string;
  groups: MuscleGroup[];
};

export const workoutPlans: Record<WorkoutLevelId, WorkoutPlan> = {
  beginners: {
    name: "Beginner",
    eyebrow: "Foundation & movement patterns",
    goal: "Learn solid movement mechanics, build resilient joints, and get comfortable showing up.",
    volume: "3 sets · 10–12 reps",
    rest: "60–90 sec rest",
    effort: "Leave 2–3 reps in reserve",
    groups: [
      {
        id: "chest",
        name: "Chest",
        focus: "Pressing strength and controlled range of motion.",
        cue: "Keep your shoulder blades gently pinched down and back. Lower each rep for a controlled two-count.",
        exercises: [
          { name: "Flat Barbell Bench Press", feel: "Mid-chest should do most of the work, with shoulders and triceps assisting." },
          { name: "Incline Dumbbell Press", feel: "Feel the effort high on the chest; keep your shoulders relaxed away from your ears." },
          { name: "Machine Chest Press", feel: "The front and middle of your chest should contract as you press the handles forward." },
          { name: "Standard Push-Ups (or Knee Push-Ups)", feel: "Chest, triceps, and the front of your shoulders; use knee push-ups to keep the same control." },
          { name: "Pec Deck / Machine Flyes", feel: "A gentle stretch across the chest, followed by a squeeze through the center." },
        ],
      },
      {
        id: "back",
        name: "Back",
        focus: "Build a strong upper back and learn to pull with control.",
        cue: "Keep your spine neutral and guide your elbows toward your hips instead of yanking with your hands.",
        exercises: [
          { name: "Wide-Grip Lat Pulldowns", feel: "Feel the sides of your back under your armpits pull your elbows down." },
          { name: "Seated Cable Rows", feel: "Squeeze between your shoulder blades while keeping your chest tall." },
          { name: "Single-Arm Dumbbell Rows", feel: "The working-side lat and mid-back should pull your elbow toward your hip." },
          { name: "Assisted Pull-Ups (Machine or Band)", feel: "Feel your lats and upper back draw you upward; keep the assistance high enough for smooth reps." },
          { name: "Hyperextensions (Back Extensions)", feel: "Work through your glutes and hamstrings, with your lower back staying braced and comfortable." },
        ],
      },
      {
        id: "legs",
        name: "Legs",
        focus: "Practice balanced squats, hinges, and steady foot pressure.",
        cue: "Track your knees in line with your toes. Hinge at the hips with a flat, braced back.",
        exercises: [
          { name: "Goblet Squats", feel: "Quads and glutes should share the effort as you stand from a comfortable depth." },
          { name: "Leg Press Machine", feel: "Feel your quads and glutes drive the platform; keep your knees softly unlocked at the top." },
          { name: "Dumbbell Romanian Deadlifts", feel: "A stretch through hamstrings and glutes as your hips move back." },
          { name: "Lying or Seated Leg Curls", feel: "The back of your thighs should curl the pad smoothly without your hips lifting." },
          { name: "Standing Calf Raises", feel: "Feel your calves lengthen at the bottom and lift you onto the balls of your feet." },
        ],
      },
      {
        id: "shoulders",
        name: "Shoulders",
        focus: "Build shoulder strength without borrowing movement from your back.",
        cue: "Brace your core so your lower back does not arch. On lateral raises, lead with your elbows.",
        exercises: [
          { name: "Seated Dumbbell Overhead Press", feel: "Front and side delts press overhead while your core keeps your ribs stacked." },
          { name: "Dumbbell Lateral Raises", feel: "The outside of your shoulders should lift your arms; stop around shoulder height." },
          { name: "Reverse Pec Deck", feel: "Feel the back of your shoulders and upper back open your arms." },
          { name: "Dumbbell Front Raises", feel: "The front of your shoulders lifts the weights without swinging your torso." },
          { name: "Dumbbell Shrugs", feel: "Feel the upper traps lift your shoulders straight up, then lower them slowly." },
        ],
      },
      {
        id: "arms-core",
        name: "Arms & Core",
        focus: "Practice steady arm isolation and learn to brace your midsection.",
        cue: "Keep your elbows close to your sides during curls and pushdowns. Brace without holding your breath.",
        exercises: [
          { name: "Barbell or EZ-Bar Bicep Curls", feel: "The front of your upper arms should curl the bar without your elbows drifting." },
          { name: "Cable Tricep Rope Pushdowns", feel: "Feel the back of your upper arms straighten your elbows; keep shoulders relaxed." },
          { name: "Hammer Curls", feel: "Work through the biceps and outer upper arm while keeping your wrists neutral." },
          { name: "Overhead Dumbbell Tricep Extensions", feel: "Feel a controlled stretch and contraction along the back of your upper arms." },
          { name: "Forearm Planks", feel: "Your abs should brace your torso in one long line; hold 30–45 seconds per set.", prescription: "3 sets × 30–45 sec" },
        ],
      },
    ],
  },
  intermediate: {
    name: "Intermediate",
    eyebrow: "Hypertrophy & progressive overload",
    goal: "Add training volume, build stronger compound lifts, and give every rep a deliberate purpose.",
    volume: "3–4 sets · 8–12 compound / 10–15 isolation reps",
    rest: "90–120 sec compounds · 60 sec isolations",
    effort: "Leave 1–2 reps in reserve",
    groups: [
      {
        id: "chest",
        name: "Chest",
        focus: "Train your chest through multiple angles and controlled stretches.",
        cue: "Keep a natural upper-back arch. Control the stretch at the bottom of dips and flyes.",
        exercises: [
          { name: "Incline Barbell Bench Press", feel: "Emphasize the upper chest while keeping your shoulder blades set on the bench." },
          { name: "Flat Dumbbell Bench Press", feel: "Feel a deep, even contraction through the mid-chest as the dumbbells come together." },
          { name: "Weighted Chest Dips (Forward Lean)", feel: "Lean forward slightly to load the chest; stop at a comfortable shoulder stretch." },
          { name: "High-to-Low Cable Crossovers", feel: "Sweep across the lower chest and squeeze your hands together in front.", isolation: true },
          { name: "Decline Machine Press", feel: "Feel the lower and mid-chest push the handles forward without shrugging." },
        ],
      },
      {
        id: "back",
        name: "Back",
        focus: "Combine heavy pulling with focused back contractions.",
        cue: "Brace tightly before deadlifts. Pause briefly at peak contraction on rows.",
        exercises: [
          { name: "Conventional Barbell Deadlifts", feel: "Drive through your legs and hips; your back should stay braced, not strained." },
          { name: "Weighted or Bodyweight Pull-Ups", feel: "Feel your lats and upper back pull your chest toward the bar with no swinging." },
          { name: "Bent-Over Barbell Rows", feel: "Squeeze the mid-back to draw the bar toward your lower ribs." },
          { name: "Straight-Arm Cable Pulldowns", feel: "The lats along your sides should sweep your straight arms down toward your hips.", isolation: true },
          { name: "Chest-Supported T-Bar Rows", feel: "Feel the mid-back and lats pull your elbows behind you while your chest stays supported." },
        ],
      },
      {
        id: "legs",
        name: "Legs",
        focus: "Build lower-body strength with a mix of compound and single-joint work.",
        cue: "Keep your chest proud and pressure balanced over your mid-foot. Pause at the bottom of calf raises.",
        exercises: [
          { name: "Barbell Back Squats", feel: "Quads and glutes drive you up while your whole foot stays grounded." },
          { name: "Barbell Romanian Deadlifts", feel: "Feel hamstrings lengthen as your hips move back; keep the bar close to your legs." },
          { name: "Bulgarian Split Squats", feel: "The front leg’s quad and glute should do the work; use a stable stance." },
          { name: "Leg Extensions", feel: "Isolate the front of your thighs and pause briefly near the top.", isolation: true },
          { name: "Seated Calf Raises", feel: "Feel the lower calves work through a full stretch and a deliberate squeeze.", isolation: true },
        ],
      },
      {
        id: "shoulders",
        name: "Shoulders",
        focus: "Build strong presses and round out all three shoulder heads.",
        cue: "Squeeze your glutes and abs during standing presses. Pull the rope toward your forehead on face pulls.",
        exercises: [
          { name: "Standing Barbell Overhead Press", feel: "Shoulders press overhead as your glutes and abs keep your torso steady." },
          { name: "Cable Lateral Raises", feel: "Feel the side delts lift your arms smoothly against the cable’s constant pull.", isolation: true },
          { name: "Rope Face Pulls", feel: "Rear delts and upper back pull the rope toward your forehead with elbows wide.", isolation: true },
          { name: "Arnold Presses", feel: "Feel the front and side delts guide the rotating press without arching your back." },
          { name: "Barbell Shrugs", feel: "Upper traps lift the shoulders vertically; avoid rolling them forward or back.", isolation: true },
        ],
      },
      {
        id: "arms-core",
        name: "Arms & Core",
        focus: "Add targeted arm volume and build stronger, more controlled trunk flexion.",
        cue: "Keep wrists straight on skull crushers. Avoid hip momentum on hanging raises.",
        exercises: [
          { name: "Incline Dumbbell Curls", feel: "Feel a lengthened bicep stretch at the bottom, then curl without moving your shoulders.", isolation: true },
          { name: "EZ-Bar Skull Crushers", feel: "The triceps straighten your elbows while your upper arms stay steady.", isolation: true },
          { name: "Preacher Curls", feel: "Isolate the biceps through a smooth curl; do not bounce out of the bottom.", isolation: true },
          { name: "Close-Grip Bench Press", feel: "Triceps help drive the press while your wrists stay stacked over your elbows." },
          { name: "Hanging Knee or Leg Raises", feel: "Draw your pelvis upward with your abs; keep the swing out of the movement.", isolation: true },
        ],
      },
    ],
  },
  advanced: {
    name: "Advanced",
    eyebrow: "High intensity & specialization",
    goal: "Build mechanical tension, target weak points from fresh angles, and manage fatigue with intent.",
    volume: "4 sets · 6–10 heavy / 12–15 isolation reps",
    rest: "2–3 min heavy compounds · 60–90 sec isolations",
    effort: "0–1 reps in reserve · final isolation set to failure",
    groups: [
      {
        id: "chest",
        name: "Chest",
        focus: "Use challenging angles and pauses to build tension through the full range.",
        cue: "Pause for a full second on the chest without bouncing. Keep the lowering phase slow and controlled.",
        exercises: [
          { name: "Paused Barbell Bench Press", feel: "Build tension through the mid-chest, pausing softly on the chest without relaxing." },
          { name: "30° Incline Dumbbell Press", feel: "Emphasize the upper chest through a deep, controlled dumbbell stretch." },
          { name: "Weighted Ring or Bar Dips", feel: "Lean into the chest and keep the bottom position controlled and pain-free." },
          { name: "Low-to-High Cable Flyes", feel: "Sweep upward across the chest and finish with a firm upper-chest squeeze.", isolation: true },
          { name: "Guillotine Press (Smith Machine) or Svendsen Press", feel: "Keep the load light and controlled; feel the chest work without forcing shoulder range." },
        ],
      },
      {
        id: "back",
        name: "Back",
        focus: "Build high-force pulls while keeping every rep strict and repeatable.",
        cue: "Reset each Pendlay row rep from the floor. Brace before every heavy pull and keep your spine neutral.",
        exercises: [
          { name: "Deficit Deadlifts or Rack Pulls", feel: "Drive through legs and hips with a braced trunk; choose a range you can control." },
          { name: "Heavy Weighted Chin-Ups", feel: "Feel lats and biceps pull your chest toward the bar without kicking or swinging." },
          { name: "Pendlay Rows", feel: "Pull explosively with the mid-back, then reset the bar fully on the floor each rep." },
          { name: "Meadow Rows", feel: "Feel the working-side lat and mid-back pull your elbow toward your hip." },
          { name: "Seal Rows or Heavy Cable Pullovers", feel: "Seal rows target the mid-back; pullovers target the lats—keep both smooth and strict." },
        ],
      },
      {
        id: "legs",
        name: "Legs",
        focus: "Train quads and posterior chain through deep, controlled positions.",
        cue: "Stay upright on front or hack squats. Control the full descent on Nordic curls.",
        exercises: [
          { name: "High-Bar Back or Front Squats", feel: "Keep your whole foot planted as quads and glutes drive you out of the bottom." },
          { name: "Stiff-Legged Deadlifts", feel: "Feel a strong hamstring stretch while your back remains neutral and the bar stays close." },
          { name: "Deep Hack Squats", feel: "Emphasize the quads through a deep range you can control without your hips lifting." },
          { name: "Walking Dumbbell Lunges", feel: "Front-leg glute and quad power each step; keep the stride balanced and steady." },
          { name: "Nordic Hamstring Curls", feel: "Feel the hamstrings control your slow descent; use assistance to keep every rep controlled." },
          { name: "Donkey Calf Raises", feel: "Feel your calves stretch at the bottom, then raise your heels through a full ankle range.", isolation: true },
        ],
      },
      {
        id: "shoulders",
        name: "Shoulders",
        focus: "Specialize shoulder strength while keeping cable tension deliberate.",
        cue: "Keep cable tension constant by stopping just short of resting the weight stack at the bottom.",
        exercises: [
          { name: "Seated Barbell Overhead Press (Pins)", feel: "Drive through the shoulders from a dead stop while keeping ribs stacked over hips." },
          { name: "Leaning Single-Arm Cable Lateral Raises", feel: "Feel the side delt lift against steady cable tension; avoid shrugging.", isolation: true },
          { name: "Bent-Over Dumbbell Rear Delt Flyes", feel: "Rear delts open your arms while your torso stays hinged and still.", isolation: true },
          { name: "Wide-Grip Upright Rows", feel: "Upper traps and side delts guide the elbows up; use a comfortable, controlled range.", isolation: true },
          { name: "Behind-the-Back Cable Lateral Raises", feel: "Keep tension on the side delt through the bottom; do not let the stack rest.", isolation: true },
        ],
      },
      {
        id: "arms-core",
        name: "Arms & Core",
        focus: "Target arm weak points and keep trunk work strict under fatigue.",
        cue: "Keep upper arms behind your torso on Bayesian curls to load the biceps in a stretched position.",
        exercises: [
          { name: "Bayesian Cable Curls (Behind the Body)", feel: "Feel a deep bicep stretch with your arm slightly behind your body; avoid shoulder drift.", isolation: true },
          { name: "Weighted Tricep Dips", feel: "Triceps extend the elbows to press you up; keep the shoulder position controlled." },
          { name: "Spider Curls", feel: "Isolate the biceps at the top without swinging or letting your elbows travel.", isolation: true },
          { name: "Single-Arm Cross-Body Cable Tricep Extensions", feel: "Feel the working tricep straighten your arm across your body with the shoulder still.", isolation: true },
          { name: "Ab Wheel Rollouts", feel: "Brace your abs to resist arching as you extend; shorten the range if your lower back dips.", isolation: true },
          { name: "Cable Woodchoppers", feel: "Rotate through your trunk and obliques while keeping your hips controlled.", isolation: true },
        ],
      },
    ],
  },
};
