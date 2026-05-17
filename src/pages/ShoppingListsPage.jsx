import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ShoppingListCard from "../components/ShoppingListCard";
import ShoppingListFormModal from "../components/ShoppingListFormModal";

const currentUserId = "u1";

const initialLists = [
  {
    id: "1",
    name: "Shopping",
    ownerId: "u1",
    members: ["u1", "u2"],
    archived: false,
  },
  {
    id: "2",
    name: "Party",
    ownerId: "u2",
    members: ["u1", "u2"],
    archived: false,
  },
  {
    id: "3",
    name: "Weekend",
    ownerId: "u1",
    members: ["u1", "u3"],
    archived: true,
  },
];

export default function ShoppingListsPage({ t }) {
  const [lists, setLists] = useState(initialLists);
  const [showArchived, setShowArchived] = useState(false);

  const [modal, setModal] = useState(null); // create | rename
  const [selected, setSelected] = useState(null);

  const navigate = useNavigate();

  const visible = lists.filter(l =>
    showArchived ? l.archived : !l.archived
  );

  function create(name) {
    setLists(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name,
        ownerId: currentUserId,
        members: [currentUserId],
        archived: false,
      },
    ]);
    setModal(null);
  }

  function rename(name) {
    setLists(prev =>
      prev.map(l =>
        l.id === selected.id ? { ...l, name } : l
      )
    );
    setModal(null);
    setSelected(null);
  }

  function remove(id) {
    setLists(prev => prev.filter(l => l.id !== id));
  }

  function toggleArchive(id) {
    setLists(prev =>
      prev.map(l =>
        l.id === id ? { ...l, archived: !l.archived } : l
      )
    );
  }

  return (
    <main className="page">

      <header className="page-header">
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <div className="page-actions">
          <button onClick={() => setModal("create")}>
            {t.create}
          </button>

          <button onClick={() => setShowArchived(v => !v)}>
            {showArchived ? t.activeToggle : t.archivedToggle}
          </button>
        </div>
      </header>

      <section className="cards-grid">
        {visible.map(list => (
          <ShoppingListCard
            key={list.id}
            list={list}
            t={t}
            isOwner={list.ownerId === currentUserId}
            onOpen={() => navigate(`/lists/${list.id}`)}
            onRename={() => {
              setSelected(list);
              setModal("rename");
            }}
            onDelete={() => remove(list.id)}
            onArchive={() => toggleArchive(list.id)}
          />
        ))}
      </section>

      {modal && (
        <ShoppingListFormModal
          t={t}
          mode={modal}
          initialValue={selected?.name || ""}
          onClose={() => {
            setModal(null);
            setSelected(null);
          }}
          onSubmit={modal === "create" ? create : rename}
        />
      )}

    </main>
  );
}