import { useEffect, useMemo, useRef, useState } from 'react';

const deriveWebmUrlFromMp4 = (mp4Url) => mp4Url?.replace(/\.mp4(\?.*)?$/i, '.webm$1');
const derivePosterUrlFromMp4 = (mp4Url) => mp4Url?.replace(/\.mp4(\?.*)?$/i, '.jpg$1');

const AutoPlayVideoTile = ({
  mp4Url,
  webmUrl,
  posterUrl,
  className = '',
  onClick
}) => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  const sources = useMemo(() => {
    const resolvedWebm = webmUrl || deriveWebmUrlFromMp4(mp4Url);
    const resolvedPoster = posterUrl || derivePosterUrlFromMp4(mp4Url);
    return { mp4: mp4Url, webm: resolvedWebm, poster: resolvedPoster };
  }, [mp4Url, webmUrl, posterUrl]);

  useEffect(() => {
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const isVisible = entry && entry.isIntersecting && entry.intersectionRatio >= 0.6;

        if (entry?.isIntersecting) setShouldLoad(true);

        if (isVisible) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.25, 0.6, 1] }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`} onClick={onClick}>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={sources.poster}
        className="w-full h-full object-cover"
      >
        {shouldLoad && (
          <>
            {sources.webm ? <source src={sources.webm} type="video/webm" /> : null}
            {sources.mp4 ? <source src={sources.mp4} type="video/mp4" /> : null}
          </>
        )}
      </video>
      {!shouldLoad && (
        <div className="absolute inset-0 bg-black/10" aria-hidden="true" />
      )}
    </div>
  );
};

export default AutoPlayVideoTile;
