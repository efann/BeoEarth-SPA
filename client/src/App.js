/*
 * BeoEarth SPA
 * Copyright(c) 2009-2026, Beowurks
 * Original Author: Eddie Fann
 * License: Eclipse Public License - v 2.0 (https://www.eclipse.org/org/documents/epl-2.0/EPL-2.0.html)
 *
 */

import {Box, Stack} from '@mui/material';
import Grid2 from '@mui/material/Grid2';
import Paper from '@mui/material/Paper';
import React from 'react';
import {Mapping} from './common/mapping';
import useStyles from './common/useStyles';

import {Utils} from './common/utils';

import BaseSelect from './components/baseSelect';
import BaseTextField from './components/baseTextField';
import FetchCalcs from './components/fetchCalcs';
import Map from './components/map';
import IntegerSlider from './components/slider';

import './style/App.css';


// ---------------------------------------------------------------------------------------------------------------------
function App()
{
  const classes = useStyles();

  var refFetchCalc = React.createRef();

  const updateFetchCalc = () =>
  {
    if (refFetchCalc === undefined)
    {
      console.log('===> refFetchCalc is undefined in updateFetchCalc');
      return;
    }

    // Will cause a re-render of fetchCalc
    refFetchCalc.current.setState({[Utils.STATUS_FETCHCALC]: true});
  };

  const GoogleMapProps = {
    center: {
      lat: Mapping.DEFAULT_LAT,
      lng: Mapping.DEFAULT_LNG
    },
    zoom: Mapping.DEFAULT_ZOOM,
    updateFetchCalc: updateFetchCalc
  };

  const AddressProps = {
    id: Utils.ID_ADDRESS,
    label: 'Address',
    value: Mapping.DEFAULT_ADDR,
    type: 'text',
    width: '90%',
    updateFetchCalc: updateFetchCalc
  }

  const LatitudeProps = {
    id: Utils.ID_LAT,
    label: 'Latitude (Y)',
    value: Mapping.DEFAULT_LAT,
    type: 'number',
    width: '50%',
    updateFetchCalc: updateFetchCalc
  }

  const LongitudeProps = {
    id: Utils.ID_LNG,
    label: 'Longitude (X)',
    value: Mapping.DEFAULT_LNG,
    type: 'number',
    width: '50%',
    updateFetchCalc: updateFetchCalc
  }

  const Projection1Props = {
    id: Utils.ID_PROJ1,
    url_frag: 'projections/list-first',
    updateFetchCalc: updateFetchCalc
  }

  const Projection2Props = {
    id: Utils.ID_PROJ2,
    url_frag: 'projections/list-all',
    updateFetchCalc: updateFetchCalc
  }

  const SliderProps = {
    id: Utils.ID_SIGFIG,
    value: Mapping.DEFAULT_SIGFIG,
    min: 0,
    max: 12,
    updateFetchCalc: updateFetchCalc
  };

  // ---------------------------------------------------------------------------------------------------------------------
  React.useEffect(() =>
  {
    Utils.fixInputNumberIssue();

    Utils.setupResizing();

  }, []);

  // ---------------------------------------------------------------------------------------------------------------------
  function FormFirst()
  {
    return (
      <Paper className={classes.paper} sx={{height: '100%'}}>
        <Box component="form" className={classes.root} noValidate autoComplete="off"
             sx={{px: {xs: 2, sm: 2}}}>
          <Stack spacing={2}>
            <BaseSelect {...Projection1Props}/>
            <BaseTextField {...AddressProps} size={12}/>
            <BaseTextField {...LatitudeProps} size={9}/>
            <BaseTextField  {...LongitudeProps} size={9}/>
          </Stack>
        </Box>
      </Paper>
    );
  }

  // ---------------------------------------------------------------------------------------------------------------------

  function FormSecond()
  {
    return (
      <Paper className={classes.paper} sx={{height: '100%'}}>
        <Box component="form" className={classes.root} noValidate autoComplete="off"
             sx={{px: {xs: 2, sm: 2}}}>
          <Stack spacing={2}>
            <BaseSelect {...Projection2Props}/>
            <IntegerSlider {...SliderProps} size={12}/>
            <FetchCalcs ref={refFetchCalc} size={12}/>
          </Stack>
        </Box>
      </Paper>
    );
  }

  // ---------------------------------------------------------------------------------------------------------------------

  return (
    <div id={Utils.ID_APP_CONTENT}>
      <div className={classes.root}>
        <Grid2 container size={12}>
          <Grid2 container size={12}>
            <Grid2 size={6}>
              <FormFirst/>
            </Grid2>
            <Grid2 size={6}>
              <FormSecond/>
            </Grid2>
          </Grid2>
          <Grid2 id={'MapGrid'} size={12}>
            <Map {...GoogleMapProps}/>
          </Grid2>
        </Grid2>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------------

export default App;
