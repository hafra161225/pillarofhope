import { useEffect, useState } from 'react';
import { ApiError, api, type ContactMessage } from './api';

type Props = {
  onUnauthorized: () => void;
};

export function MessagesPanel({ onUnauthorized }: Props) {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [error, setError] = useState('');
  const [openId, setOpenId] = useState<number | null>(null);

  const load = async () => {
    try {
      const data = await api<{ messages: ContactMessage[] }>('/api/admin/messages');
      setMessages(data.messages);
    } catch (caught) {
      if (caught instanceof ApiError && caught.status === 401) {
        onUnauthorized();
        return;
      }
      setError(caught instanceof Error ? caught.message : 'Messages could not be loaded.');
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const markRead = async (message: ContactMessage) => {
    setOpenId(message.id);
    if (message.isRead) return;
    try {
      await api(`/api/admin/messages/${message.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ isRead: true }),
      });
      setMessages((current) => current.map((item) => (item.id === message.id ? { ...item, isRead: true } : item)));
    } catch (caught) {
      if (caught instanceof ApiError && caught.status === 401) onUnauthorized();
    }
  };

  const remove = async (message: ContactMessage) => {
    if (!window.confirm(`Remove the message from ${message.name}?`)) return;
    try {
      await api(`/api/admin/messages/${message.id}`, { method: 'DELETE' });
      setMessages((current) => current.filter((item) => item.id !== message.id));
    } catch (caught) {
      if (caught instanceof ApiError && caught.status === 401) {
        onUnauthorized();
        return;
      }
      setError(caught instanceof Error ? caught.message : 'That message could not be removed.');
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-panel-head">
        <div>
          <h1>Messages</h1>
          <p>Notes sent from the contact form.</p>
        </div>
      </div>
      {error ? <p className="admin-banner admin-banner-error">{error}</p> : null}
      <div className="admin-list">
        {messages.length === 0 ? <p className="admin-empty">No messages yet.</p> : null}
        {messages.map((message) => (
          <article key={message.id} className="admin-message">
            <button type="button" className="admin-message-summary" onClick={() => void markRead(message)}>
              <strong>{message.name}</strong>
              <span>{message.email}</span>
              <time>{formatWhen(message.createdAt)}</time>
              {message.isRead ? null : <em>New</em>}
            </button>
            {openId === message.id ? (
              <div className="admin-message-body">
                <p>{message.message}</p>
                <button type="button" onClick={() => void remove(message)}>
                  Remove
                </button>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}

function formatWhen(value: string) {
  const date = new Date(value.replace(' ', 'T'));
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}
