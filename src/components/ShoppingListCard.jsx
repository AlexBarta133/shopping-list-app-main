export default function ShoppingListCard({
  list,
  t,
  isOwner,
  onOpen,
  onRename,
  onDelete,
  onArchive,
}) {
  return (
    <div className="card">

      <h2>{list.name}</h2>

      <p>{t.members}: {list.members.length}</p>

      <p>
        {t.status}: {list.archived ? "Archived" : "Active"}
      </p>

      <div className="card-actions">
        <button onClick={onOpen}>{t.open}</button>

        {isOwner && (
          <>
            <button onClick={onRename}>{t.rename}</button>
            <button onClick={onArchive}>
              {list.archived ? t.unarchive : t.archive}
            </button>
            <button onClick={onDelete}>{t.delete}</button>
          </>
        )}
      </div>

    </div>
  );
}