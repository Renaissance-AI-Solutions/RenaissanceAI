const games={
 opera:['Enter starts the story. Press it again for the first duel. On touchscreens, turn your device sideways and use the on-screen buttons.',
 ['Move','A / D'],['Jump twice','Space'],['Strike','Hold J'],['Dash','Shift'],['Parry','K'],['Pause','Esc']],
 mars:['Pick a planet, then choose Play to face the bots. For a race, open Hangar → Ducks → Duck Rush. Touch players can use the stick and swipe to look.',
 ['Move','W A S D'],['Look','Mouse / arrows'],['Fire','Click or F'],['Jump','Space'],['Dash','Shift'],['Pause','P']],
 inca:['Use a desktop keyboard and a WebGL 2 browser. Press Enter to explore, R for the Moon Road or L for Mirror Lake. Progress saves in this browser.',
 ['Move','W A S D'],['Look','Right-drag or J / L'],['Jump or glide','Space'],['Interact','E'],['Save journey','K'],['Pause','Esc']],
 credits:['Three original games from The AI Renaissance, built with GPT-6.3 Astra in Codex. The illustrations were created with image generation.']
}
const dialog=document.querySelector('dialog'),start=document.querySelector('#start')
for(const button of document.querySelectorAll('[data-game],#credits'))button.onclick=()=>{
 const card=button.closest('article'),id=button.dataset.game||'credits',[description,...keys]=games[id]
 document.querySelector('#genre').textContent=card?'Controls':'The AI Renaissance'
 document.querySelector('#heading').textContent=card?card.querySelector('h2').textContent:'Credits'
 document.querySelector('#desc').textContent=description
 document.querySelector('dl').replaceChildren(...keys.flatMap(([action,key])=>[Object.assign(document.createElement('dt'),{textContent:key}),Object.assign(document.createElement('dd'),{textContent:action})]))
 start.hidden=!card
 if(card)start.href=card.querySelector('a').href
 document.querySelector('#licenses').hidden=!!card
 dialog.showModal()
}
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
