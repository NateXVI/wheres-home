export function shuffleArray<T>(array: T[]): T[] {
  const clone = [...array];
  const shuffled = [];
  while (clone.length > 0) {
    const index = Math.floor(Math.random() * clone.length);
    shuffled.push(clone[index]!);
    clone.splice(index, 1);
  }
  return shuffled;
}
