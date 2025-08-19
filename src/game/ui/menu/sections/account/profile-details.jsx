import { useState, useEffect } from 'react';

export default function ProfileDetails({ setIsSigned, userData, setUserData }) {
  const [username, setUsername] = useState(null);
  const [dateJoined, setDateJoined] = useState(null);
  const [pixelPlaced, setPixelPlaced] = useState(null);

  useEffect(() => {
    if (!userData) {
      fetch("/api/user/me", {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },
      })
        .then(async res => {
          if (res.ok) {
            return res.json();
          }
          if (process.env.NODE_ENV === "development") {
            throw new Error("User session doesn't exist.");
          }
        })
        .then(data => {
          setUserData(data);
          setUsername(data.username);
          setDateJoined(data.dateJoined);
          setPixelPlaced(data.pixelPlaced);
        })
        .catch(err => {
          setIsSigned(false);
          console.error(err);
        });
    } else {
      setUsername(userData.username);
      setDateJoined(userData.dateJoined);
      setPixelPlaced(userData.pixelPlaced);
    }
  }, []);

  return (
    <>
      <h3>{username}</h3>
      <p>Joined: {dateJoined}</p>
      <p>Placed pixels: {pixelPlaced}</p>
    </>
  );
}