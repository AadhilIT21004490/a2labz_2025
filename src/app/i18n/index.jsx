'use client';
import { Children, cloneElement, createContext, isValidElement, useContext } from 'react';
import ar from '@/data/ar.json';

// Translations live in src/data/ar.json, keyed by the English text on the page.
// Text without an entry is shown in English.

const LanguageContext = createContext('en');

/** The language comes from the address: /ar/... is Arabic. */
export function LanguageProvider({ lang, children }) {
  return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>;
}

function translate(text, lang) {
  if (lang !== 'ar' || typeof text !== 'string') return text;
  const key = text.replace(/\s+/g, ' ').replace(/’/g, "'").trim();
  if (!key || !Object.hasOwn(ar, key)) return text;
  return text.match(/^\s*/)[0] + ar[key] + text.match(/\s*$/)[0];
}

export function useLanguage() {
  const lang = useContext(LanguageContext);
  return { lang, t: text => translate(text, lang) };
}

/** Translates every piece of text written directly inside it. */
export function Translate({ children }) {
  const { t } = useLanguage();
  const walk = nodes =>
    Children.map(nodes, node => {
      if (typeof node === 'string') return t(node);
      if (!isValidElement(node) || node.props.children == null) return node;
      if (typeof node.props.children === 'function') return node;
      return cloneElement(node, undefined, walk(node.props.children));
    });
  return <>{walk(children)}</>;
}
