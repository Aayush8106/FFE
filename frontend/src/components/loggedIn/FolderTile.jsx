import { Ellipsis, Folder, Info, Pencil, Trash2 } from 'lucide-react';

const folderActions = [
  { id: 'rename', label: 'Rename', Icon: Pencil },
  { id: 'delete', label: 'Delete', Icon: Trash2 },
  { id: 'properties', label: 'Properties', Icon: Info },
];

function FolderTile({ folder, onOpen, onAction }) {
  return (
    <div className="folder-tile">
      <button
        type="button"
        className="media-folder-tile"
        onClick={() => onOpen(folder)}
      >
        <Folder size={20} aria-hidden="true" />
        <span>{folder.name}</span>
      </button>

      <details className="folder-options">
        <summary aria-label={`Options for ${folder.name}`}>
          <Ellipsis size={20} aria-hidden="true" />
        </summary>

        <div className="folder-options-list">
          {folderActions.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={id === 'delete' ? 'folder-option-delete' : undefined}
              onClick={(event) => {
                event.currentTarget.closest('details').open = false;
                onAction(id, folder);
              }}
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </details>
    </div>
  );
}

export default FolderTile;