import React, { useState, useCallback, useRef } from 'react';
import { VideoFile } from './types';
import Header from './components/Header';
import VideoUpload from './components/VideoUpload';
import Editor from './components/Editor';
import AdBanner from './components/AdBanner';

const App: React.FC = () => {
  const [videos, setVideos] = useState<VideoFile[]>([]);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFilesSelect = useCallback((files: File[]) => {
    const newVideos: VideoFile[] = files
        .filter(file => file.type.startsWith('video/'))
        .map(file => ({
          id: `${file.name}-${Date.now()}`,
          file,
          previewUrl: URL.createObjectURL(file),
          isEnhanced: false,
          enhancementDescription: '',
        }));

    setVideos(prev => [...prev, ...newVideos]);
    if (!selectedVideoId && newVideos.length > 0) {
      setSelectedVideoId(newVideos[0].id);
    }
  }, [selectedVideoId]);

  const handleEnhance = useCallback((videoId: string, description: string) => {
    setVideos(prevVideos => prevVideos.map(v => 
      v.id === videoId ? { ...v, isEnhanced: true, enhancementDescription: description } : v
    ));
  }, []);
  
  const selectedVideo = videos.find(v => v.id === selectedVideoId);
  
  const handleAddMoreClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      handleFilesSelect(Array.from(event.target.files));
      event.target.value = ''; // Reset input to allow re-uploading the same file
    }
  };

  const FileListItem: React.FC<{video: VideoFile}> = ({ video }) => (
    <button 
        onClick={() => setSelectedVideoId(video.id)}
        className={`w-full text-left p-2 rounded-lg flex items-center gap-3 transition-colors ${selectedVideoId === video.id ? 'bg-indigo-500/30' : 'hover:bg-gray-700/50'}`}
    >
        <video src={video.previewUrl} className="w-16 h-10 rounded object-cover bg-black" muted />
        <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-gray-200 truncate">{video.file.name}</p>
            <p className={`text-xs ${video.isEnhanced ? 'text-green-400' : 'text-gray-400'}`}>{video.isEnhanced ? 'Enhanced' : 'Pending'}</p>
        </div>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <Header />
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {videos.length === 0 ? (
          <div className="flex-1 flex flex-col">
            <VideoUpload onFilesSelect={handleFilesSelect} />
            <AdBanner />
          </div>
        ) : (
          <>
            {/* Sidebar for Batch Processing */}
            <aside className="w-full md:w-64 lg:w-80 bg-gray-800/50 border-r border-gray-700 p-4 flex flex-col">
              <h2 className="text-lg font-semibold mb-4">Video Queue</h2>
              <div className="flex-1 overflow-y-auto space-y-2 pr-2">
                {videos.map(video => <FileListItem key={video.id} video={video}/>)}
              </div>
              <div className="mt-4 space-y-2">
                <button 
                    onClick={() => alert("Batch processing started! (Simulation)")}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                  >
                    Process All
                </button>
                <button 
                    onClick={handleAddMoreClick}
                    className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                  >
                    Add More Videos...
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  multiple
                  accept="video/*"
                />
              </div>
            </aside>
            
            {/* Main Editor */}
            {selectedVideo ? (
              <Editor video={selectedVideo} onEnhance={handleEnhance} />
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                <p>Select a video to start editing.</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;