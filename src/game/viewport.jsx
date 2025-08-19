import React, { useEffect } from 'react';
import init from './init.js';
import './viewport.css';

export default function Viewport() {
  useEffect(() => {
    init();
  }, []);

  return <canvas id="viewport"></canvas>;
}