// Keep existing city and category assets. Other blog photos and the old
// service cards are withheld pending source verification.
export function canShowBlogImage(src) {
  return src.startsWith("/images/blog/ewd-blog-") || src.startsWith("/images/cities/");
}
