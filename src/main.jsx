import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import UserForm from './components/form/loginform.jsx';
import './components/form/Login.css'; 

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(

  <StrictMode>
    <UserForm />
  </StrictMode>

);

