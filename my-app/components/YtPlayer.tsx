interface YtPlayerProps {
  yt_link: string;
}

export default function YtPlayer({ yt_link }: YtPlayerProps) {
  function getEmbedUrl(url: string) {
    try {
      const parsed = new URL(url);

      let videoId = "";

      if (parsed.hostname.includes("youtu.be")) {
        videoId = parsed.pathname.slice(1);
      } else if (parsed.hostname.includes("youtube.com")) {
        videoId =
          parsed.searchParams.get("v") ||
          parsed.pathname.split("/").pop() ||
          "";
      }

      if (!videoId) return null;

      return `https://www.youtube.com/embed/${videoId}`;
    } catch {
      return null;
    }
  }

  const embedUrl = getEmbedUrl(yt_link);

  if (!embedUrl) return null;

  return (
    <div className="w-full aspect-video overflow-hidden rounded-xl">
      <iframe
        src={embedUrl}
        title="YouTube video player"
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

