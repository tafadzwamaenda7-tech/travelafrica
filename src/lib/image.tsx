export function fallbackImage(width = 400, height = 300) {
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#6b7280" font-family="Arial, sans-serif" font-size="16">
        Travel Africa
      </text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

export function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  const target = e.currentTarget;
  if (target.dataset["retried"]) {
    target.src = fallbackImage();
  } else {
    target.dataset["retried"] = "true";
    setTimeout(() => {
      target.src = `${target.src}?retry=${Date.now()}`;
    }, 1000);
  }
}

export function onContainerError(e: React.SyntheticEvent<HTMLDivElement>) {
  const container = e.currentTarget;
  const img = container.querySelector("img");
  if (img && !img.dataset["retried"]) {
    img.dataset["retried"] = "true";
    setTimeout(() => {
      const src = img.src;
      img.src = `${src}?retry=${Date.now()}`;
    }, 1000);
  } else {
    container.style.background = "linear-gradient(135deg, #1A5276 0%, #2980B9 100%)";
    if (img) img.style.display = "none";
  }
}
