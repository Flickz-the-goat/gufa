export type TodoList = {
  name: string;
  completed: boolean;
}[];

export const dailyTodos: TodoList = [
  "Ganesh Tapasya",
  "Panchabhuta Kriya",
  "Navgraha mantras",
  "Devi Stuti",
  "Workout",
  "Purana Reading",
  "Pitru Shanti",
  "Yogamaya Kriya",
].map((name) => ({ name, completed: false }));
