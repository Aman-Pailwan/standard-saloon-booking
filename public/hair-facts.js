(function () {
  const HAIR_FACTS = [
    { badge: '💡 Hair Fact', text: 'Your hair grows about 0.5 inches every month — roughly 6 inches a year.' },
    { badge: '✨ Hair Care Tip', text: 'Rinsing with cool water at the end of a wash helps seal the cuticle for natural shine.' },
    { badge: '✂️ Salon Fact', text: 'Regular trims every 6–8 weeks help prevent split ends from traveling up the hair shaft.' },
    { badge: '🧬 Hair Science', text: 'Hair is made of keratin, the exact same protein that forms your fingernails.' },
    { badge: '💧 Hydration Tip', text: 'Wet hair is more elastic and fragile — gently detangle with a wide-tooth comb.' },
    { badge: '💆 Scalp Care', text: 'A gentle 3-minute scalp massage boosts blood circulation to hair follicles.' },
    { badge: '🔥 Heat Protection', text: 'Always apply a heat protectant spray before blow-drying or using styling irons.' },
    { badge: '☀️ Sun Fact', text: 'Hair actually grows slightly faster in warmer weather due to increased circulation.' },
    { badge: '🪮 Brushing Tip', text: 'Start detangling from the ends and work your way up to minimize breakage.' },
    { badge: '🛏️ Sleep Tip', text: 'Sleeping on a silk or satin pillowcase reduces friction, frizz, and morning tangles.' },
    { badge: '🌿 Strength Fact', text: 'A single healthy strand of hair can support up to 100 grams of weight.' },
    { badge: '🎨 Color Care', text: 'Sulfate-free shampoos help lock in hair color and keep treated hair vibrant longer.' }
  ];

  function pickRandomFacts(count) {
    const pool = HAIR_FACTS.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    return pool.slice(0, count);
  }

  function buildTickerMarkup(facts) {
    const items = facts.map(function (fact) {
      return (
        '<span class="festival-badge">' + fact.badge + '</span>' +
        '<span class="festival-text">' + fact.text + '</span>' +
        '<span class="ticker-divider">✦</span>'
      );
    }).join('');

    const dailySlot =
      '<span class="festival-badge">⏰ Daily Slots</span>' +
      '<span class="festival-text">Bookings open daily at <strong>9:00 PM IST</strong> · नियमित बुकिंग रोज रात्री <strong>९:०० वाजता</strong></span>' +
      '<span class="ticker-divider">✦</span>';

    return items + dailySlot;
  }

  document.addEventListener('DOMContentLoaded', function () {
    const containers = document.querySelectorAll('.festival-ticker-content');
    if (!containers.length) return;

    const selected = pickRandomFacts(3);
    const markup = buildTickerMarkup(selected);
    containers.forEach(function (el) {
      el.innerHTML = markup;
    });
  });
})();
