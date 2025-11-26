export const signupUser = (username, password) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.find(u => u.username === username)) return false;

  users.push({ username, password, bookmarks: [] });
  localStorage.setItem("users", JSON.stringify(users));
  return true;
};

export const loginUser = (username, password) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.username === username && u.password === password);
  return user ? user : null;
};

export const updateUser = (user) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const updated = users.map(u => (u.username === user.username ? user : u));
  localStorage.setItem("users", JSON.stringify(updated));
};
