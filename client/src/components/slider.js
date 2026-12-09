/*
 * BeoEarth SPA
 * Copyright(c) 2009-2026, Beowurks
 * Original Author: Eddie Fann
 * License: Eclipse Public License - v 2.0 (https://www.eclipse.org/org/documents/epl-2.0/EPL-2.0.html)
 *
 */

import Grid2 from '@mui/material/Grid2';
import Slider from '@mui/material/Slider';
import {styled} from '@mui/material/styles';
import React from 'react';
import GenerateLink from '../common/generateLink';

import {Utils} from '../common/utils';

// ---------------------------------------------------------------------------------------------------------------------
const useStyles = styled({
  root: {
    width: 300,
  },
});

// ---------------------------------------------------------------------------------------------------------------------
// From https://material-ui.com/components/slider/
export default function IntegerSlider(toProps)
{
  const classes = useStyles();

  // ---------------------------------------------------------------------------------------------------------------------
  function handleChange(toEvent, tnValue)
  {
    Utils.setGeoCodeMap(toProps.id, tnValue);
    toProps.updateFetchCalc();
  }

  // ---------------------------------------------------------------------------------------------------------------------

  Utils.setGeoCodeMap(toProps.id, toProps.value);

  return (
    <div className={classes.root}>
      <Grid2 container>
        <Grid2 size={12}>
          <GenerateLink TextPrefix={'Sig Figs'}
                        URL={'https://en.wikipedia.org/wiki/Significant_figures'}
                        URL_Type={Utils.URL_TYPES.REGULAR}/>
        </Grid2>
        <Grid2 size={12}>
          <Slider
            id={toProps.id}
            defaultValue={toProps.value}
            step={1}
            marks
            min={toProps.min}
            max={toProps.max}
            valueLabelDisplay="auto"
            onChangeCommitted={handleChange}
          />
        </Grid2>
      </Grid2>
    </div>
  );
}
// ---------------------------------------------------------------------------------------------------------------------
