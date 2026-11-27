/* Anonymous, device-local learning progress. */
(function(){
  const KEY='beelim-progress-v1';
  function read(){try{return JSON.parse(localStorage.getItem(KEY))||{completed:[],attempts:[],recent:[]}}catch(_){return{completed:[],attempts:[],recent:[]}}}
  function write(data){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(_){}}
  window.BEELIM_PROGRESS={
    get:read,
    complete(id){const d=read();if(!d.completed.includes(id))d.completed.push(id);this.touch(id);write(d);},
    touch(id){const d=read();d.recent=[id,...d.recent.filter(x=>x!==id)].slice(0,6);write(d)},
    saveAttempt(id,score,total){const d=read();d.attempts.unshift({lessonId:id,score,total,date:new Date().toISOString()});d.attempts=d.attempts.slice(0,60);if(!d.completed.includes(id))d.completed.push(id);d.recent=[id,...d.recent.filter(x=>x!==id)].slice(0,6);write(d)},
    isComplete(id){return read().completed.includes(id)},
    lessonAttempts(id){return read().attempts.filter(x=>x.lessonId===id)}
  };
})();
