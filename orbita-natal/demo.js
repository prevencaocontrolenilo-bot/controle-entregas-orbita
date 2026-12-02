import { mount, setPref, getPref } from './src/natal.js';
const b = document.getElementById('ntBtn');
const sync = () => { b.textContent = getPref() === 'off' ? '❄ Ligar Natal' : '❄ Desligar Natal'; };
if (getPref() !== 'off') mount();
b.onclick = () => { setPref(getPref() === 'off' ? 'on' : 'off'); sync(); }; sync();
