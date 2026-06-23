import { useState, useEffect, useRef } from "react";

const C = {
  bg: "#0F0F1A", surface: "#1A1A2E", card: "#22223B",
  coral: "#FF6B6B", mint: "#A8E6CF", lavender: "#C9B8FF",
  gold: "#FFD93D", white: "#F8F4FF", muted: "#8B8BA7", border: "#2E2E4A",
  oura: "#B8A9FF", watch: "#30D158", peach: "#FFB997",
};

// ─── EXERCISE LIBRARY (form cues + muscle groups for AI coach) ────────────────
const EXERCISE_INFO = {
  "Romanian Deadlift": {
    aka: "RDL",
    muscles: "Hamstrings, glutes, lower back",
    setup: "Stand hip-width, dumbbells in front of thighs, soft bend in knees.",
    steps: ["Push hips back like you're closing a car door with your butt", "Lower DBs along your legs — they should almost graze your shins", "Feel the stretch deep in your hamstrings at the bottom", "Drive hips forward to stand — squeeze glutes at top"],
    watchFor: "Don't round your lower back. Keep chest tall and core braced throughout.",
    tip: "If you feel it more in your lower back than hamstrings, you're not hinging enough at the hip.",
  },
  "Goblet Squat": {
    muscles: "Quads, glutes, core",
    setup: "Hold one DB vertically at chest, feet shoulder-width, toes slightly out.",
    steps: ["Brace your core like you're about to take a punch", "Sit straight down between your heels — elbows track inside knees", "Drive through your whole foot to stand", "Pause at the top, squeeze glutes"],
    watchFor: "Knees caving inward is the most common mistake. Push them out actively.",
    tip: "The goblet position forces you upright. Use that — let the weight teach you the pattern.",
  },
  "Push-Up": {
    muscles: "Chest, triceps, shoulders, core",
    setup: "Hands slightly wider than shoulders, body in one straight line from head to heels.",
    steps: ["Lower with control — chest touches or nearly touches the floor", "Elbows track at roughly 45° from your body, not flared wide", "Press the floor away to full extension", "Squeeze through your chest at the top"],
    watchFor: "Hips sagging or piking up breaks the core connection. Squeeze your glutes.",
    tip: "Try slow negatives — 3 seconds down, explosive up. Builds strength fast.",
  },
  "Bent-Over Row": {
    muscles: "Lats, rhomboids, rear delts, biceps",
    setup: "Hinge at hips to ~45°, core braced, DBs hanging straight down.",
    steps: ["Drive elbows straight back — think of putting them in your back pockets", "Squeeze shoulder blades together at the top", "Lower with control — don't just drop the weight", "Keep your torso still the whole time"],
    watchFor: "Don't let your back round or your hips rise to pull the weight up.",
    tip: "Lead with your elbows, not your hands. That one cue changes everything.",
  },
  "Dumbbell Thruster": {
    muscles: "Full body — quads, glutes, shoulders, triceps",
    setup: "DBs at shoulders, feet hip-width, elbows slightly forward.",
    steps: ["Squat down to parallel or below — stay controlled", "Drive up explosively — use that momentum", "As you reach the top of your squat, press DBs overhead", "Lock out arms fully, then lower back to shoulders on the way down"],
    watchFor: "Don't pause between the squat and press — it should be one fluid power move.",
    tip: "The harder you drive out of the squat, the easier the press. Your legs are doing most of the work.",
  },
  "Hip Thrust": {
    muscles: "Glutes (primary), hamstrings",
    setup: "Upper back against a bench or couch edge, DB across hips, feet flat, knees bent.",
    steps: ["Lower hips toward the floor — don't let them touch", "Drive through your heels to push hips up", "Squeeze hard at the top — full hip extension", "Hold 1 second at top, lower with control"],
    watchFor: "Chin tuck slightly so your neck stays neutral. Don't hyperextend your lower back.",
    tip: "The squeeze at the top is where the work happens. Don't rush through it.",
  },
  "Renegade Row": {
    muscles: "Lats, core (anti-rotation), shoulders",
    setup: "High plank position, each hand on a dumbbell, feet wide for stability.",
    steps: ["Keep hips completely level — this is an anti-rotation exercise", "Row one DB to your hip, elbow close to your side", "Lower with control before switching sides", "Breathe — don't hold your breath during the hold"],
    watchFor: "If your hips are rotating or dropping, your feet are too close or the weight is too heavy.",
    tip: "Widen your stance — every inch helps your stability here.",
  },
  "Mountain Climbers": {
    muscles: "Core, hip flexors, shoulders (stabilizer)",
    setup: "High plank, wrists under shoulders, body straight.",
    steps: ["Drive one knee toward chest — fast but controlled", "Return fully before driving the other knee", "Keep hips level throughout — don't let them bounce", "Breathe rhythmically — exhale each time a knee drives in"],
    watchFor: "Hips rising is the #1 form break. Keep them in line with shoulders and heels.",
    tip: "Slow them down by 30% and you'll feel your core working twice as hard.",
  },
  "Lateral Raise": {
    muscles: "Medial deltoids (side shoulders)",
    setup: "Slight bend in elbows, DBs at sides, soft bend in knees.",
    steps: ["Raise arms out to sides — lead with your pinkies, not your thumbs", "Stop at shoulder height — going higher recruits your traps instead", "Lower with a slow 3-count", "Don't swing — momentum kills the stimulus"],
    watchFor: "Shrugging your shoulders as you lift. Keep them down and back.",
    tip: "Lighter weight with strict form builds rounder shoulders faster than heavy and sloppy.",
  },
  "Plank Shoulder Taps": {
    muscles: "Core (anti-rotation), shoulders, glutes",
    setup: "High plank, hands under shoulders, feet hip-width.",
    steps: ["Tap one shoulder with the opposite hand", "Resist the urge to rotate — hips stay completely still", "Replace hand, then tap the other side", "Slow is harder than fast here"],
    watchFor: "Hip rocking side to side means your feet are too close. Widen your base.",
    tip: "Exhale as you tap. It tightens your core automatically.",
  },
  "Glute Bridge Pulses": {
    muscles: "Glutes, hamstrings",
    setup: "On your back, knees bent, feet flat, arms at sides.",
    steps: ["Drive hips up to full extension — squeeze hard", "From the top, pulse just a few inches up and down", "Stay high — don't drop hips between pulses", "Feel the burn build — that's the point"],
    watchFor: "Make sure your lower back isn't doing the work. Drive through your heels.",
    tip: "Add a dumbbell across your hips to progress this one fast.",
  },
  "Dead Bug": {
    muscles: "Deep core, transverse abdominis",
    setup: "On your back, arms straight up, knees at 90° in the air.",
    steps: ["Lower opposite arm and leg toward the floor simultaneously", "Keep your lower back PRESSED into the mat the entire time", "Return to start, then switch sides", "Breathe out as you lower — this is key"],
    watchFor: "If your lower back arches off the floor, you've gone too far. Reduce the range.",
    tip: "This looks easy and isn't. Slow down and feel your deep core fighting to stay stable.",
  },
};

// ─── WORKOUT TYPES ────────────────────────────────────────────────────────────
const WORKOUT_TYPES = {
  Flow:      { color: "#A8E6CF", emoji: "🌊", desc: "Rhythmic & restorative",  rpe: "5–6",  tagline: "Move like water.",  minReadiness: 0  },
  Build:     { color: "#C9B8FF", emoji: "🏗️", desc: "Progressive strength",    rpe: "6–7",  tagline: "Stack the gains.",  minReadiness: 55 },
  Ignite:    { color: "#FF6B6B", emoji: "🔥", desc: "High-intensity burner",    rpe: "7–8",  tagline: "Light it up.",      minReadiness: 65 },
  Challenge: { color: "#FFD93D", emoji: "⚡", desc: "Push your limits",         rpe: "8–9",  tagline: "Dare yourself.",    minReadiness: 75 },
  Athlete:   { color: "#FF9F7F", emoji: "🏆", desc: "Elite performance",        rpe: "9–10", tagline: "No excuses.",       minReadiness: 85 },
};

// ─── AB FINISHERS (tailored per workout type) ─────────────────────────────────
const AB_FINISHERS = {
  Flow: {
    name: "Core Restore (2 min)",
    moves: [
      { name: "Dead Bug", secs: 40, cue: "Lower back glued to the floor. Breathe out as you extend." },
      { name: "Rest", secs: 10, cue: "Breathe." },
      { name: "Glute Bridge + Hold", secs: 40, cue: "Drive up, squeeze, hold for 2 seconds at the top." },
      { name: "Rest", secs: 10, cue: "Last one." },
      { name: "Hollow Hold — to failure", secs: 999, cue: "Arms overhead, lower back down. Hold until you can't. That's your number to beat." },
    ],
  },
  Build: {
    name: "Strength Core (2.5 min)",
    moves: [
      { name: "Plank Hold", secs: 45, cue: "Squeeze everything — glutes, quads, core. Don't sag." },
      { name: "Rest", secs: 10, cue: "Breathe." },
      { name: "Dead Bug", secs: 45, cue: "Opposite arm and leg. Lower back stays pinned." },
      { name: "Rest", secs: 10, cue: "Last one." },
      { name: "Wall Sit — to failure", secs: 999, cue: "90 degrees. Hands off thighs. Hold until failure. Log your time." },
    ],
  },
  Ignite: {
    name: "Core Burnout (2 min)",
    moves: [
      { name: "Bicycle Crunches", secs: 40, cue: "Slow the rotation. Elbow to opposite knee, don't rush." },
      { name: "Rest", secs: 10, cue: "Almost there." },
      { name: "Mountain Climbers", secs: 40, cue: "Fast as you can. Drive those knees." },
      { name: "Rest", secs: 10, cue: "Last one." },
      { name: "Plank — to failure", secs: 999, cue: "Forearms down. Hold. Don't let those hips drop. Go until you break." },
    ],
  },
  Challenge: {
    name: "Hard Core (3 min)",
    moves: [
      { name: "V-Ups", secs: 40, cue: "Meet in the middle. Lower with control — don't crash." },
      { name: "Rest", secs: 10, cue: "Breathe." },
      { name: "Hollow Hold", secs: 40, cue: "Arms overhead, legs low. Lower back DOWN." },
      { name: "Rest", secs: 10, cue: "Two more." },
      { name: "Bicycle Crunches", secs: 40, cue: "Full rotation every rep. Make it count." },
      { name: "Rest", secs: 10, cue: "Last one." },
      { name: "Wall Sit — to failure", secs: 999, cue: "Thighs parallel. Back flat. Hold until failure. Beat your last score." },
    ],
  },
  Athlete: {
    name: "Athlete Core (3 min)",
    moves: [
      { name: "V-Ups", secs: 45, cue: "Explosive up, controlled down. Full range." },
      { name: "Rest", secs: 10, cue: "Keep moving." },
      { name: "Mountain Climbers", secs: 45, cue: "Sprint pace. Hips level, don't let them bounce." },
      { name: "Rest", secs: 10, cue: "Two more." },
      { name: "Hollow Hold", secs: 45, cue: "Arms long, legs low. This is the hardest 45 seconds of your day." },
      { name: "Rest", secs: 10, cue: "Last one." },
      { name: "Plank — to failure", secs: 999, cue: "Forearms. Squeeze. Go until complete failure. Log it. Beat it next week." },
    ],
  },
};

// ─── TIMED COOLDOWNS (tailored per workout type) ──────────────────────────────
const COOLDOWNS = {
  Flow: [
    { move: "Figure-4 Stretch", secs: 45, cue: "Right side — flex foot, breathe into the hip." },
    { move: "Figure-4 Stretch", secs: 45, cue: "Left side now." },
    { move: "Chest Opener on Mat", secs: 30, cue: "Arms out wide, let gravity do the work." },
    { move: "Seated Forward Fold", secs: 60, cue: "Walk fingertips forward. Don't force it — breathe into it." },
    { move: "Supine Spinal Twist", secs: 30, cue: "Right knee across. Shoulders stay flat." },
    { move: "Supine Spinal Twist", secs: 30, cue: "Left side. You earned this." },
  ],
  Build: [
    { move: "Thread the Needle", secs: 45, cue: "Right arm under — feel the thoracic rotation." },
    { move: "Thread the Needle", secs: 45, cue: "Left side." },
    { move: "Pigeon Pose", secs: 60, cue: "Right side. Sink into it. This is your reward." },
    { move: "Pigeon Pose", secs: 60, cue: "Left side." },
    { move: "Lat Stretch at Wall", secs: 30, cue: "Both sides — hips back, arms straight." },
    { move: "Child's Pose", secs: 60, cue: "Arms long, forehead down. Just breathe." },
  ],
  Ignite: [
    { move: "Standing Quad Stretch", secs: 30, cue: "Right leg. Hand on wall if needed." },
    { move: "Standing Quad Stretch", secs: 30, cue: "Left leg." },
    { move: "Hip Flexor Lunge Stretch", secs: 45, cue: "Right side — back knee down, drive hips forward." },
    { move: "Hip Flexor Lunge Stretch", secs: 45, cue: "Left side." },
    { move: "Doorframe Chest Stretch", secs: 30, cue: "Elbows at 90°, lean in gently." },
    { move: "Seated Hamstring Fold", secs: 60, cue: "Legs long, reach forward. Let the back of the legs open up." },
  ],
  Challenge: [
    { move: "Lying Glute Stretch", secs: 45, cue: "Right side — pull knee toward opposite shoulder." },
    { move: "Lying Glute Stretch", secs: 45, cue: "Left side." },
    { move: "Cobra Pose", secs: 30, cue: "Press through palms, lift chest. Three rounds." },
    { move: "Cross-Body Shoulder Stretch", secs: 30, cue: "Right arm across. Press with the opposite forearm." },
    { move: "Cross-Body Shoulder Stretch", secs: 30, cue: "Left side." },
    { move: "Legs Up the Wall", secs: 120, cue: "Feet up, arms out. You just challenged yourself. Rest." },
  ],
  Athlete: [
    { move: "Hip Flexor Lunge + Reach", secs: 60, cue: "Right side — back knee down, reach arm overhead." },
    { move: "Hip Flexor Lunge + Reach", secs: 60, cue: "Left side." },
    { move: "Chest + Bicep Wall Stretch", secs: 30, cue: "Right side — arm at 90°, rotate away." },
    { move: "Chest + Bicep Wall Stretch", secs: 30, cue: "Left side." },
    { move: "Seated 90/90 Hip Rotation", secs: 60, cue: "Both sides. Let the hips open fully." },
    { move: "Savasana", secs: 120, cue: "Lie flat. Close your eyes. You went all in today. Rest now." },
  ],
};

