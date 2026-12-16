// Keep the schematic visible even without JavaScript. Start the pulse on entry.
const tracer = document.querySelector('.tracer picture');
if (tracer && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watcher = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.35) return;
    const mobile = tracer.querySelector('source');
    const image = tracer.querySelector('img');
    mobile.srcset = mobile.srcset.replace('#still', '');
    image.src = image.src.replace('#still', '');
    watcher.disconnect();
  }, {threshold: 0.35});
  watcher.observe(tracer);
}
