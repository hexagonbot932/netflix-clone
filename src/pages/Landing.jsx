import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ChevronRight } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://assets.nflxext.com/ffe/siteui/vlv3/ce449112-3294-449a-b8d3-c4e1fdd7cff5/web/IN-en-20241202-TRIFECTA-perspective_0acfb303-6291-4ad1-806f-dda785f6295a_large.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6">
        <div className="flex items-center">
          <svg viewBox="0 0 111 30" className="h-8 fill-[#e50914]">
            <path d="M105.06233,14.2806261 L110.999156,30 L105.999146,30 L102.122156,20.4013826 L98.2451564,30 L93.2451564,30 L99.1821564,14.2806261 L93.5071564,0 L98.5071564,0 L102.122156,9.59862385 L105.737156,0 L110.737156,0 L105.06233,14.2806261 Z M90.4686475,0 L90.4686475,30 L85.4686475,30 L85.4686475,0 L90.4686475,0 Z M81.9055207,26.93 C77.7186241,26.93 74.9391486,24.2181388 74.9391486,20.7373589 L74.9391486,0 L79.9391486,0 L79.9391486,20.4625777 C79.9391486,21.6910213 80.6745611,22.5573693 81.9055207,22.5573693 C83.1364803,22.5573693 83.8718928,21.6910213 83.8718928,20.4625777 L83.8718928,0 L88.8718928,0 L88.8718928,20.7373589 C88.8718928,24.2181388 86.0924173,26.93 81.9055207,26.93 Z M71.5723269,30 L66.5723269,30 L66.5723269,0 L73.3025756,0 C77.3417389,0 79.8194057,2.43212642 79.8194057,6.36460211 C79.8194057,10.2970778 77.3417389,12.7292042 73.3025756,12.7292042 L71.5723269,12.7292042 L71.5723269,30 Z M71.5723269,4.71848892 L71.5723269,7.93710588 L72.938501,7.93710588 C74.1194438,7.93710588 74.7888557,7.26330091 74.7888557,6.36460211 C74.7888557,5.46590332 74.1194438,4.71848892 72.938501,4.71848892 L71.5723269,4.71848892 Z M61.4077542,30 L56.4077542,30 L56.4077542,0 L61.4077542,0 L61.4077542,30 Z M50.0196404,30 L45.0196404,30 L45.0196404,0 L50.0196404,0 L50.0196404,30 Z M41.4564856,30 L36.4564856,30 L36.4564856,0 L41.4564856,0 L41.4564856,30 Z M32.8933109,30 L27.8933109,30 L27.8933109,0 L34.6235596,0 C38.6627229,0 41.1403897,2.43212642 41.1403897,6.36460211 C41.1403897,10.2970778 38.6627229,12.7292042 34.6235596,12.7292042 L32.8933109,12.7292042 L32.8933109,30 Z M32.8933109,4.71848892 L32.8933109,7.93710588 L34.2594851,7.93710588 C35.4404278,7.93710588 36.1098397,7.26330091 36.1098397,6.36460211 C36.1098397,5.46590332 35.4404278,4.71848892 34.2594851,4.71848892 L32.8933109,4.71848892 Z M24.6560821,30 L19.6560821,30 L19.6560821,0 L24.6560821,0 L24.6560821,30 Z M15.8413513,30 L10.8413513,30 L10.8413513,0 L15.8413513,0 L15.8413513,30 Z M4.78246636,30 L0,30 L0,0 L4.78246636,0 L4.78246636,30 Z"></path>
          </svg>
        </div>
        <Button 
          onClick={() => navigate('/browse')}
          className="bg-[#e50914] hover:bg-[#c11119] text-white px-4 py-2"
        >
          Sign In
        </Button>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-8 text-center" style={{ minHeight: 'calc(100vh - 200px)' }}>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 max-w-4xl">
          Unlimited movies, TV shows, and more
        </h1>
        <p className="text-xl md:text-2xl mb-4">
          Watch anywhere. Cancel anytime.
        </p>
        <p className="text-lg md:text-xl mb-8">
          Ready to watch? Click below to get started.
        </p>
        <Button 
          onClick={() => navigate('/browse')}
          size="lg"
          className="bg-[#e50914] hover:bg-[#c11119] text-white text-xl px-8 py-6 flex items-center gap-2"
        >
          Get Started
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>

      {/* Features Section */}
      <div className="relative z-10 border-t-8 border-[#222] py-16">
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Enjoy on your TV
            </h2>
            <p className="text-xl md:text-2xl">
              Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.
            </p>
          </div>
          <div className="relative">
            <img src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png" alt="TV" className="relative z-10" />
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t-8 border-[#222] py-16">
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
            <img src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/mobile-0819.jpg" alt="Download" className="relative z-10" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Download your shows to watch offline
            </h2>
            <p className="text-xl md:text-2xl">
              Save your favorites easily and always have something to watch.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t-8 border-[#222] py-12 text-gray-400">
        <div className="max-w-6xl mx-auto px-8">
          <p className="mb-6">Questions? Contact us.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <a href="#" className="hover:underline">FAQ</a>
            <a href="#" className="hover:underline">Help Center</a>
            <a href="#" className="hover:underline">Account</a>
            <a href="#" className="hover:underline">Media Center</a>
            <a href="#" className="hover:underline">Investor Relations</a>
            <a href="#" className="hover:underline">Jobs</a>
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline">Privacy</a>
          </div>
          <p className="mt-6 text-sm">Netflix Clone</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;