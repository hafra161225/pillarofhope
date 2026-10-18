import { useEffect, useState } from 'react';
import { programs as fallbackPrograms, type Program } from './programs';
import { stories as fallbackStories, type Story } from './stories';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isContent(value: unknown): value is Story {
  if (!isRecord(value)) return false;
  return (
    typeof value.slug === 'string' &&
    typeof value.title === 'string' &&
    typeof value.description === 'string' &&
    typeof value.image === 'string' &&
    typeof value.href === 'string' &&
    typeof value.hrefLabel === 'string' &&
    Array.isArray(value.details) &&
    value.details.every((item) => typeof item === 'string')
  );
}

async function loadPublished<T>(path: string, key: string, fallback: T[], guard: (value: unknown) => value is T) {
  try {
    const response = await fetch(path);
    if (!response.ok) return fallback;
    const data: unknown = await response.json();
    if (!isRecord(data) || !Array.isArray(data[key])) return fallback;
    const items = data[key].filter(guard);
    if (items.length !== data[key].length) return fallback;
    return items;
  } catch {
    return fallback;
  }
}

export function useStories() {
  const [stories, setStories] = useState(fallbackStories);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadPublished('/api/stories', 'stories', fallbackStories, isContent).then((items) => {
      if (cancelled) return;
      setStories(items);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { stories, ready };
}

export function usePrograms() {
  const [programs, setPrograms] = useState<Program[]>(fallbackPrograms);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadPublished('/api/programs', 'programs', fallbackPrograms, isContent).then((items) => {
      if (cancelled) return;
      setPrograms(items);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { programs, ready };
}
