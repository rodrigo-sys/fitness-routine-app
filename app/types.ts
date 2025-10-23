export type Exercise = {
  name: string;
  sets: number;
  repetitions?: number;
  duration?: number;
};

export type Routine = {
  name: string;
  exercises: Exercise[];
};
