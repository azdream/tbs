
import React from 'react';

interface IconProps {
  className?: string;
}

export const VideoIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.55a2 2 0 01.45 2.42l-2.5 5A2 2 0 0115.5 19H8.5a2 2 0 01-2-2v-7a2 2 0 012-2h5.5a2 2 0 012 2v1zM4 19V5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.472 4.416" />
  </svg>
);

export const UploadIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L15 8l-1.414-1.414a1 1 0 010-1.414L15.879 3a1 1 0 011.414 0zM19 12l-2.293-2.293a1 1 0 00-1.414 0L14 11l1.414 1.414a1 1 0 001.414 0L19 12zM15 15l2.293 2.293a1 1 0 010 1.414L15 20l-1.414-1.414a1 1 0 010-1.414L15.879 15a1 1 0 011.414 0z" />
  </svg>
);

export const LightbulbIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

export const LinkIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
);

export const ShortsIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.77,10.32l-1.2-.5L18,8.6l-1.6-3.43l-3.03,1.26l-1.2-2.73h-3.5l-1.2,2.73L4,5.17L2.4,8.6L3.77,9.82l-1.2,0.5l1.2,0.5l-1.43,1.22l1.6,3.43l3.03-1.26l1.2,2.73h3.5l1.2-2.73l3.03,1.26l1.6-3.43l-1.43-1.22l1.2-0.5ZM10,14.5c-2.49,0-4.5-2.01-4.5-4.5S7.51,5.5,10,5.5s4.5,2.01,4.5,4.5S12.49,14.5,10,14.5Z"/>
    </svg>
);

export const VideoLibraryIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} enableBackground="new 0 0 24 24" viewBox="0 0 24 24" fill="currentColor">
        <g><rect fill="none" height="24" width="24"/></g><g><g><path d="M8,4l2,0V2H8V4z M12,4l2,0V2h-2V4z M8,20l2,0v-2H8V20z M12,20l2,0v-2h-2V20z M20,8l0-2h-2V8H20z M4,8l0-2h2v2H4z M18,22h-2v-2h2V22z M18,6h2V4h-2V6z M22,12l0-2h-2v2H22z M22,18v-2h-2v2H22z M4,12l2,0v-2H4V12z M4,18l2,0v-2H4V18z M20,14h2v-2h-2V14z"/><path d="M16,18H6V8h10V18z M8,10h6v6H8V10z"/></g></g>
    </svg>
);
