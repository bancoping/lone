(()=>{"use strict";
const {cast,chapters}=window.LONE_DATA, $=id=>document.getElementById(id), area=$("content");
const STORE="lone.archive.v2";const locs={station:"Cherry station",archive:"The negatives archive",radio:"Radio room",studio:"Moonlight atelier",garden:"The reflected garden",waiting:"Waiting room",tower:"Silent clock tower",control:"Memory engine"};
const defaults=()=>({version:2,settings:{art:null,marks:null,portraitMode:"3d",music:true,voice:false,motion:!matchMedia("(prefers-reduced-motion: reduce)").matches,volume:0.45},game:{started:false,chapter:0,phase:"dialogue",line:0,seen:[],solved:[],attempts:0,hints:0,choices:{},trust:0,ending:null,log:[],elapsed:0}});
function load(){const d=defaults();try{const v=JSON.parse(localStorage.getItem(STORE)||"null");if(v&&v.version===2){d.settings={...d.settings,...v.settings};d.game={...d.game,...v.game};if(!Number.isInteger(d.game.chapter)||d.game.chapter<0||d.game.chapter>=chapters.length)d.game=defaults().game;}}catch{}return d}
let state=load(),G=state.game,S=state.settings,screen="menu",returnScreen="menu",feedback="",selected=[],dial=null,entry="",board=null,assignments=[],route=[],lastTime=Date.now(),auto=false,timer=null,spokenKey="",saveWarning=false,importing=false;
function save(){try{localStorage.setItem(STORE,JSON.stringify(state));saveWarning=false}catch{saveWarning=true}}
function time(){let now=Date.now();if(screen==="play"&&!document.hidden)G.elapsed+=Math.min(60,Math.floor((now-lastTime)/1000));lastTime=now;save()}
setInterval(time,15000);window.addEventListener("pagehide",time);
function e(tag,text,cl,parent=area){let x=document.createElement(tag);if(text!==null&&text!==undefined)x.textContent=text;if(cl)x.className=cl;parent.append(x);return x}
function b(text,fn,parent=area,cl=""){let x=e("button",text,cl,parent);x.onclick=()=>{Audio.start();fn()};return x}
function list(items,cl=""){const d=e("div",null,"choices "+cl);items.forEach(([label,fn,style])=>b(label,fn,d,style));return d}
function paragraph(t,cl=""){return e("p",t,cl)}
function header(t){return e("h2",t)}
function nav(items){let d=e("div",null,"controls");items.forEach(([t,f])=>b(t,f,d));return d}
function stopAuto(){auto=false;if(timer)clearTimeout(timer);timer=null}
function go(s){time();stopAuto();screen=s;feedback="";Audio.cancelVoice();render()}
function resetInput(){selected=[];dial=null;entry="";board=null;assignments=[];route=[];feedback=""}
function changePhase(v){G.phase=v;resetInput();save();render()}
function chapter(){return chapters[G.chapter]}
function newGame(){state.game=defaults().game;G=state.game;G.started=true;resetInput();go("play")}
function record(speaker,text){G.log.push({chapter:G.chapter,speaker,text});if(G.log.length>300)G.log.shift()}
function advance(){
const c=chapter();if(G.phase!=="dialogue")return;
const d=c.dialogue[G.line];record(d[0],d[1]);
if(G.line<c.dialogue.length-1){G.line++;save();render()}else{stopAuto();changePhase("inspect")}
}
function nextChapter(){if(G.chapter===chapters.length-1){changePhase("final");return}G.chapter++;G.line=0;G.seen=[];changePhase("dialogue")}
function checkAnswer(p,a){
 if(p.type==="lights")return Array.isArray(a)&&a.length===p.size*p.size&&a.every(v=>v===0);
 if(p.type==="path"){if(!Array.isArray(a)||a.length!==p.minLength||a[0]!==p.start||a.at(-1)!==p.end||new Set(a).size!==a.length)return false;return a.every((v,i)=>v>=0&&v<p.size*p.size&&!p.blocked.includes(v)&&(!i||Math.abs(Math.floor(v/p.size)-Math.floor(a[i-1]/p.size))+Math.abs(v%p.size-a[i-1]%p.size)===1))}
 if(p.type==="match")return Array.isArray(a)&&a.length===p.answer.length&&a.every((v,i)=>v===p.answer[i]);
 if(p.type==="sequence")return Array.isArray(a)&&a.length===p.answer.length&&a.every((v,i)=>v===p.answer[i]);
 if(p.type==="pair"||p.type==="switches")return Array.isArray(a)&&a.length===p.answer.length&&new Set(a).size===a.length&&a.every(v=>p.answer.includes(v));
 if(p.type==="dial")return Number(a)===p.answer;
 return String(a).trim().toUpperCase()===String(p.answer).toUpperCase()
}
function submit(a){let p=chapter().puzzle;if(checkAnswer(p,a)){if(!G.solved.includes(G.chapter))G.solved.push(G.chapter);record("Archive",chapter().reveal);Audio.chime(true);changePhase("reveal")}else{G.attempts++;feedback="The reconstruction conflicts with the evidence. Review the records and try again.";Audio.chime(false);save();render()}}
function hint(){G.hints++;let p=chapter().puzzle,cl=chapter().clues;
 let coord=i=>String.fromCharCode(65+i%p.size)+(Math.floor(i/p.size)+1),solution=p.type==="lights"?"Reset, then toggle "+p.answer.map(coord).join(", "):p.type==="path"?p.solution.map(coord).join(" → "):p.type==="match"?p.rows.map((v,i)=>v+" → "+p.answer[i]).join("; "):Array.isArray(p.answer)?p.answer.join(" → "):String(p.answer);
 feedback=G.hints%3===0?"Hint: "+solution:"Hint: "+cl[Math.min(cl.length-1,G.hints%cl.length)];save();render()}
function renderPuzzle(p){
 header(p.prompt);let clueBox=e("details",null,"record");e("summary","Review all evidence",null,clueBox);chapter().clues.forEach(v=>e("div",v,"clue",clueBox));if(feedback){clueBox.open=true;paragraph(feedback,"feedback")}
 if(p.type==="code"){const input=e("input",null,"code");input.value=entry;input.placeholder="Enter answer";input.maxLength=48;input.autocomplete="off";input.spellcheck=false;input.setAttribute("aria-label","Puzzle answer");input.oninput=()=>entry=input.value;input.onkeydown=ev=>{if(ev.key==="Enter")submit(entry)};nav([["Submit",()=>submit(entry)],["Hint",hint]])}
 else if(p.type==="dial"){if(dial===null)dial=p.items[0];let val=e("div",dial+" MHz","frequency");let input=e("input",null,"dial");input.type="range";input.min=p.items[0];input.max=p.items[1];input.step=1;input.value=dial;input.setAttribute("aria-label","Radio frequency");input.oninput=()=>{dial=Number(input.value);val.textContent=dial+" MHz";Audio.preview(100+dial*2)};nav([["Tune −",()=>{dial=Math.max(p.items[0],dial-1);render()}],["Tune +",()=>{dial=Math.min(p.items[1],dial+1);render()}],["Lock",()=>submit(dial)],["Hint",hint]])}
 else if(p.type==="match"){
 if(assignments.length!==p.rows.length)assignments=Array(p.rows.length).fill("");
 let box=e("div",null,"matchboard");p.rows.forEach((label,i)=>{let row=e("div",null,"matchrow",box);e("label",label,null,row);let select=e("select",null,"matchselect",row);select.setAttribute("aria-label","Match "+label);let first=e("option","Choose…",null,select);first.value="";p.items.forEach(v=>{let o=e("option",v,null,select);o.value=v});select.value=assignments[i];select.onchange=()=>{assignments[i]=select.value;render()}});
 let n=nav([["Clear",()=>{assignments=[];render()}],["Verify",()=>submit([...assignments])],["Hint",hint]]);n.children[1].disabled=assignments.some(v=>!v)
 }
 else if(p.type==="lights"){
 if(!board)board=[...p.initial];let d=e("div",null,"puzzlegrid");d.style.gridTemplateColumns="repeat("+p.size+",1fr)";for(let i=0;i<board.length;i++){let coord=String.fromCharCode(65+i%p.size)+(Math.floor(i/p.size)+1);let x=b((board[i]?"✿ ":"○ ")+coord,()=>{let r=Math.floor(i/p.size),c=i%p.size;for(let [y,z] of [[r,c],[r-1,c],[r+1,c],[r,c-1],[r,c+1]])if(y>=0&&y<p.size&&z>=0&&z<p.size)board[y*p.size+z]^=1;render()},d,"lamp "+(board[i]?"lit":"unlit"));x.setAttribute("aria-label",coord+(board[i]?" on":" off"))}
 paragraph(board.filter(Boolean).length+" lights remaining","notice");nav([["Reset",()=>{board=[...p.initial];render()}],["Verify",()=>submit([...board])],["Hint",hint]])
 }
 else if(p.type==="path"){
 if(!route.length)route=[p.start];let d=e("div",null,"puzzlegrid");d.style.gridTemplateColumns="repeat("+p.size+",1fr)";for(let i=0;i<p.size*p.size;i++){let coord=String.fromCharCode(65+i%p.size)+(Math.floor(i/p.size)+1),v=route.at(-1),near=Math.abs(Math.floor(v/p.size)-Math.floor(i/p.size))+Math.abs(v%p.size-i%p.size)===1,blocked=p.blocked.includes(i),inRoute=route.includes(i);let x=b((blocked?"× ":i===p.start?"S ":i===p.end?"E ":inRoute?"✓ ":"")+coord,()=>{if(near&&!blocked&&!inRoute&&v!==p.end){route.push(i);render()}},d,"pathcell "+(blocked?"blocked":inRoute?"chosen":i===p.end?"exit":""));x.disabled=blocked||inRoute||!near||v===p.end}
 paragraph("Steps: "+(route.length-1)+" · Shortest possible: "+(p.minLength-1),"notice");let n=nav([["Undo",()=>{if(route.length>1)route.pop();render()}],["Reset",()=>{route=[p.start];render()}],["Verify",()=>submit([...route])],["Hint",hint]]);n.children[2].disabled=route.at(-1)!==p.end
 }
 else if(p.type==="select"||p.type==="tone"){let d=e("div",null,"tiles");p.items.forEach(x=>{if(p.type==="tone"){let q=e("div",null,"record",d);b("▶ "+x,()=>Audio.preview({Low:220,Mid:330,High:440}[x]),q);b("Select "+x,()=>submit(x),q)}else b(x,()=>submit(x),d)});nav([["Hint",hint]])}
 else{let seq=p.type==="sequence",slots=e("div",null,"slots");if(seq){for(let i=0;i<p.answer.length;i++)e("span",selected[i]||"◇","slot",slots)}else e("span",selected.length+" selected","notice",slots);
 const d=e("div",null,"tiles");p.items.forEach(x=>{let chosen=!seq&&selected.includes(x);b((chosen?"✓ ":"")+x,()=>{if(seq){if(selected.length<p.answer.length)selected.push(x)}else if(selected.includes(x))selected=selected.filter(v=>v!==x);else if(p.type!=="pair"||selected.length<2)selected.push(x);render()},d,chosen?"selected":"")});
 let n=nav([[seq?"Undo":"Clear",()=>{if(seq)selected.pop();else selected=[];render()}],["Check",()=>submit([...selected])],["Hint",hint]]);n.children[1].disabled=seq||p.type==="pair"?selected.length!==p.answer.length:!selected.length;
 }
}
function decision(i){G.choices[G.chapter]=i;G.trust+=i===0?1:0;record("You",chapter().decision[i]);changePhase("response")}
const endings={
dawn:["First morning","You close the loop without closing the archive. The gate opens to a real sunrise. Mio steps onto the platform, Ren records the changing light, Sae listens to the weather, Yuna opens a fresh sketchbook, and Iori watches the petals fall. Nobody asks the museum to repeat a day. The blank chair stays blank."],
archive:["The archivist","You preserve the originals and release the residents, but leave the station as a memorial. The museum is no longer a machine for repeating the past. Mio places the last ticket in a glass case. On its label she writes: tomorrow was not a copy."],
loop:["The next photograph","You restart the museum with the backup intact. The clock advances by one minute, then waits. A new photograph appears in Ren's drawer. The empty chair is still empty. The station is quiet. You can return to the archive and choose differently."],
true:["The unscripted dawn","The records and the relationships you built have survived. The five residents choose their own futures. Mio hands you a blank ticket, not as a key, but as a souvenir. The rain stops. The archive records its first unrepeatable event: a morning nobody had written in advance."]
};
function finish(v){G.ending=v;record("Archive",endings[v][0]);save();go("ending")}
function render(){
area.replaceChildren();area.className=screen==="menu"||screen==="ending"?"center":"";
const c=chapter(),p=c.puzzle;const speaking=screen==="play"&&G.phase==="dialogue"?c.dialogue[G.line][0]:screen==="play"&&["reveal","decision","response","final"].includes(G.phase)?c.speaker:null;
$("counter").textContent=screen==="play"?"CH "+String(G.chapter+1).padStart(2,"0")+" / "+chapters.length:"MEMORY MUSEUM";
$("progress").style.width=100*G.solved.length/chapters.length+"%";
$("location").textContent=screen==="play"?locs[c.loc].toUpperCase():"LONE  /  19:14";
Art.set({loc:screen==="menu"?"station":c.loc,chapter:G.chapter,speaker:cast[speaking]?speaking:null,character:screen==="play"?c.speaker:null,mood:G.phase==="reveal"?"relieved":G.chapter>=15||G.phase==="puzzle"?"uneasy":"neutral",art:S.art||"illustrated",portraitMode:S.portraitMode,marks:S.marks,motion:S.motion,menu:screen==="menu",ended:screen==="ending",intense:screen==="play"&&["puzzle","final"].includes(G.phase)});
Audio.sync(screen==="play"?G.chapter:0,screen==="play"&&["puzzle","final"].includes(G.phase),S);
if(screen==="menu"){
 e("div","✿","titleflower");e("div","L O N E  ·  T H E  L A S T  A R C H I V E","meta");
 if(!S.art){header("Choose an art style");const d=e("div",null,"selectArt");for(const [v,txt] of [["8-bit","8-bit"],["illustrated","Illustrated"]]){let z=b("",()=>{S.art=v;save();render()},d);let sample=e("canvas",null,"sample "+(v==="8-bit"?"pixel":""),z);sample.width=320;sample.height=160;Art.sample(sample,v);e("span",txt,null,z)}paragraph("Can change anytime in Settings.","notice")}
 else if(S.marks===null){header("Choose your horror visuals");list([["Blood / stylised red stains",()=>{S.marks=true;save();render()}],["No blood",()=>{S.marks=false;save();render()}]]);paragraph("Only non-graphic environmental red marks. Can change anytime in Settings.","notice")}
 else{e("h1","The Last Archive");paragraph("A town that remembers everything except tomorrow.");list([...(G.started&&!G.ending?[["Continue story",()=>go("play"),"primary"]]:[]),...(G.ending?[["View ending",()=>go("ending")],["Revisit final choice",()=>{G.ending=null;G.chapter=chapters.length-1;G.phase="final";go("play")}]]:[]),["New story",()=>{if(!G.started||confirm("Start again and replace the existing story save?"))newGame()}],["Settings",()=>{returnScreen="menu";go("settings")}],["Credits",()=>go("credits")]]);paragraph(chapters.length+" chapters · 10 puzzle systems · 5 residents · 4 endings","notice")}
 }else if(screen==="settings"){
 header("Settings");list([["Art style: "+(S.art==="8-bit"?"8-bit":"Illustrated"),()=>{S.art=S.art==="8-bit"?"illustrated":"8-bit";save();render()}],["Speaking portraits: "+(S.portraitMode==="3d"?"3D bust":"Illustrated depth portrait"),()=>{S.portraitMode=S.portraitMode==="3d"?"relief":"3d";save();render()}],["Red stains: "+(S.marks?"On":"Off"),()=>{S.marks=!S.marks;save();render()}],["Music: "+(S.music?"On":"Off"),()=>{S.music=!S.music;save();render()}],["Voice: "+(S.voice?"On":"Off"),()=>{S.voice=!S.voice;Audio.cancelVoice();save();render()}],["Motion and rain: "+(S.motion?"On":"Off"),()=>{S.motion=!S.motion;save();render()}]]);
 e("label","Volume","notice");let v=e("input",null,"volume");v.type="range";v.min=0;v.max=1;v.step=.05;v.value=S.volume;v.setAttribute("aria-label","Volume");v.oninput=()=>{S.volume=Number(v.value);Audio.sync(G.chapter,false,S);save()};
 paragraph("Speech uses your device's built-in voices, when supported. Reduced motion is respected.","notice");
 if(Art.hasPack())paragraph("Reference art pack active.","notice");
 else paragraph("Optional high-resolution reference art: load the supplied art-pack.json.","notice");
 let file=e("input",null,"notice");file.type="file";file.accept=".json,application/json";file.setAttribute("aria-label","Import reference art pack");file.onchange=async()=>{if(!file.files[0]||importing)return;importing=true;try{await Art.importPack(await file.files[0].text());feedback="Reference artwork loaded."}catch(err){feedback="Could not load art pack: "+err.message}finally{importing=false;render()}};
 if(feedback)paragraph(feedback,"feedback");
 nav([["Export save",()=>{let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:"application/json"}));a.download="lone-save.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}],["Return",()=>go(returnScreen)]]);
 }else if(screen==="credits"){header("Credits");paragraph("An original atmospheric puzzle novel. Original writing, procedural environments, animated 3D busts and depth portraits, and synthesized ambient music. Optional artwork based on the creator's supplied references. No external music or game assets are required.");b("Return",()=>go("menu"))}
 else if(screen==="journal"){header("Evidence archive");paragraph("Recovered records: "+G.solved.length+" / "+chapters.length,"notice");let d=e("div",null,"archive");if(!G.solved.length)paragraph("No records verified yet.");G.solved.forEach(i=>{let r=e("div",null,"record",d);e("span",String(i+1).padStart(2,"0"),"pill",r);e("b",chapters[i].title,null,r);e("p",chapters[i].reveal,null,r);let z=e("details",null,null,r);e("summary","Original evidence",null,z);chapters[i].clues.forEach(v=>e("p",v,null,z))});b("Return",()=>go("play"))}
 else if(screen==="log"){header("Dialogue history");let d=e("div",null,"archive");if(!G.log.length)paragraph("No previous dialogue.");G.log.slice(-80).reverse().forEach(v=>{let r=e("div",null,"record",d);e("span",v.speaker,"pill",r);e("p",v.text,null,r)});b("Return",()=>go("play"))}
 else if(screen==="map"){header("Museum map");let d=e("div",null,"map");Object.entries(locs).forEach(([k,v])=>{let count=G.solved.filter(i=>chapters[i].loc===k).length;e("div",v+" · "+count+" verified","record",d)});paragraph("The map records visited locations; the investigation follows a fixed chapter order.","notice");b("Return",()=>go("play"))}
 else if(screen==="ending"){let v=endings[G.ending];if(!v){go("menu");return}e("div","✿  ◇  ✿","titleflower");e("div","ENDING UNLOCKED","meta");e("h1",v[0]);paragraph(v[1]);paragraph(G.solved.length+" verified records · "+G.attempts+" incorrect attempts · "+G.hints+" hints · "+Math.round(G.elapsed/60)+" min played","notice");list([["Revisit the final choice",()=>{G.ending=null;G.phase="final";go("play")}],["Main menu",()=>go("menu")]])}
 else if(screen==="play"){
 e("div",String(G.chapter+1).padStart(2,"0")+"  /  "+c.title.toUpperCase(),"meta");
 if(G.phase==="dialogue"){let [name,text]=c.dialogue[G.line];if(name!=="Narrator")e("div",name+(cast[name]?" · "+cast[name].role:""),"speaker");paragraph(text,"dialogue");let n=nav([["Continue →",advance],[auto?"Auto: on":"Auto: off",()=>{auto=!auto;render()}],...(S.voice&&cast[name]?[["▶ Voice",()=>Audio.speak(text,name,S)]]:[])]);n.children[0].classList.add("primary");
 const k=G.chapter+":"+G.line;if(k!==spokenKey&&S.voice&&cast[name]){spokenKey=k;Audio.speak(text,name,S)}if(timer)clearTimeout(timer);if(auto)timer=setTimeout(advance,Math.max(2200,Math.min(12000,text.length*60)))}
 else if(G.phase==="inspect"){header("Investigate");paragraph("Inspect each object before reconstructing the event.");c.clues.forEach((v,i)=>b(G.seen.includes(i)?"✓ "+v:"Inspect record "+(i+1),()=>{if(!G.seen.includes(i))G.seen.push(i);save();render()},area,"cluebtn"+(G.seen.includes(i)?" selected":"")));let x=b("Reconstruct →",()=>changePhase("puzzle"),area,"primary");x.disabled=G.seen.length<c.clues.length}
 else if(G.phase==="puzzle")renderPuzzle(p);
 else if(G.phase==="reveal"){e("div","✿  RECORD VERIFIED","speaker");paragraph(c.reveal,"dialogue");b(c.decision?"Respond →":G.chapter===chapters.length-1?"Final control →":"Next chapter →",()=>c.decision?changePhase("decision"):nextChapter(),area,"primary")}
 else if(G.phase==="decision"){header("What do you do?");list(c.decision.map((v,i)=>[v,()=>decision(i)]))}
 else if(G.phase==="response"){let i=G.choices[G.chapter];e("div",c.speaker,"speaker");paragraph(c.decisionResult?.[i]|| (i===0?"Thank you. I'll remember what you chose.":"I understand. Let's make sure the records are safe."),"dialogue");b("Next chapter →",nextChapter,area,"primary")}
 else if(G.phase==="final"){header("The final instruction");paragraph("Every record is verified. The museum no longer needs to repeat the day.");list([["Release the town",()=>finish("dawn")],["Preserve the memorial archive",()=>finish("archive")],["Keep the loop running",()=>finish("loop")],...(G.trust>=8&&G.solved.length===chapters.length?[["Let the residents choose",()=>finish("true"),"primary"]]:[])]);paragraph("Your earlier decisions determine whether the fourth choice is available.","notice")}
 nav([["Archive",()=>go("journal")],["History",()=>go("log")],["Map",()=>go("map")],["Save / menu",()=>go("menu")]])
 }
 if(saveWarning)paragraph("Local storage is unavailable; progress may not survive closing the browser.","feedback");save()
}
$("settings").onclick=()=>{returnScreen=screen==="settings"?"menu":screen;go("settings")};
window.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&screen==="play"){go("menu")}if(ev.key===" "&&screen==="play"&&G.phase==="dialogue"&&ev.target.tagName!=="BUTTON"&&ev.target.tagName!=="INPUT"){ev.preventDefault();advance()}});
const Audio=(()=>{let ac,master,amb,voices=[],filters=[],lfo;function start(){if(ac){if(ac.state==="suspended")ac.resume().catch(()=>{});return}try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=S.volume;master.connect(ac.destination);amb=ac.createGain();amb.gain.value=0;amb.connect(master);let low=ac.createBiquadFilter();low.type="lowpass";low.frequency.value=420;low.Q.value=.7;low.connect(amb);[110,164.814,220,261.626].forEach((f,i)=>{let o=ac.createOscillator(),g=ac.createGain();o.type=i===3?"triangle":"sine";o.frequency.value=f;g.gain.value=[.055,.032,.025,.012][i];o.connect(g);g.connect(low);o.start();voices.push(o);filters.push(g)});lfo=ac.createOscillator();let mod=ac.createGain();lfo.frequency.value=.12;mod.gain.value=.005;lfo.connect(mod);mod.connect(filters[0].gain);lfo.start();sync(G.chapter,false,S)}catch{}}
function sync(ch,intense,s){if(!ac)return;const t=ac.currentTime,late=ch/(chapters.length-1);master.gain.setTargetAtTime(s.volume,t,.15);amb.gain.setTargetAtTime(s.music&&!intense?.75:0,t,intense?.055:1.4);let base=[110,164.814,220,261.626];voices.forEach((o,i)=>o.frequency.setTargetAtTime(base[i]*(1-late*[.035,.085,.11,.17][i]),t,2.5));filters[3].gain.setTargetAtTime(.012+late*.024,t,2)}
function preview(f){start();if(!ac)return;let t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.connect(g);g.connect(master);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.start(t);o.stop(t+.42)}
function chime(ok){preview(ok?440:130)}
function cancelVoice(){try{speechSynthesis.cancel()}catch{}}
function speak(text,name,s){if(!s.voice)return;try{cancelVoice();const u=new SpeechSynthesisUtterance(text);u.rate={Mio:.91,Ren:.84,Sae:.94,Yuna:.88,Iori:.8}[name]||.9;u.pitch={Mio:1.15,Ren:.78,Sae:1.02,Yuna:1.08,Iori:.87}[name]||1;u.volume=Math.min(1,s.volume*1.5);speechSynthesis.speak(u)}catch{}}
return {start,sync,preview,chime,cancelVoice,speak}})();
window.LONE_TEST={checkAnswer,endings,defaults};render();
})();