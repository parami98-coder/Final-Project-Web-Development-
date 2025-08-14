const nativeDPR = window.devicePixelRatio;

function handleZoom() {
  const currentDPR = window.devicePixelRatio;

  if (currentDPR < nativeDPR) {
    // Zoomed out relative to native scale
    document.body.classList.add('zoomed-out');
  } else {
    document.body.classList.remove('zoomed-out');
  }
}

window.addEventListener('load', () => {
  // Store native DPR on load
  nativeDPR = window.devicePixelRatio;
  handleZoom();
});

window.addEventListener('resize', handleZoom);
