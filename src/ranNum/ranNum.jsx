export function getRandom1to6() {
  const array = new Uint8Array(1);
  crypto.getRandomValues(array);
  return (array[0] % 6) + 1;
}