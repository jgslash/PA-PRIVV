import { useState, useEffect } from 'react';
import Profile from './profile.jsx';
import Unsigned from './unsigned.jsx';

export default function Account() {
  const [isSigned, setIsSigned] = useState(null);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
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
        setIsSigned(true);
      })
      .catch(err => {
        setIsSigned(false);
        console.error(err);
      });
  }, []);

  return (
    <>{isSigned === null ? <div className="spinner-wrapper"><div className="spinner"></div></div> : isSigned ? <Profile setIsSigned={setIsSigned} userData={userData} setUserData={setUserData} /> : <Unsigned setIsSigned={setIsSigned} />}</>
  );
}