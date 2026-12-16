export const toPascalCase = (word: string) => {
  const firstLetter = word.charAt(0).toUpperCase();
  const remainder = word.slice(1);

  return firstLetter + remainder;
};
