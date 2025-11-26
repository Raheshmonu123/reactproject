import React, { useState } from "react";
import EditBookmark from "./EditBookmark";

function BookmarkList({ user, updateUserState }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);

  const perPage = 3;

  const filtered = user.bookmarks.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.url.toLowerCase().includes(search.toLowerCase())
  );

  const start = (page - 1) * perPage;
  const show = filtered.slice(start, start + perPage);

  const deleteBM = (id) => {
    const updated = user.bookmarks.filter(b => b.id !== id);
    updateUserState({ ...user, bookmarks: updated });
  };

  return (
    <div>
      <h3>Your Bookmarks</h3>

      <input
        placeholder="Search title/url"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {editing && (
        <EditBookmark
          bookmark={editing}
          user={user}
          updateUserState={updateUserState}
          close={() => setEditing(null)}
        />
      )}

      <ul>
        {show.map(b => (
          <li key={b.id}>
            <strong>{b.title}</strong> — <a href={b.url}>{b.url}</a>
            <br />
            <small>Added: {b.time}</small>
            <br />
            <button onClick={() => setEditing(b)}>Edit</button>
            <button onClick={() => deleteBM(b.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <div>
        Page: {page} / {Math.ceil(filtered.length / perPage)}
        <br />
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
        <button disabled={page * perPage >= filtered.length}
          onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </div>
  );
}

export default BookmarkList;
