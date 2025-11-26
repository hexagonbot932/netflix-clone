import React, { useState } from 'react';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { getImageUrl } from '../services/tmdb';

const ContentCard = ({ content, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  const imageUrl = getImageUrl(
    content.backdrop_path || content.poster_path,
    'w500'
  );

  return (
    <div 
      className="relative flex-shrink-0 w-64 cursor-pointer transition-all duration-300 ease-in-out"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className={`relative rounded overflow-hidden ${
        isHovered ? 'scale-110 z-20 shadow-2xl' : 'scale-100'
      } transition-transform duration-300`}>
        {/* Thumbnail */}
        <div className="relative aspect-video bg-gray-800">
          <img 
            src={imageUrl}
            alt={content.title || content.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Hover Content */}
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full bg-white hover:bg-white/80 flex items-center justify-center transition-colors">
                  <Play className="w-4 h-4 text-black fill-current ml-0.5" />
                </button>
                <button className="w-8 h-8 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors">
                  <ThumbsUp className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center ml-auto transition-colors">
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              <h3 className="font-bold text-sm line-clamp-1">
                {content.title || content.name}
              </h3>
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <span className="text-green-500 font-semibold">
                  {Math.round(content.vote_average * 10)}% Match
                </span>
                {content.release_date && (
                  <span>{new Date(content.release_date).getFullYear()}</span>
                )}
                {content.first_air_date && (
                  <span>{new Date(content.first_air_date).getFullYear()}</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentCard;