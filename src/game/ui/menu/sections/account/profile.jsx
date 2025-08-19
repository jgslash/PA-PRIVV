import { useState } from 'react';
import Details from './profile-details.jsx';
import Settings from './profile-settings.jsx';

const Profile = ({ setIsSigned, userData, setUserData }) => {
  const [activeSection, setActiveSection] = useState("Details");

  const sections = ["Details", "Settings"];

  const sectionElements = [<Details setIsSigned={setIsSigned} userData={userData} setUserData={setUserData} />, <Settings setIsSigned={setIsSigned} setUserData={setUserData} />];

  function Section({ name }) {
    return sectionElements[sections.indexOf(name)];
  }

  return (
    <>
      <div id="sections-bar">
        {sections.map((section) => (
          <button
            key={section}
            className={`sections-btn ${activeSection === section ? "active" : null
              }`}
            onClick={() => setActiveSection(section)}
          >
            {section}
          </button>
        ))}
      </div>
      <div className="menu-content-body scroll-content">
        <Section name={activeSection} />
      </div>
    </>
  );
}

export default Profile;