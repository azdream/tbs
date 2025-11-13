
import React, { useState } from 'react';
import Header from './components/Header';
import VideoSelector from './components/VideoSelector';
import VideoAnalysis from './components/VideoAnalysis';
import GroundedSearch from './components/GroundedSearch';
import YouTubeFeed from './components/YouTubeFeed';
import type { AnalysisResult } from './types';

const App: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);
  const [videoAnalysis, setVideoAnalysis] = useState<AnalysisResult | null>(null);
  const [analysisKey, setAnalysisKey] = useState<number>(0);

  const handleVideoSelect = (videoFile: File) => {
    setSelectedVideo(videoFile);
    setVideoAnalysis(null);
    setAnalysisKey(prevKey => prevKey + 1); // Reset analysis components
  };

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setVideoAnalysis(result);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 flex flex-col gap-8">
        <YouTubeFeed />
        <VideoSelector onVideoSelect={handleVideoSelect} />
        
        {selectedVideo && (
          <div key={analysisKey} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <VideoAnalysis 
              videoFile={selectedVideo} 
              onAnalysisComplete={handleAnalysisComplete}
            />
            <div className="flex flex-col gap-8">
               {videoAnalysis && (
                  <GroundedSearch 
                    videoSummary={videoAnalysis.summary} 
                  />
               )}
            </div>
          </div>
        )}

        {!selectedVideo && (
           <div className="text-center py-20 text-gray-400">
              <div className="inline-block bg-base-200 rounded-full p-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.55a2 2 0 01.45 2.42l-2.5 5A2 2 0 0115.5 19H8.5a2 2 0 01-2-2v-7a2 2 0 012-2h5.5a2 2 0 012 2v1zM4 19V5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.472 4.416" />
                  </svg>
              </div>
              <h2 className="mt-4 text-xl font-semibold">Select or upload a video to begin</h2>
              <p className="mt-1 text-gray-500">Choose a sample video or upload your own to get started with the analysis.</p>
           </div>
        )}
      </main>
      <footer className="text-center p-4 text-sm text-gray-500">
        <p>Built with Gemini & React</p>
      </footer>
    </div>
  );
};

export default App;