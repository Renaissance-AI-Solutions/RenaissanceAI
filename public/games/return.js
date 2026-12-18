;(()=>{
const back=document.getElementById('arcade-back')
let timer
const hide=()=>back.classList.add('asleep')
function reveal(){back.classList.remove('asleep');clearTimeout(timer);timer=setTimeout(hide,4600)}
reveal()
window.addEventListener('pointermove',e=>{if(e.clientY<10&&!document.pointerLockElement)reveal()})
window.addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')reveal();else if(e.target!==back)hide()},true)
window.addEventListener('pointerdown',e=>{if(!back.contains(e.target))hide()},true)
back.addEventListener('keydown',e=>e.stopPropagation())
})()
