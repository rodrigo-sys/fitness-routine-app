import { Routine } from "@/src/types";

export const mockRoutines: Routine[] = [
  {
    name: "Indoor Basics",
    description: "Quick bodyweight routine",
    exercises: [
      { name: "Plank", sets: 3, repetitions: 1, duration: 30 },
      { name: "Push-ups", sets: 3, repetitions: 10 },
      { name: "Squats", sets: 3, repetitions: 15 },
      { name: "Lunges", sets: 3, repetitions: 10 },
    ],
  },
  {
    name: "Morning Mobility",
    description: "Light warmup to start the day",
    exercises: [
      { name: "Jumping Jacks", sets: 2, repetitions: 20 },
      { name: "Mountain Climbers", sets: 3, repetitions: 20, duration: 30 },
      { name: "Burpees", sets: 3, repetitions: 8 },
    ],
  },
  {
    name: "Core Focus",
    description: "Short core session",
    exercises: [
      { name: "Plank", sets: 3, repetitions: 1, duration: 45 },
      { name: "Crunches", sets: 3, repetitions: 15 },
      { name: "Leg Raises", sets: 3, repetitions: 12 },
    ],
  },
];
