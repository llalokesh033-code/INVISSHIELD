(() => {
  const menu = document.querySelector('#DrpDwnMn0-wtb1');
  const trigger = menu?.querySelector(':scope > a[aria-haspopup="true"]');
  const toggleButton = menu?.querySelector(':scope > button.H4AHlN');
  const submenu = menu?.querySelector(':scope > ul.hyderabad-submenu');

  if (!menu || !trigger || !submenu) {
    return;
  }

  const setOpen = (open) => {
    submenu.setAttribute('aria-hidden', String(!open));
    trigger.setAttribute('aria-expanded', String(open));
    toggleButton?.setAttribute('aria-expanded', String(open));
  };

  menu.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') {
      setOpen(true);
    }
  });

  menu.addEventListener('pointerleave', () => {
    if (!menu.contains(document.activeElement)) {
      setOpen(false);
    }
  });

  menu.addEventListener('focusin', () => setOpen(true));
  menu.addEventListener('focusout', (event) => {
    if (!menu.contains(event.relatedTarget)) {
      setOpen(false);
    }
  });

  toggleButton?.addEventListener('click', () => {
    setOpen(submenu.getAttribute('aria-hidden') === 'true');
  });

  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && submenu.getAttribute('aria-hidden') === 'false') {
      setOpen(false);
      toggleButton?.focus();
    }
  });
})();
