/** Browser-only enhancement for the showcase. Native content remains available. */
export function initMotionDemos(root: HTMLElement): () => void {
  const life = new AbortController();
  const on = {signal:life.signal};
  const all = <T extends HTMLElement>(selector:string) => Array.from(root.querySelectorAll<T>(selector));
  const one = <T extends HTMLElement>(selector:string) => root.querySelector<T>(selector);
  const timers = new Set<number>();
  const later=(fn:()=>void,ms:number)=>{const id=window.setTimeout(()=>{timers.delete(id);fn()},ms);timers.add(id);return id};
  const cancel=(id:number|undefined)=>{if(id!==undefined){clearTimeout(id);timers.delete(id)}};
  const dialog=one<HTMLDialogElement>('[data-gm-dialog]');
  const open=one<HTMLButtonElement>('[data-gm-open]');
  if(dialog&&open&&typeof dialog.showModal==='function'){
    open.hidden=false;
    open.addEventListener('click',()=>dialog.showModal(),on);
    dialog.addEventListener('close',()=>{const target=dialog.returnValue?document.getElementById('gm-'+dialog.returnValue):null;dialog.returnValue='';if(target){target.setAttribute('tabindex','-1');target.focus()}else open.focus()},on);
  }
  const query=one<HTMLInputElement>('[data-gm-query]');
  if(query){
    const results=all<HTMLElement>('[data-gm-result]');
    const count=one<HTMLElement>('[data-gm-count]');
    query.addEventListener('input',()=>{
      const q=query.value.trim().toLocaleLowerCase();
      let n=0;for(const item of results){item.hidden=!(item.textContent??'').toLocaleLowerCase().includes(q);if(!item.hidden)n++}
      if(count)count.textContent=n+' résultat(s)';
    },on);
  }
  const draft=one<HTMLTextAreaElement>('[data-gm-draft]');
  const draftCount=one<HTMLElement>('[data-gm-draft-count]');
  const clear=one<HTMLButtonElement>('[data-gm-clear]');
  const updateDraft=()=>{if(draft&&draftCount)draftCount.textContent=draft.value.length+' / '+draft.maxLength};
  draft?.addEventListener('input',updateDraft,on);
  if(clear&&draft){clear.hidden=false;clear.addEventListener('click',()=>{draft.value='';updateDraft();draft.focus()},on)}
  const fuse=one<HTMLButtonElement>('[data-gm-fuse]');
  const undo=one<HTMLButtonElement>('[data-gm-undo]');
  const status=one<HTMLElement>('[data-gm-fuse-status]');
  let fuseTimer:number|undefined;
  if(fuse&&undo&&status){
    fuse.disabled=false;
    fuse.addEventListener('click',()=>{
      cancel(fuseTimer);fuse.disabled=true;undo.disabled=false;undo.focus();
      status.textContent='Exemple marqué. Annulation possible pendant 10 secondes.';
      fuseTimer=later(()=>{fuse.disabled=false;undo.disabled=true;status.textContent='Exemple marqué. Relancer pour recommencer.';if(document.activeElement===undo)fuse.focus()},10000);
    },on);
    undo.addEventListener('click',()=>{cancel(fuseTimer);undo.disabled=true;fuse.disabled=false;status.textContent='Action annulée.';fuse.focus()},on);
    undo.addEventListener('keydown',e=>{if(e.key==='Escape'&&!undo.disabled)undo.click()},on);
  }
  const confirm=one<HTMLButtonElement>('[data-gm-confirm]');
  const hold=one<HTMLButtonElement>('[data-gm-hold]');
  const holdStatus=one<HTMLElement>('[data-gm-hold-status]');
  const progress=one<HTMLProgressElement>('[data-gm-hold-progress]');
  let holdTimer:number|undefined;
  const stopHold=()=>{cancel(holdTimer);holdTimer=undefined;if(progress)progress.value=0};
  const done=()=>{stopHold();if(holdStatus)holdStatus.textContent='Exemple confirmé.'};
  if(confirm&&hold&&holdStatus){
    confirm.disabled=false;hold.disabled=false;
    confirm.addEventListener('click',done,on);
    hold.addEventListener('pointerdown',e=>{if(e.button!==0)return;stopHold();hold.setPointerCapture(e.pointerId);if(progress)progress.value=1;holdStatus.textContent='Maintenir ou choisir Confirmer.';holdTimer=later(done,850)},on);
    for(const event of ['pointerup','pointercancel','lostpointercapture','blur'] as const)hold.addEventListener(event,stopHold,on);
    hold.addEventListener('keydown',e=>{if(e.key==='Escape')stopHold();if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();stopHold();if(progress)progress.value=1;holdTimer=later(done,850)}},on);
    hold.addEventListener('keyup',stopHold,on);
  }
  const toast=one<HTMLButtonElement>('[data-gm-toast]');
  const stack=one<HTMLUListElement>('[data-gm-stack]');
  const announce=one<HTMLElement>('[data-gm-announce]');
  if(toast&&stack&&announce){
    toast.disabled=false;
    toast.addEventListener('click',()=>{
      if(stack.children.length>=4){announce.textContent='Limite de quatre messages. Fermer un message pour continuer.';return}
      const item=document.createElement('li');const content=document.createElement('span');content.textContent='Message de démonstration';
      const del=document.createElement('button');del.type='button';del.textContent='Fermer';del.setAttribute('aria-label','Fermer le message de démonstration');
      del.addEventListener('click',()=>{item.remove();announce.textContent='Message fermé.';toast.focus()},on);
      item.append(content,del);stack.prepend(item);announce.textContent='Nouveau message de démonstration.';
    },on);
  }
  return ()=>{life.abort();for(const timer of timers)clearTimeout(timer);timers.clear()};
}
