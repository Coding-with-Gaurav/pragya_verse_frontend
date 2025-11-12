// src/components/auth/ImageSlider.jsx
import { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';

const images = [
  { url: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=800&h=1200&fit=crop', caption: 'Discover meaningful music' },
  { url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=1200&fit=crop', caption: 'Curated for your soul' },
  { url: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=1200&fit=crop', caption: 'Pragya Geet – Pure devotion' },
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const { theme } = useTheme();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full relative">
      {images.map((img, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
        >
          <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
          <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-t from-black/70 via-transparent to-transparent' : 'bg-gradient-to-t from-black/50 via-transparent to-transparent'}`} />
          <div className="absolute bottom-12 left-12 text-white">
            <h3 className="text-3xl font-bold mb-2 drop-shadow-lg">{img.caption}</h3>
            <p className="text-lg opacity-90 drop-shadow">Experience spiritual harmony</p>
          </div>
        </div>
      ))}
    </div>
  );
}