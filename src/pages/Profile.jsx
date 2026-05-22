function Profile() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    return (
      <div>
        <h1>Profile</h1>
        <p>You are not logged in.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Profile</h1>

      <div className="profile-card">
        <h2>{currentUser.name}</h2>
        <p>
          <strong>Email:</strong> {currentUser.email}
        </p>
        <p>
          <strong>User ID:</strong> {currentUser.id}
        </p>
      </div>
    </div>
  );
}

export default Profile;