/**
 * Animated cat favicon: the tail swishes and the cat blinks now and then.
 * GIF favicons only animate in Firefox, so frames are prebuilt SVG data URLs
 * swapped on a timer. public/favicon.svg is the static first frame.
 */
const cat = (tail, blink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect x="2" y="2" width="60" height="60" rx="13" fill="#17181c"/>
<path d="M41 54C53 54 56 44 51 35" transform="rotate(${tail} 41 54)" stroke="#fbfaf7" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M21 32C16 40 15 50 18 56H42C45 50 44 40 39 32Z" fill="#fbfaf7"/>
<path d="M18 22L19 6L29 14ZM42 22L41 6L31 14Z" fill="#fbfaf7"/>
<ellipse cx="30" cy="24" rx="13" ry="11" fill="#fbfaf7"/>
<path d="M20 11L21 18L25 15ZM40 11L39 18L35 15Z" fill="#e8a0a8"/>
${blink
  ? '<path d="M23 25h5M32 25h5" stroke="#17181c" stroke-width="2" stroke-linecap="round"/>'
  : '<ellipse cx="25.5" cy="24" rx="2.4" ry="3.2" fill="#17181c"/><ellipse cx="34.5" cy="24" rx="2.4" ry="3.2" fill="#17181c"/>'}
<path d="M28.4 29h3.2L30 31Z" fill="#e2553a"/>
</svg>`;

const url = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

export function animateFavicon() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const link = document.querySelector('link[rel="icon"]');
  if (!link) return;

  const swish = [0, -6, -12, -16, -12, -6, 0, 6, 10, 6];
  const frames = swish.map((a) => url(cat(a, false)));
  const blink = url(cat(0, true));

  let i = 0;
  let tick = 0;
  setInterval(() => {
    tick++;
    // Blink for one frame roughly every five seconds, between swishes.
    if (tick % 32 === 0) {
      link.href = blink;
      return;
    }
    i = (i + 1) % frames.length;
    link.href = frames[i];
  }, 160);
}
