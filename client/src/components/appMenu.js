/*
 * BeoEarth SPA
 * Copyright(c) 2009-2026, Beowurks
 * Original Author: Eddie Fann
 * License: Eclipse Public License - v 2.0 (https://www.eclipse.org/org/documents/epl-2.0/EPL-2.0.html)
 *
 */

import React, {useEffect, useState} from 'react';
import {Divide as Hamburger} from 'hamburger-react';
import '../style/appMenu.css';

export default function AppMenu()
{
  const [isOpen, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1000);

  useEffect(() =>
  {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className="hamburger-wrapper">
      {/* Animated Hamburger Icon */}
      <Hamburger
        toggled={isOpen}
        toggle={setOpen}
        size={isMobile ? 24 : 32} // 24px on mobile, 32px on desktop
        duration={0.4} rounded
      />

      {/* Dropdown / Drawer Menu */}
      {isOpen && (
        <ul className="dropdown-menu">
          <li><a href="/" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="/about" onClick={() => setOpen(false)}>About</a></li>
          <li><a href="/contact" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>
      )}
    </nav>
  );
}
