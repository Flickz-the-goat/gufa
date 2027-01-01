import { primaryPractices } from "./primary";
import { additionalPractices } from "./additional";

export { primaryPractices, additionalPractices };

export function findPractice(id: string) {
  return primaryPractices.find((practice) => practice.id === id)
    ?? additionalPractices.find((practice) => practice.id === id);
}

export function practiceHref(id: string) {
  return `/sadhana/${id}`;
}
