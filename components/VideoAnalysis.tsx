
import React, { useState, useRef, useEffect } from 'react';
import type { AnalysisResult } from '../types';
import { analyzeVideoContent } from '../services/geminiService';
import { Spinner } from './Spinner';
import { LightbulbIcon, SparklesIcon } from './icons';

interface VideoAnalysisProps {
  videoFile: File;
  onAnalysisComplete: (result: AnalysisResult) => void;
}

const VideoAnalysis: React.FC<VideoAnalysisProps> = ({ videoFile, onAnalysisComplete }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState('');
  const [videoSrc, setVideoSrc] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const src = URL.createObjectURL(videoFile);
    setVideoSrc(src);
    return () => {
      URL.revokeObjectURL(src);
    };
  }, [videoFile]);

  const captureFrame = (video: HTMLVideoElement, time: number): Promise<string> => {
      return new Promise((resolve, reject) => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        if (!context) return reject('Could not get canvas context');

        const onSeeked = () => {
            video.removeEventListener('seeked', onSeeked);
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            const base64Data = dataUrl.split(',')[1];
            resolve(base64Data);
        };
        video.addEventListener('seeked', onSeeked);
        video.currentTime = time;
    });
  }

  const handleAnalyze = async () => {
    if (!videoRef.current) return;
    setIsLoading(true);
    setError(null);
    setSummary('');

    try {
        const video = videoRef.current;
        await new Promise<void>(resolve => {
            if (video.readyState >= 1) { // HAVE_METADATA
                resolve();
            } else {
                video.onloadedmetadata = () => resolve();
            }
        });

        const frames: string[] = [];
        const numFrames = 5;
        const duration = video.duration;
        const interval = duration / (numFrames + 1);

        for (let i = 1; i <= numFrames; i++) {
            const frame = await captureFrame(video, i * interval);
            frames.push(frame);
        }

        const prompt = "Analyze this video and provide a concise summary of its content. Describe the main subject, actions, and overall theme.";
        const result = await analyzeVideoContent(frames, prompt);
        setSummary(result);
        onAnalysisComplete({ summary: result });

    } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="bg-base-200 p-4 sm:p-6 rounded-lg shadow-lg">
      <h2 className="text-lg font-semibold mb-3 text-gray-300">2. Video Preview & Analysis</h2>
      <div className="aspect-video bg-black rounded-md overflow-hidden mb-4">
        {videoSrc && (
          <video ref={videoRef} src={videoSrc} controls className="w-full h-full" crossOrigin="anonymous"></video>
        )}
      </div>
      
      <button
        onClick={handleAnalyze}
        disabled={isLoading}
        className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-all duration-300 disabled:bg-base-300 disabled:cursor-not-allowed"
      >
        {isLoading ? <><Spinner /> Analyzing...</> : <><SparklesIcon className="w-5 h-5"/> Analyze Video Content</>}
      </button>

      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

      {summary && (
        <div className="mt-6">
          <h3 className="text-md font-semibold flex items-center gap-2 mb-2 text-gray-200">
            <LightbulbIcon className="w-5 h-5 text-yellow-400" />
            Analysis Summary
          </h3>
          <p className="bg-base-100 p-4 rounded-md text-gray-300 whitespace-pre-wrap">{summary}</p>
        </div>
      )}
    </div>
  );
};

export default VideoAnalysis;
