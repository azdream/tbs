
import React, { useState, useMemo } from 'react';
import type { YouTubeVideo } from '../types';
import { ShortsIcon, VideoLibraryIcon } from './icons';

// Mock data simulating a user's YouTube subscription feed
const mockYouTubeData: YouTubeVideo[] = [
  { id: 'short1', title: 'Amazing 3D Art Illusion', thumbnailUrl: 'https://picsum.photos/seed/short1/270/480', videoUrl: '#', type: 'short' },
  { id: 'vid1', title: 'Ultimate Guide to Landscape Photography', thumbnailUrl: 'https://picsum.photos/seed/vid1/480/270', videoUrl: '#', type: 'video' },
  { id: 'short2', title: 'Quick & Healthy Lunch Recipe', thumbnailUrl: 'https://picsum.photos/seed/short2/270/480', videoUrl: '#', type: 'short' },
  { id: 'vid2', title: 'Exploring the Ancient Ruins of Rome', thumbnailUrl: 'https://picsum.photos/seed/vid2/480/270', videoUrl: '#', type: 'video' },
  { id: 'short3', title: 'Hilarious Cat Moments', thumbnailUrl: 'https://picsum.photos/seed/short3/270/480', videoUrl: '#', type: 'short' },
  { id: 'vid3', title: 'Building a Custom Mechanical Keyboard', thumbnailUrl: 'https://picsum.photos/seed/vid3/480/270', videoUrl: '#', type: 'video' },
  { id: 'short4', title: 'Mind-Blowing Science Facts', thumbnailUrl: 'https://picsum.photos/seed/short4/270/480', videoUrl: '#', type: 'short' },
  { id: 'vid4', title: 'Learn to Code in 100 Days: Ep. 42', thumbnailUrl: 'https://picsum.photos/seed/vid4/480/270', videoUrl: '#', type: 'video' },
  { id: 'vid5', title: 'Cozy Cabin in the Rainy Woods', thumbnailUrl: 'https://picsum.photos/seed/vid5/480/270', videoUrl: '#', type: 'video' },
  { id: 'short5', title: 'Crazy Skateboard Trick', thumbnailUrl: 'https://picsum.photos/seed/short5/270/480', videoUrl: '#', type: 'short' },
  { id: 'vid6', title: 'Deep Dive into Neural Networks', thumbnailUrl: 'https://picsum.photos/seed/vid6/480/270', videoUrl: '#', type: 'video' },
  { id: 'short6', title: 'How to Make the Perfect Coffee', thumbnailUrl: 'https://picsum.photos/seed/short6/270/480', videoUrl: '#', type: 'short' },
];

const YouTubeFeed: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<'video' | 'short'>('video');

    const filteredContent = useMemo(() => {
        return mockYouTubeData.filter(item => item.type === activeFilter);
    }, [activeFilter]);

    const FilterButton: React.FC<{
        label: string;
        filterType: 'video' | 'short';
        children: React.ReactNode;
    }> = ({ label, filterType, children }) => (
        <button
            onClick={() => setActiveFilter(filterType)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
                activeFilter === filterType 
                ? 'bg-brand-primary text-white' 
                : 'bg-base-200 text-gray-300 hover:bg-base-300'
            }`}
        >
            {children}
            {label}
        </button>
    );

    return (
        <section>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-300">From Your Subscriptions</h2>
                <div className="flex items-center gap-2">
                    <FilterButton label="Videos" filterType="video">
                        <VideoLibraryIcon className="w-5 h-5" />
                    </FilterButton>
                    <FilterButton label="Shorts" filterType="short">
                        <ShortsIcon className="w-5 h-5" />
                    </FilterButton>
                </div>
            </div>

            <div className="overflow-x-auto pb-4 -mb-4 scrollbar-thin scrollbar-thumb-base-300 scrollbar-track-base-200">
                <div className="grid grid-flow-col grid-rows-2 gap-4 auto-cols-[16rem] md:auto-cols-[20rem]">
                    {filteredContent.map(item => (
                        <div key={item.id} className="group cursor-pointer">
                            <div className={`relative rounded-lg overflow-hidden transition-transform duration-300 group-hover:scale-105 shadow-md ${
                                item.type === 'short' ? 'aspect-[9/16]' : 'aspect-video'
                            }`}>
                                <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            </div>
                            <h3 className="text-white font-semibold text-sm mt-2 leading-tight truncate group-hover:text-brand-primary transition-colors">
                                {item.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default YouTubeFeed;
