/** Naive TS → JS: drops interfaces/type aliases, annotations, generics and `as` casts. Demo-grade only. */
export function stripTypes(src: string): string {
  return src
    .replace(/^\s*(export\s+)?interface\s+\w+[^{]*\{[\s\S]*?^\s*\}\s*$/gm, '')
    .replace(/^\s*(export\s+)?type\s+\w+[^=]*=[^;]*;?\s*$/gm, '')
    .replace(/\s+as\s+[A-Za-z_][\w<>[\]|, ]*/g, '')
    .replace(/(\bfunction\s+\w+|\w+\s*=\s*)<[^>()]*>(?=\s*\()/g, '$1')
    .replace(/\)\s*:\s*[A-Za-z_][\w<>[\]|, .]*(?=\s*(\{|=>))/g, ')')
    .replace(
      /([\w$\]])\??\s*:\s*(?:readonly\s+)?[A-Za-z_][\w.]*(?:<[^>]*>)?(?:\[\])*(?:\s*\|\s*[A-Za-z_][\w.]*(?:\[\])*)*(?=\s*[,)=;\n])/g,
      '$1',
    );
}
