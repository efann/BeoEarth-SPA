/*
 * BeoEarth SPA
 * Copyright(c) 2009-2026, Beowurks
 * Original Author: Eddie Fann
 * License: Eclipse Public License - v 2.0 (https://www.eclipse.org/org/documents/epl-2.0/EPL-2.0.html)
 *
 */

import React, {useState} from 'react';
import {Divide as Hamburger} from 'hamburger-react';
import '../style/appMenu.css';

export default function AppMenu()
{
  const [isOpen, setOpen] = useState(false);

  return (
    <nav className="hamburger-wrapper">
      {/* Animated Hamburger Icon */}
      <Hamburger
        toggled={isOpen}
        toggle={setOpen}
        size={32}
        duration={0.4} rounded
      />

      <ul
        className="dropdown-menu"
        style={{
          // Dropdown animation properties:
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? 'translateY(0)' : 'translateY(-10px)',
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'opacity 0.25s ease, transform 0.25s ease',
        }}
      >
        <li><a href="/" onClick={() => setOpen(false)}>Home</a></li>
        <li><a href="/about" onClick={() => setOpen(false)}>About</a></li>
        <li><a href="/contact" onClick={() => setOpen(false)}>Contact</a></li>
      </ul>

    </nav>
  );
}
