/** The address of a page in the given language: /about or /ar/about. */
export function localPath(path, lang) {
  if (lang !== 'ar' || !path.startsWith('/')) return path;
  return path === '/' ? '/ar' : `/ar${path}`;
}

/** The same address without its language. */
export const basePath = path => path.replace(/^\/ar(?=\/|$)/, '') || '/';
