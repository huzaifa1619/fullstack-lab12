import { useState } from 'react';
import { API_URL } from '../config';
import Button from './ui/Button';
import ErrorMessage from './ui/ErrorMessage';

function NewPostForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const canSubmit = Boolean(title.trim() && body.trim() && !saving);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSubmit) return;

    setSaving(true);
    setError('');
    const draft = { title: title.trim(), body: body.trim() };

    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      if (!response.ok) throw new Error(`Request failed (HTTP ${response.status}).`);

      const createdPost = await response.json();
      onCreated({
        ...draft,
        id: `local-${crypto.randomUUID()}`,
        apiId: createdPost.id,
      });
      setTitle('');
      setBody('');
    } catch (error) {
      setError(`Could not add post. ${error.message}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Post title"
          disabled={saving}
        />
      </label>
      <label>
        Body
        <textarea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Write your post"
          rows={3}
          disabled={saving}
        />
      </label>
      {error && <ErrorMessage message={error} />}
      <div className="post-form-footer">
        <Button disabled={!canSubmit} type="submit">{saving ? 'Saving...' : 'Add post'}</Button>
        <span>Changes last for this session.</span>
      </div>
    </form>
  );
}

export default NewPostForm;
