interface VideoPlayerProps {
  videoId: string;
  provider?: 'vimeo' | 'youtube';
}

export function VideoPlayer({ videoId, provider = 'vimeo' }: VideoPlayerProps) {
  const src =
    provider === 'youtube'
      ? `https://www.youtube.com/embed/${videoId}`
      : `https://player.vimeo.com/video/${videoId}?autoplay=0&dnt=1&title=0&byline=0&portrait=0&buttons=0`;

  return (
    <div className="w-full h-full overflow-hidden rounded-lg">
      <iframe
        src={src}
        width="100%"
        height="100%"
        frameBorder="0"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className="aspect-[16/9]"
        title={`Video player for ID ${videoId}`}
      ></iframe>
    </div>
  );
}
