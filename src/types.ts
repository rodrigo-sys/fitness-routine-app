export type Exercise = {
  name: string;
  sets: number;
  repetitions?: number;
  duration?: number;
};

export type RoutineDetails = {
  name: string;
  description?: string;
};

export type Routine = RoutineDetails & {
  exercises: Exercise[];
};

