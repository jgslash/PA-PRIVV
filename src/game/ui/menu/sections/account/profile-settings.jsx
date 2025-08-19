import handleLogout from "./logout.js";

export default function ProfileSettings({ setIsSigned, setUserData }) {
  return (
    <>
      <button className="action-button" onClick={() => handleLogout({ setIsSigned, setUserData })}>Logout</button>
    </>
  )
}