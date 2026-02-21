function UserGreeting({ username = "Guest", isLoggedIn }) {
  if (isLoggedIn) {
    return <h1 className="Welcome-message">Welcome, {username}!</h1>;
  }

  return <h1 className="User-Prompt">Please log in.</h1>;
}

export default UserGreeting;
