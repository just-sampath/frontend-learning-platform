// Week 3 day 5 planted bug.
// Original order of products is destroyed. Copy this into a scratch file and repair it.

export const products = [
  { id: "p1", name: "Lamp", price: 40 },
  { id: "p2", name: "Chair", price: 120 },
  { id: "p3", name: "Desk", price: 90 },
];

export function byPriceAscending(list) {
  return list.sort((a, b) => a.price - b.price);
}
