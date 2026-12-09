/*
 * BeoEarth SPA
 * Copyright(c) 2009-2026, Beowurks
 * Original Author: Eddie Fann
 * License: Eclipse Public License - v 2.0 (https://www.eclipse.org/org/documents/epl-2.0/EPL-2.0.html)
 *
 */

import React from 'react';
import {createRoot} from 'react-dom/client';
import {createBrowserRouter, RouterProvider} from 'react-router'; // or 'react-router-dom' in v6
import {Outlet} from 'react-router-dom';
import About from './about';
import App from './App';
import Footer from './blocks/footer';
import Header from './blocks/header';
import Contact from './contact';
import NotFound from './notFound';
import reportWebVitals from './reportWebVitals';
import './style/index.css';

function Layout()
{
  return (
    <>
      <Header/>
      <Outlet/>
      <Footer/>
    </>
  );
}

const loRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      {
        index: true,
        element: <App/>,
      },
      {
        path: 'about',
        element: <About/>,
      },
      {
        path: 'contact',
        element: <Contact/>,
      },
      {
        path: '*',
        element: <NotFound/>,
      }
    ]
  }
])
const root = createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={loRouter}/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
