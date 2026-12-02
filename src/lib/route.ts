import { notFound } from 'next/navigation';

export function requireLanguage(language: string) {
  if (language !== 'en' && language !== 'ar') notFound();
  return language;
}
