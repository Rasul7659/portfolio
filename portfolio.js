for (const dialog of document.querySelectorAll('dialog')) {
  const close = document.createElement('button');
  close.className = 'close';
  close.textContent = '×';
  dialog.prepend(close);
  dialog.querySelector('h2').id = dialog.id + '-title';
  dialog.setAttribute('aria-labelledby', dialog.id + '-title');
  close.setAttribute('aria-label', 'Закрыть');
  for (const trigger of document.querySelectorAll('[data-open="' + dialog.id + '"]')) {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', () => {
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
