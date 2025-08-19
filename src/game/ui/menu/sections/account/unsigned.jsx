import { useEffect, useState } from 'react';

import SignIn from './sign-in.jsx';
import SignUp from './sign-up.jsx';

export default function Unsigned({setIsSigned}) {
  const [activeSection, setActiveSection] = useState("Sign-In");
  const sections = ["Sign-In", "Sign-Up"];
  const sectionElements = [<SignIn setIsSigned={setIsSigned} />, <SignUp setIsSigned={setIsSigned} />];

  function Section({ name }) {
    return sectionElements[sections.indexOf(name)];
  }

  return (
    <>
      {/* Listen for requests to open a specific subsection (e.g., from popup redirect) */}
      <SubsectionListener onOpen={(name) => {
        if (sections.includes(name)) setActiveSection(name);
      }} />
      <div id="sections-bar">
        {sections.map((section) => (
          <button
            key={section}
            className={`sections-btn ${
              activeSection === section ? "active" : null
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

// Internal helper component to handle global event wiring cleanly
function SubsectionListener({ onOpen }) {
  useEffect(() => {
    const handler = (e) => {
      const name = e?.detail?.subsection;
      if (typeof name === 'string') onOpen?.(name);
    };
    window.addEventListener('open-account-subsection', handler);
    return () => window.removeEventListener('open-account-subsection', handler);
  }, [onOpen]);
  return null;
}