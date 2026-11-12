(() => {
  let pressedOutside=null;
  function outsideDialog(event) {
    const dialog=event.target;
    if(dialog?.tagName!=='DIALOG' || !dialog.open) return null;
    const bounds=dialog.getBoundingClientRect();
    return event.clientX<bounds.left || event.clientX>bounds.right ||
      event.clientY<bounds.top || event.clientY>bounds.bottom ? dialog : null;
  }
  // Both ends of the gesture must be outside, so dragging content cannot dismiss it.
  document.addEventListener('pointerdown',event=>{
    pressedOutside=event.button===0 && event.isPrimary!==false ? outsideDialog(event) : null;
  },true);
  document.addEventListener('pointercancel',()=>{pressedOutside=null;},true);
  document.addEventListener('click',event=>{
    const dialog=event.button===0 ? outsideDialog(event) : null;
    if(dialog && dialog===pressedOutside) dialog.close();
    pressedOutside=null;
  },true);
})();
