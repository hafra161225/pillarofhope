export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export type AdminUser = {
  id: number;
  name: string;
  email: string;
};

export type ContentItem = {
  id: number;
  slug: string;
  title: string;
  description: string;
  details: string[];
  image: string;
  href: string;
  hrefLabel: string;
  sortOrder: number;
  published: boolean;
};

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(path, {
      ...options,
      headers,
      credentials: 'same-origin',
    });
  } catch {
    throw new ApiError(0, 'The admin service is not running.');
  }

  const data: unknown = await response.json().catch(() => ({}));
  const record = typeof data === 'object' && data !== null ? (data as { error?: unknown }) : {};
  if (!response.ok) {
    const message = typeof record.error === 'string' ? record.error : 'That request could not be completed.';
    throw new ApiError(response.status, message);
  }

  return data as T;
}
