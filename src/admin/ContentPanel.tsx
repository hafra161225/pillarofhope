import { FormEvent, useEffect, useState } from 'react';
import { ApiError, api, type ContentItem } from './api';

type Kind = 'stories' | 'programs';

type Draft = {
  title: string;
  slug: string;
  description: string;
  details: string;
  image: string;
  href: string;
  hrefLabel: string;
  sortOrder: string;
  published: boolean;
};

const emptyDraft: Draft = {
  title: '',
  slug: '',
  description: '',
  details: '',
  image: '/assets/uploads/106947.jpg',
  href: '/',
  hrefLabel: '',
  sortOrder: '1',
  published: true,
};

type Props = {
  kind: Kind;
  onUnauthorized: () => void;
};

export function ContentPanel({ kind, onUnauthorized }: Props) {
  const label = kind === 'stories' ? 'story' : 'program';
  const [items, setItems] = useState<ContentItem[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [slugEdited, setSlugEdited] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const data = await api<Record<Kind, ContentItem[]>>(`/api/admin/${kind}`);
      setItems(data[kind]);
    } catch (caught) {
      if (caught instanceof ApiError && caught.status === 401) {
        onUnauthorized();
        return;
      }
      setError(caught instanceof Error ? caught.message : 'The list could not be loaded.');
    }
  };

  useEffect(() => {
    void load();
  }, [kind]);

  const startNew = () => {
    setEditingId(null);
    setSlugEdited(false);
    setError('');
    setNotice('');
    setDraft({ ...emptyDraft, sortOrder: String(items.length + 1) });
  };

  const startEdit = (item: ContentItem) => {
    setEditingId(item.id);
    setSlugEdited(true);
    setError('');
    setNotice('');
    setDraft({
      title: item.title,
      slug: item.slug,
      description: item.description,
      details: item.details.join('\n\n'),
      image: item.image,
      href: item.href,
      hrefLabel: item.hrefLabel,
      sortOrder: String(item.sortOrder),
      published: item.published,
    });
  };

  const update = (patch: Partial<Draft>) => {
    setDraft((current) => (current ? { ...current, ...patch } : current));
  };

  const upload = async (file: File) => {
    setError('');
    const body = new FormData();
    body.set('image', file);
    try {
      const data = await api<{ path: string }>('/api/admin/upload', { method: 'POST', body });
      update({ image: data.path });
    } catch (caught) {
      if (caught instanceof ApiError && caught.status === 401) {
        onUnauthorized();
        return;
      }
      setError(caught instanceof Error ? caught.message : 'The image could not be uploaded.');
    }
  };

  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!draft) return;
    setSaving(true);
    setError('');
    setNotice('');
    const payload = {
      title: draft.title,
      slug: draft.slug,
      description: draft.description,
      details: draft.details.split(/\n\s*\n/).map((paragraph) => paragraph.trim()),
      image: draft.image,
      href: draft.href,
      hrefLabel: draft.hrefLabel,
      sortOrder: Number(draft.sortOrder),
      published: draft.published,
    };

    try {
      if (editingId === null) {
        await api(`/api/admin/${kind}`, { method: 'POST', body: JSON.stringify(payload) });
      } else {
        await api(`/api/admin/${kind}/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
      }
      setDraft(null);
      setNotice('Saved.');
      await load();
    } catch (caught) {
      if (caught instanceof ApiError && caught.status === 401) {
        onUnauthorized();
        return;
      }
      setError(caught instanceof Error ? caught.message : 'That item could not be saved.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item: ContentItem) => {
    if (!window.confirm(`Remove “${item.title}”?`)) return;
    setError('');
    try {
      await api(`/api/admin/${kind}/${item.id}`, { method: 'DELETE' });
      if (editingId === item.id) setDraft(null);
      await load();
    } catch (caught) {
      if (caught instanceof ApiError && caught.status === 401) {
        onUnauthorized();
        return;
      }
      setError(caught instanceof Error ? caught.message : 'That item could not be removed.');
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-panel-head">
        <div>
          <h1>{kind === 'stories' ? 'Stories' : 'Programs'}</h1>
          <p>Changes appear on the public site after you save them.</p>
        </div>
        <button type="button" className="btn-primary" onClick={startNew}>
          {`Add ${label}`}
        </button>
      </div>

      {error ? <p className="admin-banner admin-banner-error">{error}</p> : null}
      {notice ? <p className="admin-banner">{notice}</p> : null}

      {draft ? (
        <form className="admin-form" onSubmit={save}>
          <h2>{editingId === null ? `New ${label}` : `Edit ${label}`}</h2>
          <label>
            Title
            <input
              value={draft.title}
              onChange={(event) => {
                const title = event.target.value;
                update({
                  title,
                  slug: slugEdited ? draft.slug : slugify(title),
                });
              }}
              required
            />
          </label>
          <label>
            Address
            <input
              value={draft.slug}
              onChange={(event) => {
                setSlugEdited(true);
                update({ slug: event.target.value });
              }}
              required
            />
          </label>
          <label className="admin-span">
            Summary
            <textarea value={draft.description} onChange={(event) => update({ description: event.target.value })} rows={3} required />
          </label>
          <label className="admin-span">
            Paragraphs
            <textarea value={draft.details} onChange={(event) => update({ details: event.target.value })} rows={8} required />
            <span>Leave a blank line between paragraphs.</span>
          </label>
          <label>
            Image path
            <input value={draft.image} onChange={(event) => update({ image: event.target.value })} required />
          </label>
          <label>
            Upload a photo
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void upload(file);
              }}
            />
          </label>
          {draft.image ? <img className="admin-preview admin-span" src={draft.image} alt="" /> : null}
          <label>
            Button link
            <input value={draft.href} onChange={(event) => update({ href: event.target.value })} required />
          </label>
          <label>
            Button label
            <input value={draft.hrefLabel} onChange={(event) => update({ hrefLabel: event.target.value })} required />
          </label>
          <label>
            Order
            <input
              type="number"
              min={0}
              max={9999}
              value={draft.sortOrder}
              onChange={(event) => update({ sortOrder: event.target.value })}
              required
            />
          </label>
          <label className="admin-check">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(event) => update({ published: event.target.checked })}
            />
            Show on the site
          </label>
          <div className="admin-form-actions admin-span">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button type="button" className="admin-text-button" onClick={() => setDraft(null)}>
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      <div className="admin-list">
        {items.length === 0 ? <p className="admin-empty">Nothing here yet.</p> : null}
        {items.map((item) => (
          <article key={item.id} className="admin-row">
            <img src={item.image} alt="" />
            <div>
              <h3>{item.title}</h3>
              <p>{item.published ? 'On the site' : 'Hidden'}</p>
            </div>
            <div className="admin-row-actions">
              <button type="button" onClick={() => startEdit(item)}>
                Edit
              </button>
              <button type="button" onClick={() => void remove(item)}>
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
