import React, {useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
const modes=[{name:'Focus',minutes:25},{name:'Reset',minutes:5},{name:'Deep work',minutes:50}];
function App(){
 const [mode,setMode]=useState(0),[left,setLeft]=useState(1500),[end,setEnd]=useState(null),[done,setDone]=useState(()=>{try{return Number(localStorage.getItem('still-count'))||0}catch{return 0}});
 useEffect(()=>{if(end===null)return;const tick=()=>{const n=Math.max(0,Math.ceil((end-Date.now())/1000));setLeft(n);if(!n){setEnd(null);setDone(v=>v+1)}};const id=setInterval(tick,200);return()=>clearInterval(id)},[end]);
 useEffect(()=>{try{localStorage.setItem('still-count',String(done))}catch{}},[done]);
 const select=i=>{setMode(i);setEnd(null);setLeft(modes[i].minutes*60)};
 const time=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
 const progress=1-left/(modes[mode].minutes*60);
 return <main><header><div className="brand"><span className="mark">✳</span> still<span className="muted"> / space</span></div><span className="status"><i/> YOUR MOMENT</span></header><section className="hero"><div className="eyebrow">01 — A LITTLE ROOM TO THINK</div><h1>Less noise.<br/><em>More now.</em></h1><p>Make space for one thing at a time.</p></section><section className="panel"><div className="tabs">{modes.map((m,i)=><button key={m.name} className={mode===i?'selected':''} aria-pressed={mode===i} onClick={()=>select(i)}>{m.name}</button>)}</div><div className="dial" style={{'--progress':`${progress*360}deg`}}><div className="inner"><span className="eyebrow">{end?'IN THE MOMENT':left===0?'COMPLETE':'READY WHEN YOU ARE'}</span><strong>{time}</strong><span className="muted">{modes[mode].name} session</span></div></div><div className="actions"><button className="primary" onClick={()=>{if(end){setLeft(Math.max(0,Math.ceil((end-Date.now())/1000)));setEnd(null)}else{const n=left||modes[mode].minutes*60;setLeft(n);setEnd(Date.now()+n*1000)}}}>{end?'Pause session':left===0?'Start again':'Begin session'} <span>{end?'Ⅱ':'↗'}</span></button><button className="reset" onClick={()=>select(mode)} aria-label="Reset timer">↻</button></div></section><footer><span>SMALL STEPS. REAL PROGRESS.</span><span><b>{String(done).padStart(2,'0')}</b> sessions completed</span></footer></main>
}
createRoot(document.getElementById('root')).render(<App/>);
