import React, { useState } from "react";

function EditBookmark({ bookmark, user, updateUserState, close }) {
  const [title, setTitle] = useState(bookmark.title);
  const [url, setUrl] = useState(bookmark.url);

  const save = () => {
    const updated = user.bookmarks.map(b =>
      b.id === bookmark.id ? { ...b, title, url } : b
    );

    updateUserState({ ...user, bookmarks: updated });
    close();
  };

  return (
    <div>
      <h3>Edit Bookmark</h3>
      <input value={title} onChange={e => setTitle(e.target.value)} /><br/>
      <input value={url} onChange={e => setUrl(e.target.value)} /><br/>
      <button onClick={save}>Save</button>
      <button onClick={close}>Cancel</button>
    </div>
  );
}

export default EditBookmark;
