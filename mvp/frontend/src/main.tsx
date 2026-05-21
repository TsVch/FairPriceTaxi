import React from 'react';
import { createRoot } from 'react-dom/client';
import { io } from 'socket.io-client';
import { App } from './App';
import './styles.css';

const socket = io('http://localhost:4000');
createRoot(document.getElementById('root')!).render(<App socket={socket} />);
