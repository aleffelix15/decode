export function shuffle(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Posições 0..n-1 embaralhadas, nunca já na ordem certa. */
export function shuffleUnsolved(n) {
  const solved = Array.from({ length: n }, (_, i) => i);
  let order;
  do order = shuffle(solved);
  while (order.every((v, i) => v === i));
  return order;
}
