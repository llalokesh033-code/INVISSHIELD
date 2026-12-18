(() => {
  const grid = document.querySelector('#comp-mo5vhymb');
  const section = document.querySelector('#comp-m9gufp6h1');
  const cards = grid
    ? Array.from(grid.querySelectorAll('.wixui-repeater__item'))
    : [];

  if (
    !section ||
    cards.length < 2 ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) {
        return;
      }

      observer.disconnect();

      const bounds = grid.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      const spreadOrder = [...cards.slice(1), cards[0]];

      spreadOrder.forEach((card, index) => {
        const cardBounds = card.getBoundingClientRect();
        const offsetX = centerX - (cardBounds.left + cardBounds.width / 2);
        const offsetY = centerY - (cardBounds.top + cardBounds.height / 2);
        const isLeadCard = card === cards[0];
        const animation = card.animate(
          [
            {
              transform: `translate(${offsetX}px, ${offsetY}px) scale(0.96)`,
              opacity: isLeadCard ? 1 : 0,
            },
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
          ],
          {
            duration: 720,
            delay: index * 120,
            easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)',
            fill: 'both',
          },
        );

        animation.onfinish = () => animation.cancel();
      });
    },
    { threshold: 0.3 },
  );

  observer.observe(section);
})();
