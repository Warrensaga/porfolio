export const waLink = (msg: string = "Hi Warren, I'd like a website for my business."): string =>
  `https://wa.me/254718087085?text=${encodeURIComponent(msg)}`;
