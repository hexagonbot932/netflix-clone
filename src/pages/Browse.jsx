import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, ChevronDown, Play, Info } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import ContentRow from '../components/ContentRow';
import DetailModal from '../components/DetailModal';
import { getTrending, getPopular, getTopRated, getByGenre, searchContent, getImageUrl } from '../services/tmdb';

const Browse = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [heroContent, setHeroContent] = useState(null);
  const [selectedContent, setSelectedContent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [popularTVShows, setPopularTVShows] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    const [trending, popular, topRated, tvShows, action, comedy] = await Promise.all([
      getTrending('movie', 'week'),
      getPopular('movie'),
      getTopRated('movie'),
      getPopular('tv'),
      getByGenre(28, 'movie'), // Action
      getByGenre(35, 'movie'), // Comedy
    ]);

    setTrendingMovies(trending);
    setPopularMovies(popular);
    setTopRatedMovies(topRated);
    setPopularTVShows(tvShows);
    setActionMovies(action);
    setComedyMovies(comedy);

    if (trending.length > 0) {
      setHeroContent(trending[0]);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const results = await searchContent(searchQuery);
      setSearchResults(results);
    }
  };

  const handleContentClick = (content) => {
    setSelectedContent(content);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      {/* Header */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black to-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-8">
            <svg 
              viewBox="0 0 111 30" 
              className="h-6 fill-[#e50914] cursor-pointer"
              onClick={() => navigate('/browse')}
            >
              <path d="M105.06233,14.2806261 L110.999156,30 L105.999146,30 L102.122156,20.4013826 L98.2451564,30 L93.2451564,30 L99.1821564,14.2806261 L93.5071564,0 L98.5071564,0 L102.122156,9.59862385 L105.737156,0 L110.737156,0 L105.06233,14.2806261 Z M90.4686475,0 L90.4686475,30 L85.4686475,30 L85.4686475,0 L90.4686475,0 Z M81.9055207,26.93 C77.7186241,26.93 74.9391486,24.2181388 74.9391486,20.7373589 L74.9391486,0 L79.9391486,0 L79.9391486,20.4625777 C79.9391486,21.6910213 80.6745611,22.5573693 81.9055207,22.5573693 C83.1364803,22.5573693 83.8718928,21.6910213 83.8718928,20.4625777 L83.8718928,0 L88.8718928,0 L88.8718928,20.7373589 C88.8718928,24.2181388 86.0924173,26.93 81.9055207,26.93 Z M71.5723269,30 L66.5723269,30 L66.5723269,0 L73.3025756,0 C77.3417389,0 79.8194057,2.43212642 79.8194057,6.36460211 C79.8194057,10.2970778 77.3417389,12.7292042 73.3025756,12.7292042 L71.5723269,12.7292042 L71.5723269,30 Z M71.5723269,4.71848892 L71.5723269,7.93710588 L72.938501,7.93710588 C74.1194438,7.93710588 74.7888557,7.26330091 74.7888557,6.36460211 C74.7888557,5.46590332 74.1194438,4.71848892 72.938501,4.71848892 L71.5723269,4.71848892 Z M61.4077542,30 L56.4077542,30 L56.4077542,0 L61.4077542,0 L61.4077542,30 Z M50.0196404,30 L45.0196404,30 L45.0196404,0 L50.0196404,0 L50.0196404,30 Z M41.4564856,30 L36.4564856,30 L36.4564856,0 L41.4564856,0 L41.4564856,30 Z M32.8933109,30 L27.8933109,30 L27.8933109,0 L34.6235596,0 C38.6627229,0 41.1403897,2.43212642 41.1403897,6.36460211 C41.1403897,10.2970778 38.6627229,12.7292042 34.6235596,12.7292042 L32.8933109,12.7292042 L32.8933109,30 Z M32.8933109,4.71848892 L32.8933109,7.93710588 L34.2594851,7.93710588 C35.4404278,7.93710588 36.1098397,7.26330091 36.1098397,6.36460211 C36.1098397,5.46590332 35.4404278,4.71848892 34.2594851,4.71848892 L32.8933109,4.71848892 Z M24.6560821,30 L19.6560821,30 L19.6560821,0 L24.6560821,0 L24.6560821,30 Z M15.8413513,30 L10.8413513,30 L10.8413513,0 L15.8413513,0 L15.8413513,30 Z M4.78246636,30 L0,30 L0,0 L4.78246636,0 L4.78246636,30 Z"></path>
            </svg>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm hover:text-gray-300 transition-colors">Home</a>
              <a href="#" className="text-sm hover:text-gray-300 transition-colors">TV Shows</a>
              <a href="#" className="text-sm hover:text-gray-300 transition-colors">Movies</a>
              <a href="#" className="text-sm hover:text-gray-300 transition-colors">New & Popular</a>
              <a href="#" className="text-sm hover:text-gray-300 transition-colors">My List</a>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            {showSearch ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2 bg-black border border-white px-3 py-1">
                <Search className="w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Titles, people, genres"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 focus-visible:ring-0 text-white w-64"
                  autoFocus
                />
              </form>
            ) : (
              <button onClick={() => setShowSearch(true)} className="hover:text-gray-300 transition-colors">
                <Search className="w-5 h-5" />
              </button>
            )}
            <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300 transition-colors" />
            <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-colors">
              <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center text-sm font-semibold">
                U
              </div>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      {heroContent && (
        <div className="relative h-[80vh] w-full">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${getImageUrl(heroContent.backdrop_path, 'original')})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent"></div>
          </div>
          
          <div className="relative h-full flex flex-col justify-center px-8 md:px-16 max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              {heroContent.title || heroContent.name}
            </h1>
            <p className="text-lg md:text-xl mb-6 line-clamp-3">
              {heroContent.overview}
            </p>
            <div className="flex items-center gap-4">
              <Button 
                onClick={() => handleContentClick(heroContent)}
                size="lg"
                className="bg-white hover:bg-white/80 text-black px-8 py-6 text-xl font-semibold flex items-center gap-2"
              >
                <Play className="w-6 h-6 fill-current" />
                Play
              </Button>
              <Button 
                onClick={() => handleContentClick(heroContent)}
                size="lg"
                variant="secondary"
                className="bg-gray-500/70 hover:bg-gray-500/50 text-white px-8 py-6 text-xl font-semibold flex items-center gap-2"
              >
                <Info className="w-6 h-6" />
                More Info
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Content Rows */}
      <div className="relative z-10 -mt-32 pb-20 space-y-12">
        {searchResults.length > 0 ? (
          <ContentRow 
            title="Search Results" 
            items={searchResults} 
            onItemClick={handleContentClick}
          />
        ) : (
          <>
            <ContentRow 
              title="Trending Now" 
              items={trendingMovies} 
              onItemClick={handleContentClick}
            />
            <ContentRow 
              title="Popular on Netflix" 
              items={popularMovies} 
              onItemClick={handleContentClick}
            />
            <ContentRow 
              title="Top Rated" 
              items={topRatedMovies} 
              onItemClick={handleContentClick}
            />
            <ContentRow 
              title="TV Shows" 
              items={popularTVShows} 
              onItemClick={handleContentClick}
            />
            <ContentRow 
              title="Action Movies" 
              items={actionMovies} 
              onItemClick={handleContentClick}
            />
            <ContentRow 
              title="Comedy Movies" 
              items={comedyMovies} 
              onItemClick={handleContentClick}
            />
          </>
        )}
      </div>

      {/* Detail Modal */}
      {showModal && selectedContent && (
        <DetailModal 
          content={selectedContent}
          onClose={() => {
            setShowModal(false);
            setSelectedContent(null);
          }}
        />
      )}
    </div>
  );
};

export default Browse;