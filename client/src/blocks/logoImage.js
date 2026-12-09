/*
 * BeoEarth SPA
 * Copyright(c) 2009-2026, Beowurks
 * Original Author: Eddie Fann
 * License: Eclipse Public License - v 2.0 (https://www.eclipse.org/org/documents/epl-2.0/EPL-2.0.html)
 *
 */

import React from 'react';

import Lightbox from 'react-awesome-lightbox';
// You need to import the CSS only once
import 'react-awesome-lightbox/build/style.css';

// ---------------------------------------------------------------------------------------------------------------------
function LogoImage(toProps)
{
  let lcImage = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/The_Blue_Marble%2C_AS17-148-22727.jpg/960px-The_Blue_Marble%2C_AS17-148-22727.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail';
  let lcTitle = 'The Blue Marble from https://en.wikipedia.org/wiki/The_Blue_Marble';

  return (
    <Lightbox {...toProps} image={lcImage} title={lcTitle}/>
  );
}

// ---------------------------------------------------------------------------------------------------------------------

export default LogoImage;
