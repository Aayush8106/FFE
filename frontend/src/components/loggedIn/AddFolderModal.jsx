import { useState } from 'react';

function AddFolderModal({ onClose, parentFolderId, onCreated }) {
  const [folderName, setFolderName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const name = folderName.trim();
    if (!name || isSaving) return;

    setIsSaving(true);
    setError('');

    try {
      const response = await fetch('/api/folders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, parentFolderId }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Could not create folder.');
        return;
      }

      onCreated();
      onClose();
    } catch {
      setError('Could not reach the folder API. Try again.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="auth-overlay">
      <div className="auth-modal add-folder-modal" role="dialog" aria-modal="true" aria-labelledby="add-folder-title">
        <h2 id="add-folder-title">Add Folder</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" className="form-control" placeholder="Folder name" aria-label="Folder name" value={folderName} onChange={(event) => setFolderName(event.target.value)} disabled={isSaving} />

          {error && <p className="text-danger mt-2 mb-0" role="alert">{error}</p>}

          <div className="add-folder-actions gap-2 mt-3">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSaving}>
              Cancel
            </button>

            <button type="submit" className="btn btn-danger" disabled={!folderName.trim() || isSaving}>
              {isSaving ? 'Adding…' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddFolderModal;