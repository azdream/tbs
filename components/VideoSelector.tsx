
import React, { useRef } from 'react';
import type { SampleVideo } from '../types';
import { UploadIcon } from './icons';

const sampleVideos: SampleVideo[] = [
  { id: 1, title: 'DIY Craft Project', thumbnailUrl: 'https://picsum.photos/seed/craft/400/225', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4' },
  { id: 2, title: 'Nature Documentary', thumbnailUrl: 'https://picsum.photos/seed/nature/400/225', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' },
  { id: 3, title: 'Cooking Tutorial', thumbnailUrl: 'https://picsum.photos/seed/cooking/400/225', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4' },
  { id: 4, title: 'Tech Review', thumbnailUrl: 'https://picsum.photos/seed/tech/400/225', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4' },
  { id: 5, title: 'City Tour', thumbnailUrl: 'https://picsum.photos/seed/city/400/225', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4' },
  { id: 6, title: 'Workout Routine', thumbnailUrl: 'https://picsum.photos/seed/workout/400/225', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' },
];

interface VideoSelectorProps {
  onVideoSelect: (videoFile: File) => void;
}

const VideoSelector: React.FC<VideoSelectorProps> = ({ onVideoSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSampleVideoClick = async (video: SampleVideo) => {
    try {
      const response = await fetch(video.videoUrl);
      const blob = await response.blob();
      const file = new File([blob], `${video.title.replace(/\s/g, '_')}.mp4`, { type: blob.type });
      onVideoSelect(file);
    } catch (error) {
      console.error("Failed to fetch sample video:", error);
      alert("Could not load the sample video. Please try another one.");
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onVideoSelect(file);
    }
  };

  return (
    <section>
      <h2 className="text-lg font-semibold mb-3 text-gray-300">1. Choose a Video</h2>
      <div className="relative">
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-base-300 scrollbar-track-base-200">
          {sampleVideos.map((video) => (
            <div
              key={video.id}
              onClick={() => handleSampleVideoClick(video)}
              className="group flex-shrink-0 w-64 cursor-pointer"
            >
              <div className="relative rounded-lg overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <img src={video.thumbnailUrl} alt={video.title} className="w-full h-36 object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
                <div className="absolute bottom-0 left-0 p-3">
                  <h3 className="text-white font-bold text-md leading-tight">{video.title}</h3>
                </div>
              </div>
            </div>
          ))}
          
          <div className="flex-shrink-0 w-64">
             <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-full border-2 border-dashed border-base-300 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:bg-base-200 hover:border-brand-secondary transition-colors duration-300"
              >
                <UploadIcon className="w-10 h-10 mb-2" />
                <span className="font-semibold">Upload Your Own</span>
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="video/*"
                className="hidden"
              />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSelector;
