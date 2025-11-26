import React, { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";
import AddBookmark from "./AddBookmark";
import BookmarkList from "./BookmarkList";
import { updateUser } from "./auth";

function App() {
  const [loggedUser, setLoggedUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  const updateUserState = (user) => {
    updateUser(user);
    setLoggedUser(user);
  };

  const logout = () => setLoggedUser(null);

  return (
    <div>
      <h1>Personal Bookmarking Site</h1>

      {!loggedUser && !showSignup && (
        <Login setLoggedUser={setLoggedUser} />
      )}

      {!loggedUser && showSignup && (
        <Signup setShowSignup={setShowSignup} />
      )}

      {!loggedUser && (
        <p>
          <span onClick={() => setShowSignup(true)} style={{ cursor: "pointer" }}>
            Create an account
          </span>
        </p>
      )}

      {loggedUser && (
        <>
          <p>Welcome, {loggedUser.username}</p>
          <button onClick={logout}>Logout</button>

          <AddBookmark user={loggedUser} updateUserState={updateUserState} />
          <BookmarkList user={loggedUser} updateUserState={updateUserState} />
        </>
      )}
    </div>
  );
}

export default App;

