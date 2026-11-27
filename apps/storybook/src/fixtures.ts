/** Shared sample content for stories (a blog post about ropes). */

export const ROPE_TS = `// A rope: balanced tree of string chunks.
interface Leaf { kind: 'leaf'; text: string }
interface Node { kind: 'node'; left: Rope; right: Rope; weight: number }
type Rope = Leaf | Node;

export function split(r: Rope, i: number): [Rope, Rope] {
  if (r.kind === 'leaf') {
    return [leaf(r.text.slice(0, i)), leaf(r.text.slice(i))];
  }
  if (i < r.weight) {
    const [a, b] = split(r.left, i);
    return [a, concat(b, r.right)];
  }
  const [a, b] = split(r.right, i - r.weight);
  return [concat(r.left, a), b];
}
`;

export const ROPE_RS = `// Same split, in Rust.
pub fn split(r: Rope, i: usize) -> (Rope, Rope) {
    match r {
        Rope::Leaf(s) => (Rope::leaf(&s[..i]), Rope::leaf(&s[i..])),
        Rope::Node { left, right, weight } if i < weight => {
            let (a, b) = split(*left, i);
            (a, Rope::concat(b, *right))
        }
        Rope::Node { left, right, weight } => {
            let (a, b) = split(*right, i - weight);
            (Rope::concat(*left, a), b)
        }
    }
}
`;

export const ROPE_PY = `# Same split, in Python.
def split(r, i):
    if r.is_leaf:
        return leaf(r.text[:i]), leaf(r.text[i:])
    if i < r.weight:
        a, b = split(r.left, i)
        return a, concat(b, r.right)
    a, b = split(r.right, i - r.weight)
    return concat(r.left, a), b
`;

export const BEFORE = `function insert(s, i, t) {
  return s.slice(0, i) + t + s.slice(i);
}
`;

export const AFTER = `function insert(r: Rope, i: number, t: string): Rope {
  const [a, b] = split(r, i);
  return concat(concat(a, leaf(t)), b);
}
`;
