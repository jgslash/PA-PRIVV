import canvasData from '@/config/canvases.js';
import palette from '@/config/palettes.js';

const vp = { width: 0, height: 0 }; //Viewport size
const canvas = {x: 0, y: 0, zoom: 1, selected: 0, data: canvasData[0]}; //Canvas data

const coords = {mx: 0, my: 0, pmx: 0, pmy: 0}; //Mouse coords and precise mouse coords
const mouse = {x: 0, y: 0}; //Mouse on screen

// Selected color (shared mutable reference)
const selectedColor = { value: (palette?.[0]?.[0]) || [255, 0, 0] };

//Chunk
const start = {x: 0, y: 0};
const end = {x: 0, y: 0};
const repeat = {x: 0, y: 0};

export { vp, canvas, coords, mouse, start, end, repeat };
export { selectedColor };