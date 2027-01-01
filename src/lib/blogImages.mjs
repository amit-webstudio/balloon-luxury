// Keep existing city and category assets. Other blog photos and the old
// service cards are withheld pending source verification.
const blogImageDimensions = {
  "/images/blog/ewd-blog-anniversary-01.webp": [1200, 800],
  "/images/blog/ewd-blog-anniversary-02.webp": [1200, 800],
  "/images/blog/ewd-blog-anniversary-03.webp": [1200, 800],
  "/images/blog/ewd-blog-anniversary-04.webp": [1200, 800],
  "/images/blog/ewd-blog-anniversary-06.webp": [736, 980],
  "/images/blog/ewd-blog-anniversary-07.webp": [735, 894],
  "/images/blog/ewd-blog-baby-shower-01.webp": [1200, 800],
  "/images/blog/ewd-blog-baby-shower-02.webp": [1200, 800],
  "/images/blog/ewd-blog-baby-shower-03.webp": [1200, 800],
  "/images/blog/ewd-blog-baby-shower-04.webp": [1200, 800],
  "/images/blog/ewd-blog-baby-shower-06.webp": [1200, 800],
  "/images/blog/ewd-blog-backdrop-01.webp": [1200, 800],
  "/images/blog/ewd-blog-backdrop-02.webp": [1200, 800],
  "/images/blog/ewd-blog-backdrop-03.webp": [1200, 800],
  "/images/blog/ewd-blog-backdrop-04.webp": [1200, 800],
  "/images/blog/ewd-blog-backdrop-05.webp": [736, 981],
  "/images/blog/ewd-blog-backdrop-06.webp": [735, 801],
  "/images/blog/ewd-blog-backdrop-07.webp": [736, 1104],
  "/images/blog/ewd-blog-backdrop-08.webp": [736, 1277],
  "/images/blog/ewd-blog-birthday-01.webp": [1200, 800],
  "/images/blog/ewd-blog-birthday-02.webp": [1200, 800],
  "/images/blog/ewd-blog-birthday-03.webp": [1200, 800],
  "/images/blog/ewd-blog-birthday-04.webp": [1200, 800],
  "/images/blog/ewd-blog-birthday-05.webp": [1200, 800],
  "/images/blog/ewd-blog-birthday-06.webp": [556, 552],
  "/images/blog/ewd-blog-birthday-07.webp": [964, 864],
  "/images/blog/ewd-blog-birthday-08.webp": [1200, 1269],
  "/images/blog/ewd-blog-car-01.webp": [1200, 800],
  "/images/blog/ewd-blog-car-02.webp": [1200, 800],
  "/images/blog/ewd-blog-car-04.webp": [1200, 800],
  "/images/blog/ewd-blog-car-06.webp": [720, 1280],
  "/images/blog/ewd-blog-car-07.webp": [735, 842],
  "/images/blog/ewd-blog-car-08.webp": [736, 981],
  "/images/blog/ewd-blog-home-02.webp": [1200, 900],
  "/images/blog/ewd-blog-home-03.webp": [1200, 800],
  "/images/blog/ewd-blog-romantic-room-01.webp": [1200, 1208],
  "/images/blog/ewd-blog-romantic-room-03.webp": [736, 981],
  "/images/blog/ewd-blog-romantic-room-04.webp": [736, 589],
  "/images/blog/ewd-blog-romantic-room-06.webp": [564, 846],
  "/images/blog/ewd-blog-romantic-room-08.webp": [736, 860],
  "/images/blog/ewd-blog-wedding-01.webp": [1200, 800],
  "/images/blog/ewd-blog-wedding-02.webp": [1200, 800],
  "/images/blog/ewd-blog-wedding-03.webp": [1200, 800],
  "/images/blog/ewd-blog-wedding-04.webp": [1200, 800],
  "/images/blog/ewd-blog-wedding-05.webp": [1200, 800],
  "/images/blog/ewd-blog-wedding-06.webp": [1200, 800],
  "/images/blog/ewd-blog-wedding-08.webp": [1200, 800],
  "/images/cities/jaipur-balloon-decoration.webp": [1200, 800],
  "/images/hero.jpg": [1672, 941],
};

export function canShowBlogImage(src) {
  return src.startsWith("/images/blog/ewd-blog-") || src.startsWith("/images/cities/");
}

/** @param {string} src */
export function getBlogImageDimensions(src) {
  return blogImageDimensions[src] ?? [1672, 941];
}
