
export const basePath = "";

export const publicPath = (path) => {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
};

export function productImagePath(filename) {
  return publicPath(`/uploads-webp/${filename}.webp`);
}

export function productThumbnailPath(filename) {
  return publicPath(`/uploads-webp/${filename}.webp`);
}
