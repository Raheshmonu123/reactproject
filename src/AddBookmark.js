import React, { useState } from "react";

function AddBookmark({ user, updateUserState }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [err, setErr] = useState("");

  const addBookmark = () => {
    if (user.bookmarks.length >= 5) {
      setErr("You can only add 5 bookmarks!");
      return;
    }

    const newBm = {
      id: Date.now(),
      title,
      url,
      time: new Date().toLocaleString()
    };

    const updatedUser = { ...user, bookmarks: [...user.bookmarks, newBm] };
    updateUserState(updatedUser);

    setTitle("");
    setUrl("");
    setErr("");
  };

  return (
    <div>
      <h3>Add Bookmark</h3>
      {err && <p style={{ color: "red" }}>{err}</p>}

      <input placeholder="Title" value={title}
        onChange={e => setTitle(e.target.value)} /><br/>

      <input placeholder="URL" value={url}
        onChange={e => setUrl(e.target.value)} /><br/>

      <button onClick={addBookmark}>Add</button>
    </div>
  );
}

export default AddBookmark;
