import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, FolderPlus, Upload } from 'lucide-react';
import { myMediaData } from '../../data/loggedIn/myMediaData.js';
import AddFolderModal from './AddFolderModal.jsx';
import FolderTile from './FolderTile.jsx';
import './css/MyMedia.css';

const actionIcons = {
  'add-folder': FolderPlus,
  'upload-media': Upload,
};

function MyMedia() {
  const [activeFilter, setActiveFilter] = useState('Media');
  const [isAddFolderOpen, setIsAddFolderOpen] = useState(false);
  const [folderPath, setFolderPath] = useState([]);
  const [folderResult, setFolderResult] = useState(null);
  const [refreshCount, setRefreshCount] = useState(0);

  const actions = myMediaData.actionsBySection[activeFilter] ?? [];
  const parentFolderId = folderPath.at(-1)?.id ?? null;
  const isRoot = parentFolderId === null;
  const requestKey = JSON.stringify([parentFolderId, refreshCount]);
  const currentResult = folderResult?.key === requestKey ? folderResult : null;

  useEffect(() => {
    const controller = new AbortController();
    const url = parentFolderId === null
      ? '/api/folders'
      : `/api/folders?parentFolderId=${encodeURIComponent(parentFolderId)}`;

    async function loadFolders() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Could not load folders.');
        }

        if (!controller.signal.aborted) {
          setFolderResult({ key: requestKey, folders: data.folders, error: '' });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setFolderResult({ key: requestKey, folders: [], error: error.message });
        }
      }
    }

    loadFolders();
    return () => controller.abort();
  }, [parentFolderId, requestKey]);

  function openFolder(folder) {
    setFolderPath((path) => {
      if (path.at(-1)?.id === folder.id) return path;
      return [...path, folder];
    });
  }

  function closeAddFolder() {
    setIsAddFolderOpen(false);
  }

  function refreshFolders() {
    setRefreshCount((count) => count + 1);
  }

  return (
    <main className="my-media-page">
      <section className="my-media-header">
        <div>
          <h1>{myMediaData.hero.title}</h1>
          <p>{myMediaData.hero.description}</p>
        </div>
      </section>

      <section className="media-filters">
        {myMediaData.filters.map((filter) => (
          <button key={filter} type="button" className={`media-filter-btn${activeFilter === filter ? ' is-active' : ''}`} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>
            {filter}
          </button>
        ))}
      </section>

      <section className="media-panel">
        <div className="media-toolbar">
          {isRoot ? (
            <h2 className="media-panel-title">Folders</h2>
          ) : (
            <nav aria-label="Current folder" className="folder-path">
              <button type="button" className="folder-back" aria-label="Go up one folder" onClick={() => setFolderPath((path) => path.slice(0, -1))}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <button type="button" className="folder-path-link" onClick={() => setFolderPath([])}>
                Media
              </button>

              {folderPath.map((folder, index) => (
                <span key={folder.id} className="folder-path-item">
                  <ChevronRight size={14} aria-hidden="true" />
                  {index === folderPath.length - 1 ? (
                    <span aria-current="location">{folder.name}</span>
                  ) : (
                    <button type="button" className="folder-path-link" onClick={() => setFolderPath((path) => path.slice(0, index + 1))}>
                      {folder.name}
                    </button>
                  )}
                </span>
              ))}
            </nav>
          )}

          <div className="media-toolbar-actions d-flex flex-wrap gap-2">
            {actions.map((action) => {
              const Icon = actionIcons[action.id];
              const buttonStyle = action.id === 'upload-media' ? 'btn-danger' : 'btn-outline-danger';

              return (
                <button key={action.id} type="button" className={`btn ${buttonStyle} d-inline-flex align-items-center gap-2`} onClick={action.id === 'add-folder' ? () => setIsAddFolderOpen(true) : undefined}>
                  {Icon && <Icon size={18} aria-hidden="true" />}
                  {action.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="media-grid">
          {!currentResult && <p className="media-empty" role="status">Loading folders…</p>}

          {currentResult?.error && (
            <p className="media-empty text-danger" role="alert">{currentResult.error}</p>
          )}

          {currentResult && !currentResult.error && currentResult.folders.length === 0 && (
            <p className="media-empty">No files or folders yet.</p>
          )}

          {currentResult?.folders.map((folder) => (
            <FolderTile key={folder.id} folder={folder} onOpen={openFolder} onAction={(action, selectedFolder) => console.log(action, selectedFolder.id)} />
          ))}
        </div>
      </section>

      {isAddFolderOpen && (
        <AddFolderModal parentFolderId={parentFolderId} onClose={closeAddFolder} onCreated={refreshFolders} />
      )}
    </main>
  );
}

export default MyMedia;