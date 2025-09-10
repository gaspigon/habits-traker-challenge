export type Habit = {
  id: string;
  title: string;
};

export type Progress = {
  [date: string]: string[]; 
};