const WORKOUTS = {
  Flow: {
    time: "25 min", equipment: ["Mat", "Light DBs (5–10 lb)"],
    format: "3 circuits × 4 moves, 40s on / 15s off",
    warmup: [{ move: "Hip Circles", secs: 45, cue: "Big slow circles — loosen the hips." },{ move: "Cat-Cow Flow", secs: 45, cue: "Inhale to arch, exhale to round. Move with your breath." },{ move: "World's Greatest Stretch", secs: 45, cue: "Step wide, elbow to floor. Take your time." },{ move: "Arm Swings + Torso Twist", secs: 45, cue: "Let the arms swing loose. Wake up the shoulders." }],
    circuits: [
      { name: "Circuit 1 — Ground & Center", moves: [
        { name: "Romanian Deadlift", reps: "40s", cue: "Hinge deep, feel the hamstrings lengthen" },
        { name: "Alternating Reverse Lunge", reps: "40s", cue: "Keep torso upright, core braced" },
        { name: "Dumbbell Row to Rotation", reps: "40s", cue: "Drive elbow back, open chest on twist" },
        { name: "Dead Bug", reps: "40s", cue: "Low back pressed to floor the whole time" },
      ]},
      { name: "Circuit 2 — Flow State", moves: [
        { name: "Sumo Squat + Curl", reps: "40s", cue: "Wide stance, toes out 45°, curl at bottom" },
        { name: "Push-Up to Child's Pose", reps: "40s", cue: "Take your time — make it deliberate" },
        { name: "Single-Leg Hip Hinge", reps: "40s ea", cue: "Slight bend in standing knee, reach fingertips" },
        { name: "Plank Shoulder Taps", reps: "40s", cue: "Hips level, tap slow and controlled" },
      ]},
      { name: "Circuit 3 — Restore & Finish", moves: [
        { name: "Glute Bridge Pulses", reps: "40s", cue: "Squeeze at top, don't let hips drop" },
        { name: "Lateral Band Walk (or Squat)", reps: "40s", cue: "Stay low, don't let knees cave" },
        { name: "Tricep Overhead Extension", reps: "40s", cue: "Elbows close to ears, controlled descent" },
        { name: "Bear Hold (isometric)", reps: "40s", cue: "Knees 1 inch off floor, breathe steady" },
      ]},
    ],
    finisher: { name: "1-Min Flow Finisher", desc: "Max reps alternating: Inchworm + Push-Up / Squat Jump (low impact: squat pulse)" },
    cooldown: COOLDOWNS.Flow,
  },
  Ignite: {
    time: "28 min", equipment: ["Mat", "Medium DBs (10–15 lb)", "Timer"],
    format: "AMRAP × 2 rounds + tabata finisher",
    warmup: [{ move: "High Knees (march → run)", secs: 60, cue: "Start marching, build to a run." },{ move: "Lateral Shuffle", secs: 45, cue: "Low and fast — stay athletic." },{ move: "Arm Circles + Hip Swings", secs: 45, cue: "Full circles, front and back." },{ move: "Inchworm to Push-Up Position", secs: 45, cue: "Walk out slow, feel the hamstrings." }],
    circuits: [
      { name: "Circuit 1 — AMRAP 6 min", moves: [
        { name: "Squat Jump (or Pulse)", reps: "10", cue: "Land soft, drive through heels" },
        { name: "Push-Up", reps: "8", cue: "Full range — chest to mat" },
        { name: "Dumbbell Swing", reps: "12", cue: "Power from the hips, not arms" },
        { name: "Mountain Climbers", reps: "20 total", cue: "Drive knees toward chest fast" },
      ]},
      { name: "Circuit 2 — AMRAP 6 min", moves: [
        { name: "Reverse Lunge + Knee Drive", reps: "10 ea", cue: "Explode that knee up, balance check" },
        { name: "Renegade Row", reps: "8 ea", cue: "No hip rotation, brace hard" },
        { name: "Burpee (or Step-Back)", reps: "6", cue: "Move fast, stay in control" },
        { name: "Bicycle Crunch", reps: "20 total", cue: "Slow the rotation, don't rush" },
      ]},
      { name: "Circuit 3 — AMRAP 5 min", moves: [
        { name: "Split Squat (static)", reps: "12 ea", cue: "Back knee grazes floor, front knee tracks toe" },
        { name: "Arnold Press", reps: "10", cue: "Full rotation, control on the way down" },
        { name: "Hip Thrust", reps: "15", cue: "Drive through heels, full hip extension" },
        { name: "Plank to Downdog", reps: "10", cue: "Push hips high, pedal the feet" },
      ]},
    ],
    finisher: { name: "Tabata Finisher (4 min)", desc: "20s on / 10s off × 8 rounds: Squat Jumps + Push-Ups (alternating)" },
    cooldown: COOLDOWNS.Ignite,
  },
  Build: {
    time: "30 min", equipment: ["Dumbbells (varied)", "Mat", "Resistance Band"],
    format: "4 supersets × 3 sets, 45s on / 15s off",
    warmup: [{ move: "Bodyweight Squat Pulses", secs: 45, cue: "Stay low, small pulses. Wake up the quads." },{ move: "Banded Glute Bridges", secs: 45, cue: "Drive through heels, squeeze at top." },{ move: "Wall Angels", secs: 45, cue: "Back flat to wall the whole time." },{ move: "Hip 90/90 Flow", secs: 60, cue: "Both sides — let the hips open." }],
    circuits: [
      { name: "Superset A — Lower Body Power", moves: [
        { name: "Goblet Squat", reps: "45s", cue: "Elbows inside knees at bottom, chest tall" },
        { name: "Banded Lateral Lunge", reps: "45s", cue: "Sit into the hip, keep far heel down" },
        { name: "Rest", reps: "30s", cue: "" },
      ]},
      { name: "Superset B — Upper Pull", moves: [
        { name: "Bent-Over Row", reps: "45s", cue: "Retract the shoulder blades at top" },
        { name: "Face Pull with Band", reps: "45s", cue: "Pull to forehead, thumbs back" },
        { name: "Rest", reps: "30s", cue: "" },
      ]},
      { name: "Superset C — Upper Push", moves: [
        { name: "Dumbbell Floor Press", reps: "45s", cue: "Pause at chest, explosive press up" },
        { name: "Lateral Raise", reps: "45s", cue: "Slight bend in elbow, lead with pinky" },
        { name: "Rest", reps: "30s", cue: "" },
      ]},
      { name: "Superset D — Core & Stability", moves: [
        { name: "Pallof Press (Band)", reps: "45s", cue: "Resist rotation — anti-rotation move" },
        { name: "Dead Bug", reps: "45s", cue: "Lower back on floor, opposite arm + leg" },
        { name: "Rest", reps: "30s", cue: "" },
      ]},
    ],
    finisher: { name: "Burnout Round", desc: "100 Banded Glute Kickbacks (50 each leg) — go slow, feel every rep" },
    cooldown: COOLDOWNS.Build,
  },
  Challenge: {
    time: "28 min", equipment: ["Heavy DBs (15–25 lb)", "Mat", "Step/Box optional"],
    format: "Ladder intervals + strength clusters",
    warmup: [{ move: "Jump Rope (or Simulation)", secs: 60, cue: "Light on your feet. Get the heart rate up." },{ move: "Leg Swings Front/Back", secs: 45, cue: "Hold wall, swing freely. Both legs." },{ move: "Spiderman Lunge + Reach", secs: 45, cue: "Step wide, reach overhead. Open it all up." },{ move: "Shoulder Rolls + Wrist Prep", secs: 30, cue: "Circles both directions. Protect those joints." }],
    circuits: [
      { name: "Ladder 1 — 2/4/6/8 ascending", moves: [
        { name: "Dumbbell Thruster", reps: "ladder", cue: "Squat to overhead — one fluid movement" },
        { name: "Push-Up", reps: "ladder", cue: "Wide, standard, or diamond — your call" },
        { name: "Weighted Step-Up", reps: "ladder", cue: "Drive through the heel on top foot" },
        { name: "Mountain Climbers", reps: "ladder", cue: "Meet in the middle, lower with control" },
      ]},
      { name: "Strength Cluster — 3 × 5 heavy", moves: [
        { name: "Romanian Deadlift", reps: "5 heavy", cue: "Load the hips, DB close to body" },
        { name: "Renegade Row", reps: "5 each", cue: "Brace the off-side — no lean" },
      ]},
      { name: "Ladder 2 — 8/6/4/2 descending", moves: [
        { name: "Squat Jump (or Pulse)", reps: "ladder", cue: "Rest = time to reset. Go hard." },
        { name: "Dumbbell Thruster", reps: "ladder", cue: "Hip hinge to overhead — use momentum" },
        { name: "Lateral Bound (or Side Step)", reps: "ladder", cue: "Soft landing, balance each rep" },
        { name: "Mountain Climbers", reps: "ladder", cue: "Feet together, fingertips to toes" },
      ]},
    ],
    finisher: { name: "Max Effort (90 sec)", desc: "As many Dumbbell Thrusters as possible. Log it. Beat it next week." },
    cooldown: COOLDOWNS.Challenge,
  },
  Athlete: {
    time: "30 min", equipment: ["Heavy DBs", "Mat", "Box or Step", "Jump Rope"],
    format: "Power blocks + EMOMs",
    warmup: [{ move: "Jump Rope / High Knees", secs: 90, cue: "Full speed. Get warm fast." },{ move: "Broad Jump (or Squat Jump)", secs: 40, cue: "5 reps. Max distance. Land soft." },{ move: "Plyo Push-Up (or Standard)", secs: 35, cue: "5 reps. Explosive off the floor." },{ move: "Lateral Shuffle Bursts", secs: 30, cue: "Low and fast. Stay on your toes." }],
    circuits: [
      { name: "Power Block 1 — Explosive Lower (10 min EMOM)", moves: [
        { name: "Box Jump (or Jump Squat)", reps: "Min 1: 6 reps", cue: "Land quiet — control the descent" },
        { name: "Bulgarian Split Squat", reps: "Min 2: 8 each", cue: "Heavy. Controlled. Full range." },
        { name: "Broad Jump + Backpedal", reps: "Min 3: 5 reps", cue: "Max distance, reset fast" },
        { name: "Hip Thrust", reps: "Min 4: 12", cue: "DB on hips, pause at top" },
      ]},
      { name: "Power Block 2 — Explosive Upper (8 min EMOM)", moves: [
        { name: "Push-Up", reps: "Min 1: 5", cue: "Maximum chest drive" },
        { name: "Dumbbell Thruster", reps: "Min 2: 8", cue: "Dip and drive — leg power into press" },
        { name: "Renegade Row", reps: "Min 3: 6 each", cue: "Tight plank, full row" },
        { name: "Active Recovery", reps: "Min 4", cue: "Arm circles, breathe deep" },
      ]},
      { name: "Conditioning Block — 3 rounds for time", moves: [
        { name: "Goblet Squat", reps: "10 heavy", cue: "Hinge hard, snap the hips" },
        { name: "Mountain Climbers", reps: "20 total", cue: "Alternate legs, stay tall" },
        { name: "Push-Up", reps: "10", cue: "Unbroken if possible" },
        { name: "Dead Bug", reps: "10 each side", cue: "Hold DB at chest" },
      ]},
    ],
    finisher: { name: "Athlete Test", desc: "100 Jump Rope Skips → immediately 10 Burpees for time. Log it. Beat it next week." },
    cooldown: COOLDOWNS.Athlete,
  },
};

// ─── GOALS DATA ───────────────────────────────────────────────────────────────
const GOAL_TEMPLATES = [
  { id: "streak",   icon: "🔥", title: "30-Day Streak",           category: "consistency", unit: "days",  target: 30,  trackKey: "streak"   },
  { id: "pullup",   icon: "💪", title: "First Unassisted Pull-Up", category: "strength",    unit: "reps",  target: 1,   trackKey: "pullups"  },
  { id: "rdl",      icon: "🏋️", title: "RDL with 40 lb DBs",      category: "strength",    unit: "lb",    target: 40,  trackKey: "rdl"      },
  { id: "athlete",  icon: "🏆", title: "Complete Athlete Workout", category: "performance", unit: "times", target: 5,   trackKey: "athlete"  },
  { id: "sessions", icon: "📅", title: "20 Sessions This Month",   category: "consistency", unit: "done",  target: 20,  trackKey: "sessions" },
  { id: "plank",    icon: "⏱",  title: "2-Minute Plank Hold",     category: "endurance",   unit: "sec",   target: 120, trackKey: "plank"    },
  { id: "pushups",  icon: "🔄", title: "30 Push-Ups in 1 Min",    category: "endurance",   unit: "reps",  target: 30,  trackKey: "pushups"  },
  { id: "mood",     icon: "😄", title: "10 Mood Lifts in a Row",  category: "wellness",    unit: "days",  target: 10,  trackKey: "moodlift" },
];

const SAMPLE_GOALS = [
  { id: "streak", current: 6,  startDate: "Jun 1",  targetDate: "Jul 1",  milestones: [7,14,21,30] },
  { id: "rdl",    current: 35, startDate: "May 15", targetDate: "Jul 15", milestones: [25,30,35,40] },
  { id: "athlete",current: 2,  startDate: "Jun 1",  targetDate: "Jul 15", milestones: [1,2,3,5] },
  { id: "pushups",current: 26, startDate: "May 1",  targetDate: "Aug 1",  milestones: [20,25,28,30] },
];

// ─── SAMPLE DATA ──────────────────────────────────────────────────────────────
const MOCK_OURA = {
  connected: true, readiness: 78,
  readinessPrev: [72,81,68,75,84,71,78],
  sleep: { score: 82, duration: "7h 24m", rem: "1h 42m", deep: "1h 08m", efficiency: 91 },
  hrv: 48, hrvPrev: [42,51,39,47,55,44,48],
  restingHR: 54, tempDeviation: +0.1, activityScore: 73, steps: 6240,
};

const MOCK_WATCH = {
  connected: false,
  move: 480, moveGoal: 600, exercise: 28, exerciseGoal: 30, stand: 8, standGoal: 12,
  activeCalories: 412, vo2Max: 38,
};

const MOODS = ["😴 Drained","😐 Meh","🙂 Good","😄 Energized","🔥 Unstoppable"];

const SAMPLE_LOGS = [
  { date:"Jun 19", type:"Ignite",    duration:"28 min", completed:true,  moodBefore:2, moodAfter:4, rpe:8, notes:"Crushed circuit 2!", ouraReadiness:81, watchCalories:387, watchAvgHR:148, weekday:"Thu" },
  { date:"Jun 17", type:"Flow",      duration:"25 min", completed:true,  moodBefore:1, moodAfter:3, rpe:5, notes:"Needed this.",        ouraReadiness:68, watchCalories:198, watchAvgHR:112, weekday:"Tue" },
  { date:"Jun 15", type:"Build",     duration:"30 min", completed:true,  moodBefore:3, moodAfter:4, rpe:7, notes:"New PR on RDL",       ouraReadiness:75, watchCalories:312, watchAvgHR:131, weekday:"Sun" },
  { date:"Jun 13", type:"Challenge", duration:"28 min", completed:true,  moodBefore:2, moodAfter:5, rpe:9, notes:"",                   ouraReadiness:84, watchCalories:445, watchAvgHR:162, weekday:"Fri" },
  { date:"Jun 11", type:"Athlete",   duration:"30 min", completed:true,  moodBefore:3, moodAfter:5, rpe:9, notes:"100 skips: 42s!",     ouraReadiness:88, watchCalories:498, watchAvgHR:171, weekday:"Wed" },
  { date:"Jun 9",  type:"Flow",      duration:"25 min", completed:true,  moodBefore:2, moodAfter:3, rpe:5, notes:"",                   ouraReadiness:71, watchCalories:201, watchAvgHR:108, weekday:"Mon" },
  { date:"Jun 7",  type:"Ignite",    duration:"22 min", completed:false, moodBefore:1, moodAfter:2, rpe:6, notes:"Shortened it",        ouraReadiness:62, watchCalories:251, watchAvgHR:139, weekday:"Sat" },
  { date:"Jun 5",  type:"Build",     duration:"30 min", completed:true,  moodBefore:3, moodAfter:4, rpe:7, notes:"",                   ouraReadiness:79, watchCalories:298, watchAvgHR:128, weekday:"Thu" },
  { date:"Jun 3",  type:"Challenge", duration:"28 min", completed:true,  moodBefore:2, moodAfter:4, rpe:8, notes:"",                   ouraReadiness:82, watchCalories:411, watchAvgHR:155, weekday:"Tue" },
];

