
export const basePath = "/poshana";

export const publicPath = (path) => {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
};

// تصاویر اصلی محصولات
export function productImagePath(filename) {
  return publicPath(`/uploads-webp/${filename}.webp`);
}

// تصاویر کوچک مخصوص کارت محصولات
export function productThumbnailPath(filename) {
  return publicPath(`/uploads-thumb/${filename}.webp`);
}










// export const basePath = "";

// export const publicPath = (path) => {
//   return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
// };

// export function productImagePath(filename) {
//   return publicPath(`/uploads-webp/${filename}.webp`);
// }