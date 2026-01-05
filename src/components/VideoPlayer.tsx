interface VideoPlayerProps {
  videoId: string;
}

export function VideoPlayer({ videoId }: VideoPlayerProps) {
  const vimeoSrc = `https://player.vimeo.com/video/${videoId}?autoplay=0&dnt=1&title=0&byline=0&portrait=0&buttons=0`;

  return (
    <div className="w-full h-full overflow-hidden rounded-lg">
      <iframe
        src={vimeoSrc}
        width="100%"
        height="100%"
        frameBorder="0"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className="aspect-[9/16]"
        title={`Vimeo video player for ID ${videoId}`}
      ></iframe>
    </div>
  );
}