const WEIGHT_LOG = [
  { exercise:"Goblet Squat", history:[25,25,30,30,35],  unit:"lb", goal:45 },
  { exercise:"RDL",          history:[20,25,25,30,35],  unit:"lb", goal:40 },
  { exercise:"DB Press",     history:[15,15,20,20,25],  unit:"lb", goal:30 },
  { exercise:"Bent-Over Row",history:[15,20,20,25,25],  unit:"lb", goal:35 },
];

const BENCHMARKS = [
  { name:"Push-Ups (1 min)", before:18, current:26, unit:"reps", goal:30 },
  { name:"Jump Squat (30s)", before:12, current:19, unit:"reps", goal:25 },
  { name:"Plank Hold",       before:45, current:75, unit:"sec",  goal:120 },
  { name:"100 Skips Time",   before:68, current:42, unit:"sec",  goal:35  },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function getRecommendation(readiness) {
  if (readiness >= 85) return { type:"Athlete",   reason:"You're peaking. Go all in." };
  if (readiness >= 75) return { type:"Challenge", reason:"Strong recovery. Push your limits." };
  if (readiness >= 65) return { type:"Ignite",    reason:"Good readiness. Light it up." };
  if (readiness >= 55) return { type:"Build",     reason:"Solid base. Build strength today." };
  return                      { type:"Flow",      reason:"Your body needs restoration. Honor it." };
}
function getReadinessLabel(r) {
  if (r >= 85) return { label:"Optimal", color:C.mint };
  if (r >= 70) return { label:"Good",    color:C.watch };
  if (r >= 55) return { label:"Fair",    color:C.gold };
  return               { label:"Low",    color:C.coral };
}
function projectCompletion(current, target, startDate) {
  const rate = current / 21;
  if (rate === 0) return "—";
  const daysLeft = Math.ceil((target - current) / rate);
  return `~${daysLeft} days`;
}

// ═══════════════════════════════════════════════════════════════════════════════
export default function FocusedFlow() {
  const [tab, setTab]                       = useState("home");
  const [activeWorkout, setActiveWorkout]   = useState(null);
  const [workoutPhase, setWorkoutPhase]     = useState("overview");
  const [expandedCircuit, setExpandedCircuit] = useState(0);
  const [moodBefore, setMoodBefore]         = useState(null);
  const [moodAfter, setMoodAfter]           = useState(null);
  const [completionNotes, setCompletionNotes] = useState("");
  const [timer, setTimer]                   = useState(0);
  const [timerRunning, setTimerRunning]     = useState(false);
  // Three-tap session flow
  const [sessionPhase, setSessionPhase]     = useState("overview"); // overview | warmup | workout | abfinisher | cooldown
  const [warmupStep, setWarmupStep]         = useState(0);
  const [warmupTimer, setWarmupTimer]       = useState(0);
  const [warmupRunning, setWarmupRunning]   = useState(false);
  const [warmupDone, setWarmupDone]         = useState(false);
  const [cooldownStep, setCooldownStep]     = useState(0);
  const [cooldownTimer, setCooldownTimer]   = useState(0);
  const [cooldownRunning, setCooldownRunning] = useState(false);
  const [failureTimer, setFailureTimer]     = useState(0); // counts UP for to-failure holds
  const warmupIntervalRef                   = useRef(null);
  const cooldownIntervalRef                 = useRef(null);
  const [logs, setLogs]                     = useState(SAMPLE_LOGS);
  const [bikeStats, setBikeStats]           = useState({ duration:"", resistance:"", rpm:"", output:"" });
  const [weights, setWeights]               = useState({});
  const [dashTab, setDashTab]               = useState("overview");
  const [oura]                              = useState(MOCK_OURA);
  const [watch]                             = useState(MOCK_WATCH);
  const [goals, setGoals]                   = useState(SAMPLE_GOALS);
  const [showGoalPicker, setShowGoalPicker] = useState(false);
  const [showCoach, setShowCoach]           = useState(null); // exercise name
  const [coachResponse, setCoachResponse]   = useState("");
  const [coachLoading, setCoachLoading]     = useState(false);
  const [coachQuestion, setCoachQuestion]   = useState("");
  const [showOuraConnect, setShowOuraConnect] = useState(false);
  const [prBoard, setPrBoard]               = useState({
    "Romanian Deadlift": { weight:35, date:"Jun 15" },
    "Goblet Squat":      { weight:35, date:"Jun 15" },
    "Bent-Over Row":     { weight:25, date:"Jun 9"  },
    "Dumbbell Thruster": { weight:20, date:"Jun 13" },
    "Hip Thrust":        { weight:30, date:"Jun 11" },
  });
  const fmt = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
  const wt     = activeWorkout ? WORKOUTS[activeWorkout]      : null;
  const wtType = activeWorkout ? WORKOUT_TYPES[activeWorkout] : null;

  const intervalRef      = useRef(null);
  const audioCtxRef      = useRef(null);
  const countedRef       = useRef(new Set());
  const activeWorkoutRef = useRef(null);
  const lastSpokenRef    = useRef(0);       // timestamp of last speech cue
  const spokenTimesRef   = useRef(new Set()); // which timer-seconds have fired a cue
  const [coachMuted, setCoachMuted] = useState(false);
  const coachMutedRef    = useRef(false);

  // Keep a ref in sync with activeWorkout state so the timer interval can read it
  useEffect(() => { activeWorkoutRef.current = activeWorkout; }, [activeWorkout]);

  // ── WARMUP INTERVAL ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!warmupRunning || !wt) return;
    const steps = wt.warmup;
    const currentStep = steps[warmupStep];
    if (!currentStep) return;
    const duration = currentStep.secs;
    warmupIntervalRef.current = setInterval(() => {
      setWarmupTimer(t => {
        const next = t + 1;
        if (next >= duration) {
          clearInterval(warmupIntervalRef.current);
          const nextStep = warmupStep + 1;
          if (nextStep < steps.length) {
            setWarmupStep(nextStep);
            setWarmupTimer(0);
            speakCue(steps[nextStep].cue);
          } else {
            // Warmup complete
            setWarmupRunning(false);
            setWarmupDone(true);
            speakCue("Warmup complete. Whenever you're ready, tap to start the workout.");
          }
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(warmupIntervalRef.current);
  }, [warmupRunning, warmupStep, wt]);

  // ── COOLDOWN INTERVAL ────────────────────────────────────────────────────────
  useEffect(() => {
    if (!cooldownRunning || !activeWorkout) return;
    const abMoves = AB_FINISHERS[activeWorkout]?.moves || [];
    const cdMoves = (wt?.cooldown) || [];
    const allMoves = [...abMoves, ...cdMoves];
    const currentMove = allMoves[cooldownStep];
    if (!currentMove) return;
    const isFailure = currentMove.secs === 999;
    cooldownIntervalRef.current = setInterval(() => {
      if (isFailure) {
        setFailureTimer(t => t + 1);
      } else {
        setCooldownTimer(t => {
          const next = t + 1;
          if (next >= currentMove.secs) {
            clearInterval(cooldownIntervalRef.current);
            const nextStep = cooldownStep + 1;
            if (nextStep < allMoves.length) {
              setCooldownStep(nextStep);
              setCooldownTimer(0);
              setFailureTimer(0);
              setTimeout(() => speakCue(allMoves[nextStep].cue), 300);
            } else {
              setCooldownRunning(false);
              speakCue("Amazing work. Session complete. You showed up and you delivered.");
            }
          }
          return next;
        });
      }
    }, 1000);
    return () => clearInterval(cooldownIntervalRef.current);
  }, [cooldownRunning, cooldownStep, activeWorkout, wt]);

  useEffect(() => { coachMutedRef.current = coachMuted; }, [coachMuted]);

  // ── ELEVENLABS SPEECH COACH ──────────────────────────────────────────────────
  const ELEVEN_API_KEY  = "sk_a89c7263eeb6ac4b1bd7662e8e1105adf01808433c319b99";
  const ELEVEN_VOICE_ID = "zKb9yQZzbyTOE2hxatpu"; // Jerry B - Hyper-Real & Conversational
  const audioQueueRef   = useRef([]);
  const isPlayingRef    = useRef(false);

  // Fetch audio from ElevenLabs and return a playable Blob URL
  const fetchElevenAudio = async (text) => {
    try {
      const res = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${ELEVEN_VOICE_ID}`,
        {
          method: "POST",
          headers: {
            "xi-api-key": ELEVEN_API_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text,
            model_id: "eleven_turbo_v2_5",
            voice_settings: { stability: 0.55, similarity_boost: 0.80, style: 0.2, use_speaker_boost: true },
          }),
        }
      );
      if (!res.ok) return null;
      const blob = await res.blob();
      return URL.createObjectURL(blob);
    } catch(e) {
      return null;
    }
  };

  // Play audio blob URL, returns Promise that resolves when done
  const playAudioUrl = (url) => new Promise((resolve) => {
    if (!url) { resolve(); return; }
    const audio = new Audio(url);
    audio.onended = () => { URL.revokeObjectURL(url); resolve(); };
    audio.onerror = () => { resolve(); };
    audio.play().catch(() => resolve());
  });

  // Main speak — fetches from ElevenLabs, plays, resolves when done
  const speak = async (text) => {
    if (coachMutedRef.current) return;
    const url = await fetchElevenAudio(text);
    if (url) {
      await playAudioUrl(url);
    } else {
      // Graceful fallback to Web Speech API if ElevenLabs fails
      await new Promise((resolve) => {
        if (!window.speechSynthesis) { resolve(); return; }
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.rate = 0.88; utt.pitch = 1.0; utt.volume = 1.0;
        utt.onend = resolve; utt.onerror = resolve;
        window.speechSynthesis.speak(utt);
      });
    }
  };

  // Fire-and-forget for mid-workout cues — don't await, don't block timer
  const speakCue = (text) => { speak(text); };

  // Pre-workout intro — returns a Promise that resolves when speech finishes
  const speakWorkoutIntro = (workoutType, readiness) => {
    const wData = WORKOUTS[workoutType];
    const wInfo = WORKOUT_TYPES[workoutType];
    const focusCues = {
      Flow:      "Take your time with each rep. Quality over speed today.",
      Build:     "Slow on the way down, explosive on the way up. Let the weight teach you.",
      Ignite:    "Keep that core locked in between every single exercise.",
      Challenge: "The ladders are going to get uncomfortable. That's exactly where you want to be.",
      Athlete:   "Every landing should be quiet. Power and control — both at once.",
    };
    const readinessCues = readiness >= 80
      ? "Your recovery looks great. Your body is ready to go."
      : readiness >= 65
      ? "Solid recovery. You've got enough in the tank for this."
      : "Your body is still rebuilding, so keep the intensity honest today.";
    const intro = `Alright, let's do this. Today is a ${workoutType} workout. You're looking at ${wData.time}, RPE ${wInfo.rpe}. ${readinessCues} ${focusCues[workoutType] || ""} Timer starts in three. Two. One.`;
    return speak(intro);
  };

  // Mid-workout cues — fired by the timer at smart intervals
  const getMidWorkoutCue = (elapsed, totalSecs, workoutType) => {
    const pct = elapsed / totalSecs;
    const cues = {
      Flow: [
        [0.18, "Breathe through the movement. Slow and deliberate."],
        [0.35, "You're finding your rhythm. Keep that going."],
        [0.52, "Halfway there. Stay connected to your form."],
        [0.68, "Last stretch. Make every rep count."],
        [0.82, "Almost at the finisher. Finish strong."],
      ],
      Build: [
        [0.18, "Control the descent. Three seconds down, explosive up."],
        [0.35, "Good work. Keep your shoulder blades back and down."],
        [0.52, "Halfway. If the weight feels easy, you can push heavier next set."],
        [0.68, "Core tight. Don't let your lower back do the work."],
        [0.82, "Last sets. Full range of motion — no shortcuts now."],
      ],
      Ignite: [
        [0.18, "Push the pace. This is supposed to be uncomfortable."],
        [0.35, "Land soft on the jumps. Protect those knees."],
        [0.52, "Halfway. You're doing great — keep the intensity up."],
        [0.68, "Heart rate is climbing. That's exactly where you want it."],
        [0.82, "Finisher is coming. Save nothing for the cool-down."],
      ],
      Challenge: [
        [0.18, "Attack the ladder. Every rep is a choice."],
        [0.35, "Breathe on the transitions. Don't rush the setup."],
        [0.52, "Halfway through. Your strength today is building next week's baseline."],
        [0.68, "Heavy sets coming. Brace before you lift — every single time."],
        [0.82, "Max effort ahead. This is what you came here for."],
      ],
      Athlete: [
        [0.18, "Explosive and controlled. Both at once. That's athletic."],
        [0.35, "Land quiet on every jump. Noise means wasted energy."],
        [0.52, "Halfway. Your body is capable of more than your mind thinks right now."],
        [0.68, "Full power on every rep. Don't coast through this."],
        [0.82, "Athlete test is coming. Leave absolutely nothing on the mat."],
      ],
    };
    const typeCues = cues[workoutType] || cues.Flow;
    for (const [threshold, text] of typeCues) {
      const targetSec = Math.floor(threshold * totalSecs);
      if (elapsed === targetSec) return text;
    }
    return null;
  };

  const getAudioCtx = () => {
    if (!audioCtxRef.current)
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtxRef.current.state === "suspended") audioCtxRef.current.resume();
    return audioCtxRef.current;
  };

  const playTone = (freq, duration, type = "sine", volume = 0.4, delay = 0) => {
    try {
      const ctx = getAudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      gain.gain.setValueAtTime(0, ctx.currentTime + delay);
      gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + delay + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration + 0.05);
    } catch(e) {}
  };

  // START — three rising tones, warm and motivating
  const playStartCue = () => {
    playTone(440, 0.18, "sine", 0.35, 0);
    playTone(660, 0.28, "sine", 0.4,  0.22);
    playTone(880, 0.4,  "sine", 0.45, 0.48);
  };

  // COUNTDOWN — short tick for seconds 10 down to 2
  const playCountdownBeep = () => {
    playTone(880, 0.07, "square", 0.2);
  };

  // FINAL — emphatic double-tone on the last second
  const playFinalBeep = () => {
    playTone(1100, 0.1,  "sine", 0.5,  0);
    playTone(1320, 0.35, "sine", 0.55, 0.13);
  };

  useEffect(() => {
    if (timerRunning) {
      intervalRef.current = setInterval(() => {
        setTimer(t => {
          const next = t + 1;
          const currentWt = activeWorkoutRef.current ? WORKOUTS[activeWorkoutRef.current] : null;
          const targetSecs = currentWt ? parseInt(currentWt.time) * 60 : 0;
          const remaining = targetSecs - next;
          // Countdown beeps (last 10s)
          if (remaining > 0 && remaining <= 10 && !countedRef.current.has(remaining)) {
            countedRef.current.add(remaining);
            if (remaining === 1) playFinalBeep();
            else playCountdownBeep();
          }
          // Mid-workout coach cues — not in first 10s, not in last 12s, not if recently spoken
          const nowMs = Date.now();
          if (
            next > 10 && remaining > 12 &&
            !spokenTimesRef.current.has(next) &&
            nowMs - lastSpokenRef.current > 18000 // at least 18s gap between cues
          ) {
            const cue = getMidWorkoutCue(next, targetSecs, activeWorkoutRef.current);
            if (cue) {
              spokenTimesRef.current.add(next);
              lastSpokenRef.current = nowMs;
              speakCue(cue);
            }
          }
          return next;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [timerRunning]);

  const streak = 6;
  const rec    = getRecommendation(oura.readiness);
  const rLabel = getReadinessLabel(oura.readiness);
  const totalWorkouts = logs.filter(l=>l.completed).length;
  const weekLogs = logs.slice(0,7);
  const weekCalories = weekLogs.reduce((a,l)=>a+(l.watchCalories||0),0);

  const startWorkout = (type) => {
    setActiveWorkout(type); setWorkoutPhase("overview");
    setSessionPhase("overview");
    setMoodBefore(null); setMoodAfter(null); setCompletionNotes("");
    setTimer(0); setTimerRunning(false); setExpandedCircuit(0);
    setWarmupStep(0); setWarmupTimer(0); setWarmupRunning(false); setWarmupDone(false);
    setCooldownStep(0); setCooldownTimer(0); setCooldownRunning(false); setFailureTimer(0);
    setTab("workout");
  };

  const saveLog = () => {
    const newLog = {
      date: new Date().toLocaleDateString("en-US",{month:"short",day:"numeric"}),
      type: activeWorkout, duration: fmt(timer), completed: true,
      moodBefore: moodBefore??2, moodAfter: moodAfter??3, rpe:7,
      notes: completionNotes, ouraReadiness: oura.readiness,
      watchCalories: null, watchAvgHR: null,
    };
    setLogs([newLog,...logs]);
    // update goals
    setGoals(prev => prev.map(g => {
      if (g.id === "sessions") return {...g, current: Math.min(g.current+1, GOAL_TEMPLATES.find(t=>t.id==="sessions").target)};
      if (g.id === "athlete" && activeWorkout==="Athlete") return {...g, current: g.current+1};
      return g;
    }));
    setActiveWorkout(null); setWorkoutPhase("overview"); setTab("dashboard");
  };

  // ── AI COACH ────────────────────────────────────────────────────────────────
  const openCoach = async (exerciseName, initialQ = "") => {
    const info = EXERCISE_INFO[exerciseName];
    if (!info) return;
    setShowCoach(exerciseName);
    setCoachResponse("");
    setCoachQuestion("");
    if (!initialQ) return;
    askCoach(exerciseName, initialQ);
  };

  const askCoach = async (exerciseName, question) => {
    const info = EXERCISE_INFO[exerciseName] || {};
    setCoachLoading(true);
    setCoachResponse("");
    try {
      const systemPrompt = `You are an expert personal trainer and movement coach for a fitness app called Focused Flow. Your style is direct, warm, encouraging, and deeply knowledgeable about biomechanics. You give concise, actionable form guidance. You never use bullet points — write in short clear sentences. You keep responses under 120 words. You are coaching someone doing HIIT resistance training at home.`;
      const userPrompt = `Exercise: ${exerciseName}
${info.muscles ? `Muscles: ${info.muscles}` : ""}
${info.setup ? `Setup: ${info.setup}` : ""}
${info.steps ? `Key steps: ${info.steps.join(". ")}` : ""}
${info.watchFor ? `Common mistake: ${info.watchFor}` : ""}

User question: ${question}

Give a direct, warm coaching response in 2-4 sentences. Be specific and useful.`;
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: systemPrompt,
          messages: [{ role:"user", content: userPrompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.find(b=>b.type==="text")?.text || "I couldn't generate a response. Check your form against the cues below.";
      setCoachResponse(text);
    } catch (e) {
      setCoachResponse("Coach is offline right now — use the form cues below to guide your movement.");
    }
    setCoachLoading(false);
  };

  // ── SHARED UI ────────────────────────────────────────────────────────────────
  const ProgressRing = ({ size=120, stroke=8, progress=0.7, color=C.coral, children }) => {
    const r = (size-stroke)/2, circ = 2*Math.PI*r;
    return (
      <div style={{position:"relative",width:size,height:size,display:"inline-flex",alignItems:"center",justifyContent:"center"}}>
        <svg width={size} height={size} style={{position:"absolute",transform:"rotate(-90deg)"}}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.border} strokeWidth={stroke}/>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
            strokeDasharray={circ} strokeDashoffset={circ*(1-Math.min(progress,1))} strokeLinecap="round"
            style={{transition:"stroke-dashoffset 0.6s ease"}}/>
        </svg>
        <div style={{position:"relative",zIndex:1,textAlign:"center"}}>{children}</div>
      </div>
    );
  };

  const Card = ({children,style={},accent}) => (
    <div style={{background:C.card,borderRadius:16,padding:16,border:`1px solid ${accent?accent+"50":C.border}`,...style}}>
      {children}
    </div>
  );

  const SLabel = ({children,style={}}) => (
    <div style={{fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:"0.12em",marginBottom:10,...style}}>{children}</div>
  );

  const MoodPicker = ({value,onChange}) => (
    <div style={{display:"flex",gap:6}}>
      {MOODS.map((m,i)=>(
        <button key={i} onClick={()=>onChange(i)} style={{
          flex:1,padding:"8px 4px",borderRadius:10,cursor:"pointer",fontSize:18,
          border:`1.5px solid ${value===i?C.coral:C.border}`,
          background:value===i?"rgba(255,107,107,0.12)":"none",
          display:"flex",flexDirection:"column",alignItems:"center",gap:3,transition:"all 0.15s",
        }}>
          {m.split(" ")[0]}
          <span style={{fontSize:8,color:C.muted}}>{m.split(" ")[1]}</span>
        </button>
      ))}
    </div>
  );

  // ── AI COACH MODAL ───────────────────────────────────────────────────────────
  const CoachModal = () => {
    const info = EXERCISE_INFO[showCoach] || {};
    const [localQ, setLocalQ] = useState("");
    const quickQs = ["How do I set up for this?","What's the most common mistake?","Where should I feel this?","How do I make it harder?"];
    return (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.82)",zIndex:300,display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
        <div style={{background:C.surface,borderRadius:"24px 24px 0 0",padding:"24px 20px 36px",width:"100%",maxWidth:430,border:`1px solid ${C.lavender}40`,maxHeight:"85dvh",overflowY:"auto"}}>

          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
            <div>
              <div style={{fontSize:11,color:C.lavender,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:4}}>AI Movement Coach</div>
              <div style={{fontFamily:"Bebas Neue",fontSize:28,letterSpacing:"0.04em"}}>{showCoach}</div>
              {info.aka && <div style={{fontSize:12,color:C.muted,marginTop:2}}>Also called: {info.aka}</div>}
            </div>
            <button onClick={()=>setShowCoach(null)} style={{background:"none",border:"none",color:C.muted,fontSize:22,cursor:"pointer",padding:"4px 8px"}}>✕</button>
          </div>

          {info.muscles && (
            <div style={{background:`${C.lavender}15`,border:`1px solid ${C.lavender}30`,borderRadius:10,padding:"8px 12px",marginBottom:14}}>
              <span style={{fontSize:11,color:C.lavender,fontWeight:700}}>Muscles worked: </span>
              <span style={{fontSize:12,color:C.white}}>{info.muscles}</span>
            </div>
          )}

          {/* Setup */}
          {info.setup && (
            <div style={{marginBottom:14}}>
              <SLabel>Starting Position</SLabel>
              <div style={{fontSize:13,color:C.white,lineHeight:1.6}}>{info.setup}</div>
            </div>
          )}

          {/* Steps */}
          {info.steps && (
            <div style={{marginBottom:14}}>
              <SLabel>The Movement</SLabel>
              {info.steps.map((s,i)=>(
                <div key={i} style={{display:"flex",gap:10,padding:"6px 0",borderTop:i>0?`1px solid ${C.border}`:"none"}}>
                  <div style={{width:22,height:22,borderRadius:"50%",background:`${C.lavender}25`,color:C.lavender,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0}}>{i+1}</div>
                  <div style={{fontSize:13,color:C.white,lineHeight:1.5}}>{s}</div>
                </div>
              ))}
            </div>
          )}

          {/* Watch for */}
          {info.watchFor && (
            <div style={{background:`${C.coral}12`,border:`1px solid ${C.coral}30`,borderRadius:10,padding:"10px 12px",marginBottom:14}}>
              <div style={{fontSize:11,color:C.coral,fontWeight:700,marginBottom:4}}>⚠ Watch For</div>
              <div style={{fontSize:12,color:C.white}}>{info.watchFor}</div>
            </div>
          )}

          {info.tip && (
            <div style={{background:`${C.gold}12`,border:`1px solid ${C.gold}30`,borderRadius:10,padding:"10px 12px",marginBottom:16}}>
              <div style={{fontSize:11,color:C.gold,fontWeight:700,marginBottom:4}}>💡 Coach Tip</div>
              <div style={{fontSize:12,color:C.white}}>{info.tip}</div>
            </div>
          )}

          {/* AI ask */}
          <div style={{borderTop:`1px solid ${C.border}`,paddingTop:16,marginTop:4}}>
            <SLabel>Ask Your AI Coach</SLabel>
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12}}>
              {quickQs.map(q=>(
                <button key={q} onClick={()=>askCoach(showCoach,q)} style={{padding:"6px 12px",borderRadius:20,border:`1px solid ${C.lavender}50`,background:`${C.lavender}12`,color:C.lavender,fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"DM Sans"}}>
                  {q}
                </button>
              ))}
            </div>
            <div style={{display:"flex",gap:8}}>
              <input value={localQ} onChange={e=>setLocalQ(e.target.value)}
                onKeyDown={e=>{ if(e.key==="Enter"&&localQ.trim()){ askCoach(showCoach,localQ); setLocalQ(""); }}}
                placeholder="Ask anything about this movement..."
                style={{flex:1,background:C.card,border:`1px solid ${C.lavender}50`,borderRadius:10,padding:"10px 12px",color:C.white,fontFamily:"DM Sans",fontSize:13,outline:"none"}}/>
              <button onClick={()=>{if(localQ.trim()){askCoach(showCoach,localQ);setLocalQ("");}}} style={{padding:"10px 16px",borderRadius:10,border:"none",background:C.lavender,color:C.bg,fontWeight:700,cursor:"pointer",fontSize:13,fontFamily:"DM Sans"}}>→</button>
            </div>

            {coachLoading && (
              <div style={{marginTop:12,padding:"12px 14px",background:`${C.lavender}12`,borderRadius:10,display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:C.lavender,animation:"pulse 1s infinite"}}/>
                <span style={{fontSize:13,color:C.lavender}}>Coach is thinking…</span>
              </div>
            )}

            {coachResponse && !coachLoading && (
              <div style={{marginTop:12,padding:"12px 14px",background:`${C.lavender}12`,border:`1px solid ${C.lavender}30`,borderRadius:10}}>
                <div style={{fontSize:11,color:C.lavender,fontWeight:700,marginBottom:6}}>AI Coach</div>
                <div style={{fontSize:13,color:C.white,lineHeight:1.7}}>{coachResponse}</div>
              </div>
            )}
          </div>
        </div>
        <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
      </div>
    );
  };

  // ── GOAL PICKER MODAL ────────────────────────────────────────────────────────
  const GoalPickerModal = () => {
    const activeIds = goals.map(g=>g.id);
    return (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.82)",zIndex:300,display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
        <div style={{background:C.surface,borderRadius:"24px 24px 0 0",padding:"24px 20px 36px",width:"100%",maxWidth:430,maxHeight:"80dvh",overflowY:"auto",border:`1px solid ${C.gold}40`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <div style={{fontFamily:"Bebas Neue",fontSize:28,letterSpacing:"0.04em"}}>Set a New Goal</div>
            <button onClick={()=>setShowGoalPicker(false)} style={{background:"none",border:"none",color:C.muted,fontSize:22,cursor:"pointer"}}>✕</button>
          </div>
          {GOAL_TEMPLATES.filter(t=>!activeIds.includes(t.id)).map(tmpl=>(
            <div key={tmpl.id} onClick={()=>{
              setGoals(prev=>[...prev,{id:tmpl.id,current:0,startDate:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric"}),targetDate:"—",milestones:[]}]);
              setShowGoalPicker(false);
            }} style={{display:"flex",gap:12,alignItems:"center",padding:"12px 14px",borderRadius:12,background:C.card,border:`1px solid ${C.border}`,marginBottom:8,cursor:"pointer",transition:"border-color 0.15s"}}>
              <span style={{fontSize:28}}>{tmpl.icon}</span>
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:700}}>{tmpl.title}</div>
                <div style={{fontSize:11,color:C.muted,marginTop:2}}>{tmpl.category} · target: {tmpl.target} {tmpl.unit}</div>
              </div>
              <span style={{color:C.muted,fontSize:18}}>+</span>
            </div>
          ))}
          {GOAL_TEMPLATES.filter(t=>!activeIds.includes(t.id)).length === 0 && (
            <div style={{textAlign:"center",color:C.muted,padding:"24px 0",fontSize:14}}>You've set every available goal. Beast mode. 🏆</div>
          )}
        </div>
      </div>
    );
  };

  // ── GOALS SCREEN ─────────────────────────────────────────────────────────────
  const GoalsScreen = () => {
    const categories = [...new Set(GOAL_TEMPLATES.map(t=>t.category))];
    return (
      <div style={{paddingBottom:80}}>
        <div style={{padding:"56px 20px 16px",display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <div>
            <div style={{fontSize:12,color:C.muted,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:4}}>Your</div>
            <div style={{fontSize:32,fontWeight:700}}>Goals <span style={{color:C.gold}}>& PRs</span></div>
          </div>
          <button onClick={()=>setShowGoalPicker(true)} style={{padding:"10px 18px",borderRadius:20,border:"none",background:C.gold,color:C.bg,fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"DM Sans"}}>
            + Goal
          </button>
        </div>

        {/* Weekly snapshot */}
        <div style={{padding:"0 20px 16px"}}>
          <Card>
            <SLabel>This Week's Training Load</SLabel>
            <div style={{display:"flex",gap:6,alignItems:"flex-end",height:64,marginBottom:10}}>
              {["M","T","W","T","F","S","S"].map((day,i)=>{
                const log = weekLogs[6-i];
                const h = log?.completed ? Math.round(((log.watchCalories||200)/500)*52)+12 : 8;
                const color = log?.completed ? WORKOUT_TYPES[log?.type]?.color || C.coral : C.border;
                return (
                  <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                    <div style={{width:"100%",height:h,borderRadius:4,background:color,transition:"height 0.4s",opacity:log?.completed?1:0.3}}/>
                    <div style={{fontSize:9,color:C.muted}}>{day}</div>
                  </div>
                );
              })}
            </div>
            <div style={{display:"flex",gap:10}}>
              {[
                {val:`${weekLogs.filter(l=>l.completed).length}/7`,lbl:"Sessions",color:C.coral},
                {val:`${Math.round(weekCalories/7*7/60*10)/10}h`,lbl:"Active Time",color:C.mint},
                {val:`${weekCalories.toLocaleString()}`,lbl:"Calories",color:C.watch},
              ].map(({val,lbl,color})=>(
                <div key={lbl} style={{flex:1,background:C.surface,borderRadius:10,padding:"8px 10px",textAlign:"center"}}>
                  <div style={{fontFamily:"Bebas Neue",fontSize:20,color}}>{val}</div>
                  <div style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:"0.06em",marginTop:2}}>{lbl}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Active goals */}
        <div style={{padding:"0 20px 16px"}}>
          <SLabel>Active Goals</SLabel>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {goals.map(g=>{
              const tmpl = GOAL_TEMPLATES.find(t=>t.id===g.id);
              if (!tmpl) return null;
              const pct = Math.min(g.current/tmpl.target,1);
              const done = g.current >= tmpl.target;
              return (
                <Card key={g.id} accent={done?C.mint:C.gold} style={{background:done?`${C.mint}08`:undefined}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                    <div style={{display:"flex",gap:10,alignItems:"center"}}>
                      <span style={{fontSize:24}}>{tmpl.icon}</span>
                      <div>
                        <div style={{fontSize:14,fontWeight:700}}>{tmpl.title}</div>
                        <div style={{fontSize:11,color:C.muted}}>{g.startDate} → {g.targetDate}</div>
                      </div>
                    </div>
                    {done
                      ? <div style={{padding:"4px 10px",borderRadius:20,background:`${C.mint}25`,color:C.mint,fontSize:11,fontWeight:700}}>✓ Done!</div>
                      : <div style={{textAlign:"right"}}>
                          <div style={{fontFamily:"Bebas Neue",fontSize:24,color:C.gold}}>{g.current}<span style={{fontSize:14,color:C.muted}}>/{tmpl.target}</span></div>
                          <div style={{fontSize:10,color:C.muted}}>{tmpl.unit}</div>
                        </div>
                    }
                  </div>

                  {/* Progress bar */}
                  <div style={{height:8,background:C.surface,borderRadius:4,overflow:"hidden",marginBottom:8}}>
                    <div style={{height:"100%",width:`${pct*100}%`,background:done?C.mint:`linear-gradient(90deg,${C.gold}80,${C.gold})`,borderRadius:4,transition:"width 0.6s ease"}}/>
                  </div>

                  {/* Milestones */}
                  {g.milestones?.length > 0 && (
                    <div style={{display:"flex",gap:4,marginBottom:8}}>
                      {g.milestones.map((m,i)=>{
                        const reached = g.current >= m;
                        return (
                          <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                            <div style={{width:12,height:12,borderRadius:"50%",background:reached?C.gold:C.border,border:`2px solid ${reached?C.gold:C.border}`,transition:"all 0.3s"}}/>
                            <div style={{fontSize:8,color:reached?C.gold:C.muted}}>{m}</div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {!done && <div style={{fontSize:11,color:C.muted}}>Projected: {projectCompletion(g.current,tmpl.target)} at your current pace</div>}
                </Card>
              );
            })}
          </div>
        </div>

        {/* PRs Board */}
        <div style={{padding:"0 20px 16px"}}>
          <SLabel>Personal Records 🏅</SLabel>
          <Card>
            {Object.entries(prBoard).map(([exercise,pr],i)=>(
              <div key={exercise} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:i<Object.keys(prBoard).length-1?`1px solid ${C.border}`:"none"}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:600}}>{exercise}</div>
                  <div style={{fontSize:11,color:C.muted}}>Set {pr.date}</div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{fontFamily:"Bebas Neue",fontSize:26,color:C.lavender}}>{pr.weight}</div>
                  <div style={{fontSize:11,color:C.muted}}>lb</div>
                  <button onClick={()=>openCoach(exercise,"How can I safely increase the weight for this exercise?")}
                    style={{padding:"5px 10px",borderRadius:8,border:`1px solid ${C.lavender}50`,background:`${C.lavender}12`,color:C.lavender,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"DM Sans"}}>
                    Coach
                  </button>
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Benchmark goals */}
        <div style={{padding:"0 20px 20px"}}>
          <SLabel>Benchmark Goals</SLabel>
          <Card>
            {BENCHMARKS.map((b,i)=>{
              const isTime = b.name.includes("Time");
              const improved = isTime ? b.current<b.before : b.current>b.before;
              const toGoal = isTime ? b.current-b.goal : b.goal-b.current;
              const totalRange = Math.abs(b.goal - b.before);
              const progress = Math.min(Math.abs(b.current - b.before)/totalRange,1);
              return (
                <div key={i} style={{marginBottom:i<BENCHMARKS.length-1?16:0}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <div style={{fontSize:13,fontWeight:600}}>{b.name}</div>
                    <div style={{fontSize:12,color:C.muted}}>
                      Goal: <span style={{color:C.gold,fontWeight:700}}>{b.goal}{b.unit}</span>
                    </div>
                  </div>
                  <div style={{position:"relative",height:8,background:C.surface,borderRadius:4,overflow:"visible",marginBottom:4}}>
                    <div style={{height:"100%",width:`${progress*100}%`,background:`linear-gradient(90deg,${C.lavender}80,${C.lavender})`,borderRadius:4,transition:"width 0.5s"}}/>
                    <div style={{position:"absolute",right:0,top:-2,width:12,height:12,borderRadius:"50%",background:C.gold,border:`2px solid ${C.bg}`,transform:"translateX(6px)"}}/>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between"}}>
                    <div style={{fontSize:10,color:C.muted}}>Was: {b.before}{b.unit}</div>
                    <div style={{fontSize:10,color:improved?C.mint:C.muted}}>Now: {b.current}{b.unit}</div>
                    <div style={{fontSize:10,color:C.gold}}>{isTime?"-":"+"}${Math.abs(toGoal)}${b.unit} to go</div>
                  </div>
                </div>
              );
            })}
          </Card>
        </div>
      </div>
    );
  };

  // ── HOME SCREEN ──────────────────────────────────────────────────────────────
  const HomeScreen = () => {
    const OuraCard = () => {
      if (!oura.connected) return (
        <div onClick={()=>setShowOuraConnect(true)} style={{background:`${C.oura}15`,border:`1px dashed ${C.oura}60`,borderRadius:16,padding:16,cursor:"pointer",textAlign:"center"}}>
          <div style={{fontSize:28,marginBottom:8}}>💍</div>
          <div style={{fontSize:14,fontWeight:700,color:C.oura}}>Connect Oura Ring</div>
          <div style={{fontSize:12,color:C.muted,marginTop:4}}>Unlock recovery-aware recommendations</div>
        </div>
      );
      return (
        <Card accent={C.oura}>
          <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:12}}>
            <ProgressRing size={72} stroke={6} progress={oura.readiness/100} color={rLabel.color}>
              <div style={{fontFamily:"Bebas Neue",fontSize:20,color:rLabel.color}}>{oura.readiness}</div>
            </ProgressRing>
            <div style={{flex:1}}>
              <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
                <span style={{fontSize:10,color:C.oura,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em"}}>💍 Oura · Readiness</span>
              </div>
              <div style={{fontFamily:"Bebas Neue",fontSize:28,color:rLabel.color,letterSpacing:"0.03em"}}>{rLabel.label}</div>
              <div style={{fontSize:12,color:C.muted}}>HRV {oura.hrv}ms · RHR {oura.restingHR} · Sleep {oura.sleep.score}</div>
            </div>
          </div>
          <div style={{background:`${WORKOUT_TYPES[rec.type].color}15`,border:`1px solid ${WORKOUT_TYPES[rec.type].color}40`,borderRadius:12,padding:"10px 12px",display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:20}}>{WORKOUT_TYPES[rec.type].emoji}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:11,color:C.muted}}>Today's recommendation</div>
              <div style={{fontSize:13,fontWeight:700,color:WORKOUT_TYPES[rec.type].color,marginTop:2}}>{rec.type} — {rec.reason}</div>
            </div>
            <button onClick={()=>startWorkout(rec.type)} style={{padding:"8px 14px",borderRadius:20,border:"none",background:WORKOUT_TYPES[rec.type].color,color:C.bg,fontWeight:700,fontSize:12,cursor:"pointer",whiteSpace:"nowrap",fontFamily:"DM Sans"}}>Go →</button>
          </div>
        </Card>
      );
    };

    return (
      <div style={{paddingBottom:80}}>
        <div style={{padding:"56px 20px 16px"}}>
          <div style={{fontSize:12,color:C.muted,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:4}}>Good morning, ready to</div>
          <div style={{fontSize:32,fontWeight:700,lineHeight:1.1}}>Find Your <span style={{color:C.coral}}>Flow.</span></div>
        </div>

        <div style={{display:"flex",gap:10,padding:"0 20px 16px"}}>
          {[{val:`🔥${streak}`,lbl:"Streak"},{val:totalWorkouts,lbl:"Done"},{val:"3.5h",lbl:"This Week"}].map(({val,lbl})=>(
            <div key={lbl} style={{flex:1,background:C.card,borderRadius:12,padding:"12px 8px",textAlign:"center",border:`1px solid ${C.border}`}}>
              <div style={{fontFamily:"Bebas Neue",fontSize:26,color:C.coral}}>{val}</div>
              <div style={{fontSize:10,color:C.muted,textTransform:"uppercase",letterSpacing:"0.08em",marginTop:2}}>{lbl}</div>
            </div>
          ))}
        </div>

        <div style={{padding:"0 20px 16px"}}><OuraCard/></div>

        {!watch.connected && (
          <div style={{padding:"0 20px 16px"}}>
            <div style={{background:`${C.watch}10`,border:`1px solid ${C.watch}35`,borderRadius:14,padding:"12px 14px",display:"flex",alignItems:"center",gap:12}}>
              <span style={{fontSize:24}}>⌚</span>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:700,color:C.watch}}>Apple Watch · Coming in Native App</div>
                <div style={{fontSize:11,color:C.muted}}>Live rings, HR zones, HealthKit sync</div>
              </div>
            </div>
          </div>
        )}

        <div style={{padding:"0 20px 10px"}}>
          <div style={{fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:"0.12em",marginBottom:10}}>Choose Your Workout</div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,padding:"0 20px 20px"}}>
          {Object.entries(WORKOUT_TYPES).map(([type,info],i)=>{
            const locked = oura.connected && oura.readiness < info.minReadiness && type !== "Flow";
            return (
              <div key={type} onClick={()=>!locked&&startWorkout(type)} style={{
                gridColumn:i===4?"1 / -1":undefined,
                background:`linear-gradient(135deg,${info.color}22,${info.color}10)`,
                border:`1px solid ${locked?C.border:info.color+"40"}`,
                borderRadius:16,padding:"18px 14px",cursor:locked?"not-allowed":"pointer",
                opacity:locked?0.5:1,transition:"transform 0.15s",position:"relative",
              }}>
                {type===rec.type&&oura.connected&&<div style={{position:"absolute",top:8,right:8,fontSize:10,background:`${C.oura}25`,color:C.oura,borderRadius:20,padding:"2px 8px",fontWeight:700}}>💍 Rec'd</div>}
                {locked&&<div style={{position:"absolute",top:8,right:8,fontSize:10,background:`${C.gold}20`,color:C.gold,borderRadius:20,padding:"2px 8px",fontWeight:700}}>Low recovery</div>}
                <div style={{fontSize:28,marginBottom:6}}>{info.emoji}</div>
                <div style={{fontFamily:"Bebas Neue",fontSize:28,letterSpacing:"0.05em",color:info.color}}>{type}</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.6)",marginTop:2}}>{info.desc}</div>
                <div style={{fontSize:12,fontWeight:600,color:info.color,marginTop:8}}>{info.tagline}</div>
                <div style={{fontSize:10,background:"rgba(0,0,0,0.3)",borderRadius:20,padding:"3px 8px",display:"inline-block",marginTop:6}}>RPE {info.rpe}</div>
                <div style={{marginTop:10,paddingTop:10,borderTop:`1px solid ${info.color}25`}}>
                  <div style={{fontSize:9,color:"rgba(255,255,255,0.4)",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:5}}>You'll need</div>
                  {WORKOUTS[type].equipment.map((e,ei)=>(
                    <div key={ei} style={{display:"flex",alignItems:"center",gap:5,marginBottom:3}}>
                      <div style={{width:4,height:4,borderRadius:"50%",background:info.color,flexShrink:0}}/>
                      <div style={{fontSize:10,color:"rgba(255,255,255,0.7)"}}>{e}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{padding:"0 20px 20px"}}>
          <div style={{fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:"0.12em",marginBottom:12}}>Recent</div>
          {logs.slice(0,3).map((log,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:`1px solid ${C.border}`}}>
              <div style={{width:10,height:10,borderRadius:"50%",background:WORKOUT_TYPES[log.type]?.color||C.coral,flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:600}}>{log.type} · {log.duration}</div>
                <div style={{fontSize:11,color:C.muted}}>{log.date} · Readiness {log.ouraReadiness??'—'}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:16}}>{MOODS[log.moodAfter]?.split(" ")[0]}</div>
                {log.watchCalories&&<div style={{fontSize:10,color:C.watch}}>{log.watchCalories} cal</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ── WORKOUT SCREEN ───────────────────────────────────────────────────────────
  const CircuitView = ({phase}) => (
    <div style={{display:"flex",flexDirection:"column",gap:10}}>
      {wt.circuits.map((circuit,ci)=>(
        <div key={ci} style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,overflow:"hidden"}}>
          <div onClick={()=>setExpandedCircuit(expandedCircuit===ci?-1:ci)}
            style={{padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer"}}>
            <div>
              <div style={{fontSize:13,fontWeight:600}}>{circuit.name}</div>
              <div style={{fontSize:11,color:C.muted,marginTop:2}}>{circuit.moves.filter(m=>m.cue).length} moves</div>
            </div>
            <div style={{color:C.muted,fontSize:18,transition:"transform 0.2s",transform:expandedCircuit===ci?"rotate(180deg)":"none"}}>⌄</div>
          </div>
          {expandedCircuit===ci&&circuit.moves.map((move,mi)=>(
            <div key={mi} style={{padding:"10px 16px",borderTop:`1px solid ${C.border}`,display:"flex",gap:12,alignItems:"flex-start"}}>
              <div style={{width:24,height:24,borderRadius:"50%",background:`${wtType.color}30`,color:wtType.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0,marginTop:2}}>{mi+1}</div>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div style={{fontSize:14,fontWeight:600}}>{move.name}</div>
                  <div style={{display:"flex",gap:6,alignItems:"center"}}>
                    <div style={{fontSize:12,fontWeight:600,color:wtType.color}}>{move.reps}</div>
                    {EXERCISE_INFO[move.name]&&(
                      <button onClick={()=>openCoach(move.name,"How do I set up for this?")} style={{padding:"3px 8px",borderRadius:8,border:`1px solid ${C.lavender}50`,background:`${C.lavender}15`,color:C.lavender,fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:"DM Sans",whiteSpace:"nowrap"}}>
                        Form
                      </button>
                    )}
                  </div>
                </div>
                {move.cue&&<div style={{fontSize:12,color:C.muted,marginTop:2,fontStyle:"italic"}}>{move.cue}</div>}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );


  // ── WORKOUT SCREEN ─────────────────────────────────────────────────────────
  const WorkoutScreen = () => {
    if (!activeWorkout || !wt) return (
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100dvh",flexDirection:"column",gap:12,color:C.muted}}>
        <div style={{fontSize:48}}>💪</div>
        <div style={{fontSize:17,fontWeight:600,color:C.white}}>Pick a workout to begin</div>
        <div style={{fontSize:13}}>Head to Home to choose your session</div>
      </div>
    );

    const abMoves   = AB_FINISHERS[activeWorkout]?.moves || [];
    const cdMoves   = wt.cooldown || [];
    const allCdMoves = [...abMoves, ...cdMoves];
    const isAbPhase = cooldownStep < abMoves.length;
    const currentCdMove = allCdMoves[cooldownStep];
    const isFailureMove = currentCdMove?.secs === 999;

    // ── COMPLETION PHASE ──────────────────────────────────────────────────────
    if (workoutPhase === "complete") return (
      <div style={{paddingBottom:80}}>
        <div style={{padding:"60px 20px 20px",textAlign:"center"}}>
          <div style={{fontSize:64}}>🏅</div>
          <div style={{fontFamily:"Bebas Neue",fontSize:48,color:C.coral,marginTop:12,letterSpacing:"0.04em"}}>CRUSHED IT!</div>
          <div style={{color:C.muted,fontSize:14,marginTop:4}}>{fmt(timer)} · {activeWorkout}</div>
        </div>
        <div style={{padding:"0 20px",display:"flex",flexDirection:"column",gap:14}}>
          <Card><SLabel>How do you feel now?</SLabel><MoodPicker value={moodAfter} onChange={setMoodAfter}/></Card>
          <Card>
            <SLabel>Weights Used + PRs</SLabel>
            {["Goblet Squat","Romanian Deadlift","Bent-Over Row","Dumbbell Thruster"].map(ex=>{
              const isPR = weights[ex] && prBoard[ex] && parseInt(weights[ex]) > prBoard[ex].weight;
              return (
                <div key={ex} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:`1px solid ${C.border}`}}>
                  <div>
                    <div style={{fontSize:13,fontWeight:500}}>{ex}</div>
                    {prBoard[ex]&&<div style={{fontSize:10,color:C.muted}}>PR: {prBoard[ex].weight} lb</div>}
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    {isPR&&<div style={{fontSize:10,color:C.gold,fontWeight:700,background:`${C.gold}20`,borderRadius:20,padding:"2px 8px"}}>🏅 New PR!</div>}
                    <input value={weights[ex]||""} onChange={e=>setWeights({...weights,[ex]:e.target.value})}
                      placeholder="—" style={{width:64,background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,padding:"6px 10px",color:C.white,fontFamily:"DM Sans",fontSize:14,textAlign:"center",outline:"none"}}/>
                    <span style={{fontSize:12,color:C.muted}}>lb</span>
                  </div>
                </div>
              );
            })}
          </Card>
          <Card>
            <SLabel>Bike Stats (optional)</SLabel>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {[["Duration","duration","min"],["Resistance","resistance","lvl"],["Avg RPM","rpm","rpm"],["Output","output","W"]].map(([label,key,unit])=>(
                <div key={key} style={{flex:"1 0 45%"}}>
                  <div style={{fontSize:10,color:C.muted,marginBottom:4}}>{label}</div>
                  <div style={{display:"flex",gap:4,alignItems:"center"}}>
                    <input value={bikeStats[key]} onChange={e=>setBikeStats({...bikeStats,[key]:e.target.value})}
                      placeholder="—" style={{flex:1,background:C.surface,border:`1px solid ${C.border}`,borderRadius:10,padding:"10px 12px",color:C.white,fontFamily:"DM Sans",fontSize:14,outline:"none"}}/>
                    <span style={{fontSize:11,color:C.muted}}>{unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <SLabel>Notes</SLabel>
            <textarea value={completionNotes} onChange={e=>setCompletionNotes(e.target.value)} rows={3}
              placeholder="New PR? Something felt hard? Log it here..."
              style={{width:"100%",background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:12,color:C.white,fontFamily:"DM Sans",fontSize:14,resize:"none",outline:"none",boxSizing:"border-box"}}/>
          </Card>
          <button onClick={saveLog} style={{width:"100%",padding:16,borderRadius:14,border:"none",background:C.coral,color:"white",fontFamily:"DM Sans",fontSize:16,fontWeight:700,cursor:"pointer",boxShadow:"0 0 20px rgba(255,107,107,0.3)"}}>
            Save & Finish →
          </button>
          <div style={{height:20}}/>
        </div>
      </div>
    );

    // ── COOLDOWN + AB FINISHER PHASE (TAP 3) ───────────────────────────────────
    if (sessionPhase === "cooldown") {
      const cdDone = !cooldownRunning && cooldownStep >= allCdMoves.length - 1 && cooldownTimer > 0;
      return (
        <div style={{paddingBottom:80}}>
          <div style={{padding:"48px 20px 24px",textAlign:"center",background:`linear-gradient(180deg,${isAbPhase?C.gold+"18":C.mint+"18"},transparent)`}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,borderRadius:20,padding:"6px 14px",fontSize:13,fontWeight:600,background:isAbPhase?`${C.gold}22`:`${C.mint}22`,color:isAbPhase?C.gold:C.mint,marginBottom:16}}>
              {isAbPhase ? "⚡ Ab Finisher" : "🧘 Cool-Down"}
            </div>
            {currentCdMove && (
              <div>
                <div style={{fontFamily:"Bebas Neue",fontSize:36,letterSpacing:"0.04em",marginBottom:8}}>{currentCdMove.name}</div>
                <div style={{fontSize:13,color:C.muted,fontStyle:"italic",marginBottom:20,padding:"0 20px"}}>{currentCdMove.cue}</div>
                <div style={{margin:"0 auto 16px"}}>
                  {isFailureMove ? (
                    <div style={{position:"relative",display:"inline-flex",alignItems:"center",justifyContent:"center"}}>
                      <svg width={160} height={160} style={{position:"absolute",transform:"rotate(-90deg)"}}>
                        <circle cx={80} cy={80} r={70} fill="none" stroke={C.border} strokeWidth={10}/>
                        <circle cx={80} cy={80} r={70} fill="none" stroke={C.coral} strokeWidth={10}
                          strokeDasharray={440} strokeDashoffset={440 - Math.min((failureTimer/120)*440,440)} strokeLinecap="round"
                          style={{transition:"stroke-dashoffset 0.5s"}}/>
                      </svg>
                      <div style={{position:"relative",textAlign:"center"}}>
                        <div style={{fontFamily:"Bebas Neue",fontSize:64,color:C.coral,letterSpacing:"0.05em"}}>{fmt(failureTimer)}</div>
                        <div style={{fontSize:12,color:C.coral,fontWeight:700}}>HOLD IT</div>
                      </div>
                    </div>
                  ) : (
                    <ProgressRing size={160} stroke={10} progress={cooldownTimer/currentCdMove.secs} color={isAbPhase?C.gold:C.mint}>
                      <div style={{fontFamily:"Bebas Neue",fontSize:64,color:C.white,letterSpacing:"0.05em"}}>{Math.max(currentCdMove.secs - cooldownTimer, 0)}</div>
                      <div style={{fontSize:11,color:C.muted}}>seconds</div>
                    </ProgressRing>
                  )}
                </div>
                <div style={{fontSize:11,color:C.muted,marginBottom:16}}>
                  Step {cooldownStep + 1} of {allCdMoves.length} · {isAbPhase ? "Ab Finisher" : "Cool-Down"}
                </div>
                {isFailureMove && (
                  <button onClick={()=>{
                    clearInterval(cooldownIntervalRef.current);
                    const nextStep = cooldownStep + 1;
                    if (nextStep < allCdMoves.length) {
                      setCooldownStep(nextStep); setCooldownTimer(0); setFailureTimer(0);
                      speakCue(allCdMoves[nextStep].cue);
                    } else {
                      setCooldownRunning(false);
                      setWorkoutPhase("complete");
                    }
                  }} style={{padding:"12px 28px",borderRadius:12,border:"none",background:C.coral,color:"white",fontFamily:"DM Sans",fontSize:15,fontWeight:700,cursor:"pointer"}}>
                    Done — log my time ({fmt(failureTimer)}) →
                  </button>
                )}
              </div>
            )}
            {cdDone && (
              <button onClick={()=>setWorkoutPhase("complete")} style={{marginTop:16,width:"100%",padding:16,borderRadius:14,border:"none",background:C.mint,color:C.bg,fontFamily:"DM Sans",fontSize:16,fontWeight:700,cursor:"pointer"}}>
                Log Session →
              </button>
            )}
          </div>
          <div style={{padding:"0 20px"}}>
            <SLabel>Up Next</SLabel>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {allCdMoves.map((m,i)=>(
                <div key={i} style={{display:"flex",gap:10,alignItems:"center",padding:"8px 12px",borderRadius:10,background:i===cooldownStep?`${isAbPhase?C.gold:C.mint}18`:C.surface,border:`1px solid ${i===cooldownStep?isAbPhase?C.gold:C.mint:C.border}`}}>
                  <div style={{width:8,height:8,borderRadius:"50%",background:i<cooldownStep?C.mint:i===cooldownStep?isAbPhase?C.gold:C.mint:C.border,flexShrink:0}}/>
                  <div style={{flex:1,fontSize:13,fontWeight:i===cooldownStep?700:400}}>{m.name}</div>
                  <div style={{fontSize:11,color:C.muted}}>{m.secs===999?"To failure":`${m.secs}s`}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // ── ACTIVE WORKOUT PHASE (TAP 2) ──────────────────────────────────────────
    if (sessionPhase === "workout") {
      const targetSecs = parseInt(wt.time) * 60;
      const remaining  = targetSecs - timer;
      const isCountdown = timerRunning && remaining > 0 && remaining <= 10;
      const ringColor   = isCountdown ? C.coral : wtType.color;
      return (
        <div style={{paddingBottom:80}}>
          <div style={{padding:"48px 20px 20px",textAlign:"center"}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,borderRadius:20,padding:"6px 14px",fontSize:13,fontWeight:600,background:`${wtType.color}22`,color:wtType.color,marginBottom:16}}>{wtType.emoji} {activeWorkout}</div>
            <div style={{margin:"16px auto",position:"relative",display:"inline-block"}}>
              <ProgressRing size={160} stroke={10} progress={Math.min(timer/targetSecs,1)} color={ringColor}>
                <div style={{fontFamily:"Bebas Neue",fontSize:isCountdown?72:60,color:isCountdown?C.coral:C.white,letterSpacing:"0.05em",transition:"font-size 0.1s,color 0.2s"}}>
                  {isCountdown ? remaining : fmt(timer)}
                </div>
                <div style={{fontSize:11,color:isCountdown?C.coral:C.muted,fontWeight:isCountdown?700:400}}>
                  {isCountdown ? "seconds left" : `/ ${wt.time} target`}
                </div>
              </ProgressRing>
              {isCountdown && (
                <div style={{position:"absolute",top:-8,left:"50%",transform:"translateX(-50%)",background:C.coral,color:"white",borderRadius:20,padding:"3px 12px",fontSize:11,fontWeight:700,whiteSpace:"nowrap",boxShadow:`0 0 12px ${C.coral}60`}}>
                  Wrapping up!
                </div>
              )}
            </div>
            <div style={{display:"flex",gap:10,justifyContent:"center",marginBottom:8}}>
              <button onClick={()=>setTimerRunning(!timerRunning)} style={{padding:"12px 28px",borderRadius:12,border:`1px solid ${C.border}`,background:timerRunning?C.surface:wtType.color,color:timerRunning?C.muted:"white",fontFamily:"DM Sans",fontSize:15,fontWeight:700,cursor:"pointer"}}>
                {timerRunning?"⏸ Pause":"▶ Resume"}
              </button>
              <button onClick={()=>{
                setTimerRunning(false);
                setSessionPhase("cooldown");
                setCooldownStep(0); setCooldownTimer(0); setFailureTimer(0);
                setTimeout(()=>{
                  speakCue(AB_FINISHERS[activeWorkout]?.moves[0]?.cue || "Great work. Time for abs and cool-down.");
                  setCooldownRunning(true);
                }, 800);
              }} style={{padding:"12px 20px",borderRadius:12,border:`1.5px solid ${C.border}`,background:"none",color:C.coral,fontFamily:"DM Sans",fontSize:15,fontWeight:700,cursor:"pointer"}}>
                Done ✓
              </button>
            </div>
            <div style={{display:"flex",justifyContent:"center",marginBottom:16}}>
              <button onClick={()=>{ const next = !coachMuted; setCoachMuted(next); if(next) window.speechSynthesis && window.speechSynthesis.cancel(); }} style={{display:"flex",alignItems:"center",gap:6,padding:"7px 16px",borderRadius:20,border:`1px solid ${coachMuted?C.border:C.lavender+"60"}`,background:coachMuted?"none":`${C.lavender}12`,color:coachMuted?C.muted:C.lavender,fontFamily:"DM Sans",fontSize:12,fontWeight:600,cursor:"pointer"}}>
                {coachMuted ? "🔇 Coach off" : "🎙 Coach on"}
              </button>
            </div>
          </div>
          <div style={{padding:"0 20px",display:"flex",flexDirection:"column",gap:10}}>
            <CircuitView phase="active"/>
            <Card accent={C.gold} style={{background:`${C.gold}08`}}>
              <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:6}}>⚡ <span style={{fontSize:13,fontWeight:700,color:C.gold}}>FINISHER</span></div>
              <div style={{fontSize:13,fontWeight:600}}>{wt.finisher.name}</div>
              <div style={{fontSize:12,color:C.muted,marginTop:4}}>{wt.finisher.desc}</div>
            </Card>
            <div style={{height:20}}/>
          </div>
        </div>
      );
    }

    // ── WARMUP PHASE (TAP 1) ──────────────────────────────────────────────────
    if (sessionPhase === "warmup") {
      const currentMove = wt.warmup[warmupStep];
      const remaining   = currentMove ? Math.max(currentMove.secs - warmupTimer, 0) : 0;
      const progress    = currentMove ? warmupTimer / currentMove.secs : 0;
      return (
        <div style={{paddingBottom:80}}>
          <div style={{padding:"48px 20px 24px",textAlign:"center",background:`linear-gradient(180deg,${wtType.color}18,transparent)`}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,borderRadius:20,padding:"6px 14px",fontSize:13,fontWeight:600,background:`${wtType.color}22`,color:wtType.color,marginBottom:16}}>🔥 Warm-Up</div>
            {warmupDone ? (
              <div style={{padding:"20px 0"}}>
                <div style={{fontSize:48,marginBottom:12}}>✅</div>
                <div style={{fontFamily:"Bebas Neue",fontSize:36,color:C.mint,letterSpacing:"0.04em"}}>Warm-Up Complete</div>
                <div style={{fontSize:14,color:C.muted,marginTop:8,marginBottom:24}}>You're primed and ready. Let's go.</div>
                <button onClick={()=>{
                  setSessionPhase("workout");
                  countedRef.current = new Set();
                  spokenTimesRef.current = new Set();
                  lastSpokenRef.current = 0;
                  (async()=>{
                    await speakWorkoutIntro(activeWorkout, oura.readiness);
                    playStartCue();
                    setTimerRunning(true);
                  })();
                }} style={{width:"100%",padding:16,borderRadius:14,border:"none",background:wtType.color,color:C.bg,fontFamily:"DM Sans",fontSize:16,fontWeight:700,cursor:"pointer",boxShadow:`0 0 24px ${wtType.color}40`}}>
                  Tap to Start Workout →
                </button>
              </div>
            ) : currentMove ? (
              <div>
                <div style={{fontFamily:"Bebas Neue",fontSize:36,letterSpacing:"0.04em",marginBottom:8}}>{currentMove.move}</div>
                <div style={{fontSize:13,color:C.muted,fontStyle:"italic",marginBottom:20,padding:"0 20px"}}>{currentMove.cue}</div>
                <div style={{margin:"0 auto 16px"}}>
                  <ProgressRing size={160} stroke={10} progress={progress} color={wtType.color}>
                    <div style={{fontFamily:"Bebas Neue",fontSize:64,color:C.white,letterSpacing:"0.05em"}}>{remaining}</div>
                    <div style={{fontSize:11,color:C.muted}}>seconds</div>
                  </ProgressRing>
                </div>
                <div style={{fontSize:11,color:C.muted,marginBottom:14}}>Move {warmupStep+1} of {wt.warmup.length}</div>
                <button onClick={()=>{
                  clearInterval(warmupIntervalRef.current);
                  const nextStep = warmupStep + 1;
                  if (nextStep < wt.warmup.length) {
                    setWarmupStep(nextStep);
                    setWarmupTimer(0);
                    speakCue(wt.warmup[nextStep].cue);
                  } else {
                    setWarmupRunning(false);
                    setWarmupDone(true);
                    speakCue("Warmup complete. Whenever you are ready, tap to start the workout.");
                  }
                }} style={{padding:"8px 20px",borderRadius:20,border:`1px solid ${C.border}`,background:"none",color:C.muted,fontFamily:"DM Sans",fontSize:12,fontWeight:600,cursor:"pointer"}}>
                  Skip this move →
                </button>
              </div>
            ) : null}
          </div>
          <div style={{padding:"0 20px"}}>
            <SLabel>Warm-Up Sequence</SLabel>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {wt.warmup.map((w,i)=>(
                <div key={i} style={{display:"flex",gap:10,alignItems:"center",padding:"8px 12px",borderRadius:10,background:i===warmupStep?`${wtType.color}18`:C.surface,border:`1px solid ${i===warmupStep?wtType.color:C.border}`}}>
                  <div style={{width:8,height:8,borderRadius:"50%",background:i<warmupStep?C.mint:i===warmupStep?wtType.color:C.border,flexShrink:0}}/>
                  <div style={{flex:1,fontSize:13,fontWeight:i===warmupStep?700:400}}>{w.move}</div>
                  <div style={{fontSize:11,color:i<warmupStep?C.mint:C.muted}}>{i<warmupStep?"✓":`${w.secs}s`}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // ── OVERVIEW (before first tap) ───────────────────────────────────────────
    return (
      <div style={{paddingBottom:80}}>
        <div style={{padding:"48px 20px 24px",background:`linear-gradient(180deg,${wtType.color}18,transparent)`}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:6,borderRadius:20,padding:"6px 14px",fontSize:13,fontWeight:600,background:`${wtType.color}25`,color:wtType.color,marginBottom:16}}>{wtType.emoji} {activeWorkout}</div>
          <div style={{fontFamily:"Bebas Neue",fontSize:52,letterSpacing:"0.04em",lineHeight:1,color:wtType.color}}>{activeWorkout}</div>
          <div style={{fontSize:15,color:C.muted,marginTop:6,fontWeight:500}}>{wtType.tagline}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:14}}>
            {[`⏱ ${wt.time}`,`📊 RPE ${wtType.rpe}`,`📋 ${wt.format}`].map(c=>(
              <div key={c} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:20,padding:"6px 12px",fontSize:12}}>{c}</div>
            ))}
          </div>
          <div style={{marginTop:12}}>
            <div style={{fontSize:11,color:C.muted,marginBottom:6}}>Equipment</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {wt.equipment.map((e,i)=>(
                <div key={i} style={{background:`${wtType.color}18`,color:wtType.color,border:`1px solid ${wtType.color}40`,borderRadius:20,padding:"4px 10px",fontSize:12,fontWeight:500}}>{e}</div>
              ))}
            </div>
          </div>
          {oura.connected&&(
            <div style={{marginTop:14,background:`${C.oura}15`,border:`1px solid ${C.oura}35`,borderRadius:12,padding:"10px 14px",display:"flex",gap:10,alignItems:"center"}}>
              <span>💍</span>
              <div>
                <div style={{fontSize:12,fontWeight:700,color:C.oura}}>Readiness {oura.readiness} · {rLabel.label}</div>
                <div style={{fontSize:11,color:C.muted}}>{rec.type===activeWorkout?"✓ Matches today's recommendation":`Today's rec is ${rec.type} — but you do you`}</div>
              </div>
            </div>
          )}
        </div>
        <div style={{padding:"0 20px",display:"flex",flexDirection:"column",gap:14}}>
          <Card><SLabel>How are you feeling right now?</SLabel><MoodPicker value={moodBefore} onChange={setMoodBefore}/></Card>
          <Card accent={wtType.color}>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:10}}>🔥 <span style={{fontSize:13,fontWeight:700}}>WARM-UP PREVIEW</span></div>
            {wt.warmup.map((w,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderTop:i>0?`1px solid ${C.border}`:"none"}}>
                <div style={{fontSize:13,fontWeight:500}}>{w.move}</div>
                <div style={{fontSize:13,color:wtType.color,fontWeight:600}}>{w.secs}s</div>
              </div>
            ))}
          </Card>
          <CircuitView phase="overview"/>
          <Card accent={C.gold} style={{background:`${C.gold}08`}}>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:6}}>⚡ <span style={{fontSize:13,fontWeight:700,color:C.gold}}>FINISHER</span></div>
            <div style={{fontSize:13,fontWeight:600}}>{wt.finisher.name}</div>
            <div style={{fontSize:12,color:C.muted,marginTop:4}}>{wt.finisher.desc}</div>
          </Card>
          <Card accent={C.gold} style={{background:`${C.gold}06`}}>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8}}>💪 <span style={{fontSize:13,fontWeight:700,color:C.gold}}>AB FINISHER — {AB_FINISHERS[activeWorkout]?.name}</span></div>
            {AB_FINISHERS[activeWorkout]?.moves.map((m,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderTop:i>0?`1px solid ${C.border}`:"none"}}>
                <div style={{fontSize:12}}>{m.name}</div>
                <div style={{fontSize:11,color:C.gold}}>{m.secs===999?"To failure":`${m.secs}s`}</div>
              </div>
            ))}
          </Card>
          <Card>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8}}>🧘 <span style={{fontSize:13,fontWeight:700,color:C.mint}}>COOL-DOWN PREVIEW</span></div>
            {(wt.cooldown||[]).map((s,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderTop:i>0?`1px solid ${C.border}`:"none"}}>
                <div style={{fontSize:12}}>{s.move}</div>
                <div style={{fontSize:11,color:C.mint}}>{s.secs}s</div>
              </div>
            ))}
          </Card>
          <button onClick={()=>{
            setSessionPhase("warmup");
            setWarmupStep(0); setWarmupTimer(0); setWarmupRunning(true);
            speakCue(wt.warmup[0]?.cue || "Let's warm up. Take your time.");
          }} style={{width:"100%",padding:16,borderRadius:14,border:"none",background:wtType.color,color:C.bg,fontFamily:"DM Sans",fontSize:16,fontWeight:700,cursor:"pointer",boxShadow:`0 0 24px ${wtType.color}40`}}>
            Tap to Begin Warm-Up →
          </button>
          <button onClick={()=>{setActiveWorkout(null);setTab("home");}} style={{width:"100%",padding:14,borderRadius:14,border:`1.5px solid ${C.border}`,background:"none",color:C.white,fontFamily:"DM Sans",fontSize:15,fontWeight:600,cursor:"pointer"}}>
            ← Back
          </button>
          <div style={{height:20}}/>
        </div>
      </div>
    );
  };

  const DashboardScreen = () => {
    const completedLogs = logs.filter(l=>l.completed);
    const avgMoodLift = completedLogs.length>0
      ? (completedLogs.reduce((a,l)=>a+(l.moodAfter-l.moodBefore),0)/completedLogs.length).toFixed(1) : 0;
    const typeCounts = Object.keys(WORKOUT_TYPES).reduce((a,t)=>{a[t]=logs.filter(l=>l.type===t&&l.completed).length;return a},{});

    return (
      <div style={{paddingBottom:80}}>
        <div style={{padding:"56px 20px 20px"}}>
          <div style={{fontSize:12,color:C.muted,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:4}}>Your</div>
          <div style={{fontSize:32,fontWeight:700}}>Progress <span style={{color:C.coral}}>Dashboard</span></div>
        </div>

        <div style={{display:"flex",gap:0,padding:"0 20px",marginBottom:20,borderBottom:`1px solid ${C.border}`,overflowX:"auto"}}>
          {["overview","wearables","history"].map(t=>(
            <button key={t} onClick={()=>setDashTab(t)} style={{
              padding:"10px 14px",fontSize:12,fontWeight:600,cursor:"pointer",
              color:dashTab===t?C.coral:C.muted,background:"none",border:"none",
              borderBottom:`2px solid ${dashTab===t?C.coral:"transparent"}`,
              fontFamily:"DM Sans",transition:"all 0.2s",textTransform:"capitalize",whiteSpace:"nowrap",
            }}>{t}</button>
          ))}
        </div>

        {dashTab==="overview"&&(
          <div style={{padding:"0 20px",display:"flex",flexDirection:"column",gap:16}}>
            <div style={{display:"flex",gap:10}}>
              {[
                {val:streak,label:"Streak 🔥",color:C.coral,progress:streak/30},
                {val:totalWorkouts,label:"Sessions 💪",color:C.lavender,progress:totalWorkouts/30},
                {val:`+${avgMoodLift}`,label:"Mood Lift 😄",color:C.mint,progress:parseFloat(avgMoodLift)/4},
              ].map(({val,label,color,progress})=>(
                <div key={label} style={{flex:1,background:C.card,borderRadius:14,padding:"12px 8px",textAlign:"center",border:`1px solid ${color}30`}}>
                  <ProgressRing size={72} stroke={6} progress={progress} color={color}>
                    <div style={{fontFamily:"Bebas Neue",fontSize:22,color}}>{val}</div>
                  </ProgressRing>
                  <div style={{fontSize:9,color:C.muted,marginTop:6,textTransform:"uppercase",letterSpacing:"0.06em"}}>{label}</div>
                </div>
              ))}
            </div>

            <Card>
              <SLabel style={{marginBottom:14}}>Weight Progression (lb)</SLabel>
              {WEIGHT_LOG.map((item,i)=>(
                <div key={i} style={{marginBottom:i<WEIGHT_LOG.length-1?16:0}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <div style={{fontSize:13,fontWeight:600}}>{item.exercise}</div>
                    <div style={{fontSize:11,color:C.gold}}>Goal: {item.goal}lb</div>
                  </div>
                  <div style={{display:"flex",gap:5,alignItems:"flex-end"}}>
                    {item.history.map((w,j)=>{
                      const maxW = item.goal;
                      return (
                        <div key={j} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                          <div style={{fontSize:9,color:C.muted}}>{w}</div>
                          <div style={{width:"100%",height:Math.round((w/maxW)*56),borderRadius:4,background:j===item.history.length-1?C.lavender:`${C.lavender}40`,transition:"height 0.4s"}}/>
                          <div style={{fontSize:8,color:C.muted}}>W{j+1}</div>
                        </div>
                      );
                    })}
                    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,opacity:0.5}}>
                      <div style={{fontSize:9,color:C.gold}}>{item.goal}</div>
                      <div style={{width:"100%",height:56,borderRadius:4,border:`1px dashed ${C.gold}`,background:"none"}}/>
                      <div style={{fontSize:8,color:C.gold}}>Goal</div>
                    </div>
                  </div>
                </div>
              ))}
            </Card>

            <Card>
              <SLabel style={{marginBottom:14}}>Benchmark Progress → Goals</SLabel>
              {BENCHMARKS.map((b,i)=>{
                const isTime = b.name.includes("Time");
                const pct = isTime
                  ? Math.min((b.before-b.current)/(b.before-b.goal),1)
                  : Math.min((b.current-b.before)/(b.goal-b.before),1);
                return (
                  <div key={i} style={{marginBottom:i<BENCHMARKS.length-1?14:0}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                      <div style={{fontSize:13,fontWeight:500}}>{b.name}</div>
                      <div style={{fontSize:12}}>
                        <span style={{color:C.lavender,fontWeight:700}}>{b.current}{b.unit}</span>
                        <span style={{color:C.muted}}> → </span>
                        <span style={{color:C.gold}}>{b.goal}{b.unit}</span>
                      </div>
                    </div>
                    <div style={{position:"relative",height:8,background:C.surface,borderRadius:4,overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${pct*100}%`,background:`linear-gradient(90deg,${C.lavender}90,${C.lavender})`,borderRadius:4,transition:"width 0.5s"}}/>
                    </div>
                    <div style={{fontSize:10,color:C.muted,marginTop:4}}>{Math.round(pct*100)}% of the way to your goal</div>
                  </div>
                );
              })}
            </Card>

            <Card>
              <SLabel style={{marginBottom:14}}>Workout Mix</SLabel>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {Object.entries(typeCounts).map(([type,count])=>(
                  <div key={type} style={{flex:"1 0 45%",background:`${WORKOUT_TYPES[type].color}15`,border:`1px solid ${WORKOUT_TYPES[type].color}35`,borderRadius:10,padding:"10px 12px"}}>
                    <div style={{fontSize:20}}>{WORKOUT_TYPES[type].emoji}</div>
                    <div style={{fontFamily:"Bebas Neue",fontSize:22,color:WORKOUT_TYPES[type].color}}>{count}</div>
                    <div style={{fontSize:11,color:C.muted}}>{type}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {dashTab==="wearables"&&(
          <div style={{padding:"0 20px",display:"flex",flexDirection:"column",gap:16}}>
            <Card accent={C.oura}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
                <span>💍</span><span style={{fontSize:11,color:C.oura,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em"}}>Oura Ring · Today</span>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                <ProgressRing size={90} stroke={7} progress={oura.readiness/100} color={rLabel.color}>
                  <div style={{fontFamily:"Bebas Neue",fontSize:24,color:rLabel.color}}>{oura.readiness}</div>
                  <div style={{fontSize:9,color:C.muted}}>ready</div>
                </ProgressRing>
                <ProgressRing size={90} stroke={7} progress={oura.sleep.score/100} color={C.lavender}>
                  <div style={{fontFamily:"Bebas Neue",fontSize:24,color:C.lavender}}>{oura.sleep.score}</div>
                  <div style={{fontSize:9,color:C.muted}}>sleep</div>
                </ProgressRing>
                <ProgressRing size={90} stroke={7} progress={oura.activityScore/100} color={C.watch}>
                  <div style={{fontFamily:"Bebas Neue",fontSize:24,color:C.watch}}>{oura.activityScore}</div>
                  <div style={{fontSize:9,color:C.muted}}>activity</div>
                </ProgressRing>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
                {[{l:"HRV",v:`${oura.hrv}ms`,c:C.lavender},{l:"Resting HR",v:`${oura.restingHR}bpm`,c:C.coral},{l:"Sleep",v:oura.sleep.duration,c:C.mint},{l:"REM",v:oura.sleep.rem,c:C.lavender},{l:"Deep",v:oura.sleep.deep,c:C.oura},{l:"Temp Δ",v:`${oura.tempDeviation>0?"+":""}${oura.tempDeviation}°`,c:C.mint}].map(({l,v,c})=>(
                  <div key={l} style={{background:C.surface,borderRadius:10,padding:"8px 10px"}}>
                    <div style={{fontSize:13,fontWeight:700,color:c}}>{v}</div>
                    <div style={{fontSize:9,color:C.muted,marginTop:2,textTransform:"uppercase",letterSpacing:"0.08em"}}>{l}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <SLabel style={{marginBottom:12}}>7-Day Readiness Trend</SLabel>
              <div style={{display:"flex",gap:4,alignItems:"flex-end",height:80}}>
                {oura.readinessPrev.map((r,i)=>{
                  const isToday=i===oura.readinessPrev.length-1;
                  const rl=getReadinessLabel(r);
                  return (
                    <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                      <div style={{fontSize:9,color:rl.color,fontWeight:700}}>{r}</div>
                      <div style={{width:"100%",height:Math.round((r/100)*68),borderRadius:4,background:isToday?rl.color:`${rl.color}40`}}/>
                      <div style={{fontSize:9,color:C.muted}}>D{i+1}</div>
                    </div>
                  );
                })}
              </div>
              <div style={{marginTop:14,display:"flex",gap:4,alignItems:"flex-end",height:56}}>
                {oura.hrvPrev.map((h,i)=>{
                  const maxH=Math.max(...oura.hrvPrev);
                  const isToday=i===oura.hrvPrev.length-1;
                  return (
                    <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                      <div style={{fontSize:9,color:C.lavender}}>{h}</div>
                      <div style={{width:"100%",height:Math.round((h/maxH)*46),borderRadius:4,background:isToday?C.lavender:`${C.lavender}40`}}/>
                    </div>
                  );
                })}
              </div>
              <div style={{fontSize:10,color:C.muted,marginTop:4}}>HRV (ms) · 7-day trend</div>
            </Card>

            <Card style={{borderStyle:"dashed",borderColor:`${C.watch}50`,background:`${C.watch}06`}}>
              <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:12}}>
                <span style={{fontSize:28}}>⌚</span>
                <div>
                  <div style={{fontSize:14,fontWeight:700,color:C.watch}}>Apple Watch · Coming in Native App</div>
                  <div style={{fontSize:12,color:C.muted,marginTop:2}}>Live HR zones, calorie rings, HealthKit sync</div>
                </div>
              </div>
              {["Live heart rate zones during workout","Activity ring progress in real time","Workout auto-detection + Apple Health export","Push notifications: rest day flags, streak alerts","Combined Oura + Apple Health readiness score"].map((item,i)=>(
                <div key={i} style={{display:"flex",gap:8,padding:"5px 0",borderTop:i>0?`1px solid ${C.border}`:"none"}}>
                  <span style={{color:C.watch,fontSize:12}}>◦</span>
                  <span style={{fontSize:12,color:C.muted}}>{item}</span>
                </div>
              ))}
            </Card>
          </div>
        )}

        {dashTab==="history"&&(
          <div style={{padding:"0 20px",display:"flex",flexDirection:"column",gap:10}}>
            {logs.map((log,i)=>(
              <div key={i} style={{background:C.card,borderRadius:14,padding:14,borderLeft:`3px solid ${WORKOUT_TYPES[log.type]?.color||C.coral}`,border:`1px solid ${C.border}`,borderLeftWidth:3,borderLeftColor:WORKOUT_TYPES[log.type]?.color||C.coral}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                  <div>
                    <div style={{fontSize:14,fontWeight:700}}>{log.type}</div>
                    <div style={{fontSize:11,color:C.muted}}>{log.date} · {log.duration}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:16}}>{MOODS[log.moodBefore]?.split(" ")[0]} → {MOODS[log.moodAfter]?.split(" ")[0]}</div>
                    {log.watchCalories&&<div style={{fontSize:11,color:C.watch}}>⌚ {log.watchCalories} cal</div>}
                  </div>
                </div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  <div style={{fontSize:11,padding:"3px 8px",borderRadius:20,background:log.completed?`${C.mint}20`:`${C.coral}20`,color:log.completed?C.mint:C.coral}}>
                    {log.completed?"✓ Complete":"Partial"}
                  </div>
                  {log.ouraReadiness&&<div style={{fontSize:11,padding:"3px 8px",borderRadius:20,background:`${C.oura}15`,color:C.oura}}>💍 {log.ouraReadiness} ready</div>}
                  {log.notes&&<div style={{fontSize:11,color:C.muted,fontStyle:"italic"}}>"{log.notes}"</div>}
                </div>
              </div>
            ))}
            <div style={{height:10}}/>
          </div>
        )}
      </div>
    );
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${C.bg}; font-family: 'DM Sans', sans-serif; color: ${C.white}; -webkit-font-smoothing: antialiased; }
    input, textarea, button { font-family: 'DM Sans', sans-serif; }

    /* ── RESPONSIVE SHELL ───────────────────────────────────────────────────── */

    /* Phone portrait — default, single column, max 430px */
    .ff-shell { max-width: 430px; margin: 0 auto; min-height: 100dvh; background: ${C.bg}; position: relative; }
    .ff-nav   { max-width: 430px; }

    /* Tablet / landscape phone — wider single column */
    @media (min-width: 600px) {
      .ff-shell { max-width: 600px; }
      .ff-nav   { max-width: 600px; }
    }

    /* Desktop / TV — two-column layout */
    @media (min-width: 1024px) {
      body { overflow: hidden; }
      .ff-shell {
        max-width: 100vw; width: 100vw; height: 100dvh;
        display: grid;
        grid-template-columns: 380px 1fr;
        grid-template-rows: 1fr auto;
        overflow: hidden;
      }
      .ff-main  { grid-column: 1; grid-row: 1; overflow-y: auto; padding-bottom: 80px; }
      .ff-stage { grid-column: 2; grid-row: 1 / 3; background: ${C.surface}; border-left: 1px solid ${C.border}; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 48px; overflow-y: auto; }
      .ff-nav   { grid-column: 1; grid-row: 2; position: relative; transform: none; left: auto; width: 100%; max-width: 100%; border-top: 1px solid ${C.border}; }
      /* Hide nav labels on TV, show only icons */
      .ff-nav button span:last-child { display: none; }
      .ff-nav button { padding: 12px 0; }
    }

    /* Large TV (1080p+) — scale everything up */
    @media (min-width: 1440px) {
      .ff-shell { grid-template-columns: 480px 1fr; }
      .ff-stage { padding: 64px 80px; }
    }

    /* ── TV STAGE ELEMENTS ──────────────────────────────────────────────────── */
    .tv-timer-label  { font-family: 'Bebas Neue', sans-serif; font-size: clamp(120px, 18vw, 220px); letter-spacing: 0.04em; line-height: 1; }
    .tv-workout-name { font-family: 'Bebas Neue', sans-serif; font-size: clamp(48px, 6vw, 96px); letter-spacing: 0.04em; line-height: 1; }
    .tv-cue-text     { font-size: clamp(18px, 2vw, 28px); line-height: 1.5; max-width: 600px; text-align: center; }
    .tv-move-card    { background: ${C.card}; border-radius: 16px; padding: 20px 24px; border: 1px solid ${C.border}; width: 100%; }
    .tv-move-name    { font-family: 'Bebas Neue', sans-serif; font-size: clamp(22px, 2.5vw, 36px); letter-spacing: 0.03em; }
    .tv-circuit-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; margin-top: 24px; }
  `;

  const NAV = [
    {id:"home",    icon:"🏠", label:"Home"    },
    {id:"workout", icon:"💪", label:"Workout" },
    {id:"goals",   icon:"🎯", label:"Goals"   },
    {id:"dashboard",icon:"📊",label:"Progress"},
  ];

  // ── TV STAGE — shown in right panel on large screens ─────────────────────────
  const TVStage = () => {
    if (!activeWorkout || !wt) return (
      <div className="ff-stage" style={{color:C.muted,textAlign:"center"}}>
        <div style={{fontSize:80,marginBottom:24}}>💪</div>
        <div className="tv-workout-name" style={{color:C.white,marginBottom:16}}>Focused Flow</div>
        <div className="tv-cue-text" style={{color:C.muted}}>Select a workout to begin your session.</div>
      </div>
    );

    if (sessionPhase === "warmup" && !warmupDone) {
      const currentMove = wt.warmup[warmupStep];
      const remaining = currentMove ? Math.max(currentMove.secs - warmupTimer, 0) : 0;
      return (
        <div className="ff-stage">
          <div style={{fontSize:14,color:wtType.color,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.12em",marginBottom:16}}>🔥 Warm-Up · Move {warmupStep+1} of {wt.warmup.length}</div>
          <div className="tv-workout-name" style={{color:wtType.color,marginBottom:8}}>{currentMove?.move}</div>
          <div className="tv-timer-label" style={{color:C.white}}>{remaining}</div>
          <div style={{fontSize:16,color:C.muted,marginBottom:32}}>seconds</div>
          <div className="tv-cue-text" style={{color:C.muted,fontStyle:"italic"}}>"{currentMove?.cue}"</div>
          <div style={{marginTop:40,width:"100%"}}>
            {wt.warmup.map((w,i)=>(
              <div key={i} style={{display:"flex",gap:12,alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.border}`}}>
                <div style={{width:10,height:10,borderRadius:"50%",background:i<warmupStep?C.mint:i===warmupStep?wtType.color:C.border,flexShrink:0}}/>
                <div style={{flex:1,fontSize:18,fontWeight:i===warmupStep?700:400,color:i===warmupStep?C.white:C.muted}}>{w.move}</div>
                <div style={{fontSize:16,color:i<warmupStep?C.mint:C.muted}}>{i<warmupStep?"✓":`${w.secs}s`}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (sessionPhase === "workout") {
      const targetSecs = parseInt(wt.time) * 60;
      const remaining  = targetSecs - timer;
      const isCountdown = timerRunning && remaining > 0 && remaining <= 10;
      const allMoves   = wt.circuits.flatMap(c => c.moves).filter(m => m.cue);
      const currentMoveIdx = Math.floor((timer / targetSecs) * allMoves.length);
      const currentMove = allMoves[Math.min(currentMoveIdx, allMoves.length-1)];
      return (
        <div className="ff-stage">
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:24}}>
            <span style={{fontSize:28}}>{wtType.emoji}</span>
            <div className="tv-workout-name" style={{color:wtType.color}}>{activeWorkout}</div>
          </div>
          <div className="tv-timer-label" style={{color:isCountdown?C.coral:C.white,transition:"color 0.3s"}}>
            {isCountdown ? remaining : fmt(timer)}
          </div>
          <div style={{fontSize:18,color:isCountdown?C.coral:C.muted,marginBottom:32,fontWeight:isCountdown?700:400}}>
            {isCountdown ? "⚡ WRAPPING UP" : `/ ${wt.time} target`}
          </div>
          {currentMove && (
            <div className="tv-move-card" style={{marginBottom:24,borderColor:`${wtType.color}40`}}>
              <div style={{fontSize:13,color:wtType.color,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:8}}>Current Focus</div>
              <div className="tv-move-name" style={{color:C.white,marginBottom:6}}>{currentMove.name}</div>
              <div className="tv-cue-text" style={{color:C.muted,fontSize:18,fontStyle:"italic"}}>"{currentMove.cue}"</div>
            </div>
          )}
          <div className="tv-circuit-grid">
            {wt.circuits.map((c,i)=>(
              <div key={i} style={{background:C.card,borderRadius:12,padding:"14px 16px",border:`1px solid ${C.border}`}}>
                <div style={{fontSize:13,color:wtType.color,fontWeight:700,marginBottom:8}}>{c.name.split("—")[0]}</div>
                {c.moves.filter(m=>m.cue).map((m,j)=>(
                  <div key={j} style={{fontSize:14,color:C.muted,padding:"3px 0",borderTop:j>0?`1px solid ${C.border}`:"none"}}>{m.name}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (sessionPhase === "cooldown") {
      const abMoves = AB_FINISHERS[activeWorkout]?.moves || [];
      const cdMoves = wt.cooldown || [];
      const allMoves = [...abMoves, ...cdMoves];
      const currentMove = allMoves[cooldownStep];
      const isAbPhase = cooldownStep < abMoves.length;
      const isFailure = currentMove?.secs === 999;
      const timeLeft = currentMove ? Math.max(currentMove.secs - cooldownTimer, 0) : 0;
      return (
        <div className="ff-stage">
          <div style={{fontSize:14,color:isAbPhase?C.gold:C.mint,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.12em",marginBottom:16}}>
            {isAbPhase?"⚡ Ab Finisher":"🧘 Cool-Down"} · {cooldownStep+1} of {allMoves.length}
          </div>
          <div className="tv-workout-name" style={{color:isAbPhase?C.gold:C.mint,marginBottom:8}}>{currentMove?.name}</div>
          <div className="tv-timer-label" style={{color:isFailure?C.coral:C.white}}>
            {isFailure ? fmt(failureTimer) : timeLeft}
          </div>
          <div style={{fontSize:18,color:C.muted,marginBottom:32}}>{isFailure?"HOLD IT":"seconds"}</div>
          <div className="tv-cue-text" style={{color:C.muted,fontStyle:"italic"}}>"{currentMove?.cue}"</div>
          <div style={{marginTop:40,width:"100%"}}>
            {allMoves.map((m,i)=>(
              <div key={i} style={{display:"flex",gap:12,alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.border}`}}>
                <div style={{width:10,height:10,borderRadius:"50%",background:i<cooldownStep?C.mint:i===cooldownStep?isAbPhase?C.gold:C.mint:C.border,flexShrink:0}}/>
                <div style={{flex:1,fontSize:16,fontWeight:i===cooldownStep?700:400,color:i===cooldownStep?C.white:C.muted}}>{m.name}</div>
                <div style={{fontSize:14,color:i<cooldownStep?C.mint:C.muted}}>{i<cooldownStep?"✓":m.secs===999?"To failure":`${m.secs}s`}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Overview / warmup done
    return (
      <div className="ff-stage">
        <div style={{fontSize:80,marginBottom:24}}>{wtType.emoji}</div>
        <div className="tv-workout-name" style={{color:wtType.color,marginBottom:8}}>{activeWorkout}</div>
        <div className="tv-cue-text" style={{color:C.muted,marginBottom:32}}>{wtType.tagline}</div>
        <div style={{display:"flex",gap:16,flexWrap:"wrap",justifyContent:"center",marginBottom:32}}>
          {[`⏱ ${wt.time}`,`📊 RPE ${wtType.rpe}`,...wt.equipment.map(e=>`🏋️ ${e}`)].map(c=>(
            <div key={c} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:20,padding:"10px 20px",fontSize:16}}>{c}</div>
          ))}
        </div>
        {warmupDone && (
          <div style={{fontSize:20,color:C.mint,fontWeight:700}}>✓ Warm-up complete — tap Start Workout on your phone</div>
        )}
      </div>
    );
  };

  return (
    <>
      <style>{css}</style>
      {showCoach     && <CoachModal/>}
      {showGoalPicker && <GoalPickerModal/>}
      <div className="ff-shell">
        <div className="ff-main" style={{minHeight:"100dvh"}}>
        {tab==="home"      && <HomeScreen/>}
        {tab==="workout"   && <WorkoutScreen/>}
        {tab==="goals"     && <GoalsScreen/>}
        {tab==="dashboard" && <DashboardScreen/>}
        </div>
        <TVStage/>
        <nav className="ff-nav" style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",background:C.surface,borderTop:`1px solid ${C.border}`,display:"flex",zIndex:100,padding:"8px 0 12px"}}>
          {NAV.map(item=>(
            <button key={item.id} onClick={()=>setTab(item.id)} style={{
              flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,
              background:"none",border:"none",cursor:"pointer",padding:"4px 0",
              color:tab===item.id?C.coral:C.muted,fontFamily:"DM Sans",fontSize:10,transition:"color 0.2s",
            }}>
              <span style={{fontSize:19}}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
