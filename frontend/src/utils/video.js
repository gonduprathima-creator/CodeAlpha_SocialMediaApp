export function getEmbedInfo(url) {
  if (!url) return { type: "none", src: null };

  const ytMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/
  );
  if (ytMatch) {
    return {
      type: "youtube",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=0&rel=0`,
    };
  }

  // Assume direct video file link (.mp4, .webm, .mov, etc.)
  return { type: "video", src: url };
}
