import React, { useState, useEffect } from 'react';
import { X, Play, Plus, ThumbsUp, Volume2, VolumeX } from 'lucide-react';
import { Button } from './ui/button';
import { getDetails, getVideos, getImageUrl } from '../services/tmdb';

const DetailModal = ({ content, onClose }) => {
  const [details, setDetails] = useState(null);
  const [videos, setVideos] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    loadDetails();
  }, [content]);

  const loadDetails = async () => {
    const mediaType = content.media_type || (content.title ? 'movie' : 'tv');
    const [detailsData, videosData] = await Promise.all([
      getDetails(content.id, mediaType),
      getVideos(content.id, mediaType)
    ]);

    setDetails(detailsData);
    setVideos(videosData);

    // Find trailer
    const trailerVideo = videosData.find(
      v => v.type === 'Trailer' && v.site === 'YouTube'
    ) || videosData[0];

    if (trailerVideo) {
      setTrailer(trailerVideo);
    }
  };

  const handlePlayTrailer = () => {
    setShowTrailer(true);
  };

  if (!details) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80" onClick={onClose}>
      <div className="min-h-screen flex items-start justify-center pt-10 pb-20">
        <div 
          className="relative bg-[#181818] rounded-lg shadow-2xl w-full max-w-4xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#181818] hover:bg-[#282828] flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Hero Section */}
          <div className="relative aspect-video w-full">
            {showTrailer && trailer ? (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=${isMuted ? 1 : 0}`}
                title="Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${getImageUrl(details.backdrop_path, 'original')})`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent"></div>
              </div>
            )}

            {/* Title and Actions */}
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h2 className="text-4xl font-bold mb-4">
                {details.title || details.name}
              </h2>
              <div className="flex items-center gap-3">
                <Button 
                  size="lg"
                  onClick={handlePlayTrailer}
                  className="bg-white hover:bg-white/80 text-black px-8 py-6 text-xl font-semibold flex items-center gap-2"
                >
                  <Play className="w-6 h-6 fill-current" />
                  Play
                </Button>
                <button className="w-12 h-12 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors">
                  <Plus className="w-6 h-6" />
                </button>
                <button className="w-12 h-12 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors">
                  <ThumbsUp className="w-6 h-6" />
                </button>
                {showTrailer && trailer && (
                  <button 
                    onClick={() => setIsMuted(!isMuted)}
                    className="w-12 h-12 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center ml-auto transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Content Details */}
          <div className="p-8 space-y-6">
            {/* Overview and Meta */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-4">
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-green-500 font-semibold">
                    {Math.round(details.vote_average * 10)}% Match
                  </span>
                  {details.release_date && (
                    <span>{new Date(details.release_date).getFullYear()}</span>
                  )}
                  {details.first_air_date && (
                    <span>{new Date(details.first_air_date).getFullYear()}</span>
                  )}
                  {details.runtime && (
                    <span>{Math.floor(details.runtime / 60)}h {details.runtime % 60}m</span>
                  )}
                  {details.number_of_seasons && (
                    <span>{details.number_of_seasons} Season{details.number_of_seasons > 1 ? 's' : ''}</span>
                  )}
                </div>
                <p className="text-lg leading-relaxed">{details.overview}</p>
              </div>

              <div className="space-y-2 text-sm">
                {details.genres && details.genres.length > 0 && (
                  <div>
                    <span className="text-gray-400">Genres: </span>
                    <span>{details.genres.map(g => g.name).join(', ')}</span>
                  </div>
                )}
                {details.credits?.cast && details.credits.cast.length > 0 && (
                  <div>
                    <span className="text-gray-400">Cast: </span>
                    <span>{details.credits.cast.slice(0, 5).map(c => c.name).join(', ')}</span>
                  </div>
                )}
                {details.production_companies && details.production_companies.length > 0 && (
                  <div>
                    <span className="text-gray-400">Production: </span>
                    <span>{details.production_companies[0].name}</span>
                  </div>
                )}
              </div>
            </div>

            {/* More Like This */}
            {videos.length > 1 && (
              <div>
                <h3 className="text-xl font-bold mb-4">More Videos</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {videos.slice(0, 6).map((video) => (
                    <div 
                      key={video.id}
                      className="cursor-pointer group"
                      onClick={() => {
                        setTrailer(video);
                        setShowTrailer(true);
                      }}
                    >
                      <div className="relative aspect-video bg-gray-800 rounded overflow-hidden">
                        <img 
                          src={`https://img.youtube.com/vi/${video.key}/hqdefault.jpg`}
                          alt={video.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/60 transition-colors">
                          <Play className="w-12 h-12 fill-white" />
                        </div>
                      </div>
                      <p className="text-sm mt-2 line-clamp-1">{video.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;