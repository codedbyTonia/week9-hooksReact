import { useState, useEffect } from 'react';

// This one pretends to load a profile from a server.
// It waits 2 seconds then shows the fake profile data.
function ProfileCard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // simulate a network request with a timer
    const timer = setTimeout(() => {
      setProfile({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        city: 'London',
      });
      setLoading(false);
    }, 2000);

    // cleanup: if the component unmounts before the timer finishes,
    // cancel it so we don't try to set state on a component that's gone
    return () => clearTimeout(timer);
  }, []); // empty array = only run once, when it first mounts

  return (
    <div className="box">
      <h2>Profile Card</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <p>Name: {profile.name}</p>
          <p>Email: {profile.email}</p>
          <p>City: {profile.city}</p>
        </div>
      )}
    </div>
  );
}

export default ProfileCard;
