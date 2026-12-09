/*
 * BeoEarth SPA
 * Copyright(c) 2009-2026, Beowurks
 * Original Author: Eddie Fann
 * License: Eclipse Public License - v 2.0 (https://www.eclipse.org/org/documents/epl-2.0/EPL-2.0.html)
 *
 */

import Grid2 from '@mui/material/Grid2';
import React from 'react';
import ajaxgif from '../images/ajax-loader.gif'

import '../style/ajaxImage.css';

// ---------------------------------------------------------------------------------------------------------------------
function AjaxImage()
{
  return (
    <Grid2 container>
      <Grid2 size={12}>
        <div id="ajax-loading">
          <img src={ajaxgif} alt={'Ajax gif not found'}/>
        </div>
      </Grid2>
    </Grid2>

  );
}

// ---------------------------------------------------------------------------------------------------------------------

export default AjaxImage;
