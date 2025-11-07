import React, { useState, useMemo, useEffect } from 'react';
import { VideoFile, Adjustments, Lut } from '../types';
import { LUTS, DEFAULT_ADJUSTMENTS } from '../constants';
import { getAIEnhancementDescription } from '../services/geminiService';
import { MagicWandIcon, SlidersIcon, PaletteIcon, ExportIcon } from './icons';

interface EditorProps {
  video: VideoFile;
  onEnhance: (videoId: string, description: string) => void;
}

type Tab = 'ai' | 'luts' | 'adjust' | 'export';
type Resolution = '720p' | '1080p' | '4K';
type Format = 'mp4' | 'mov';


const Editor: React.FC<EditorProps> = ({ video, onEnhance }) => {
  const [activeTab, setActiveTab] = useState<Tab>('ai');
  const [adjustments, setAdjustments] = useState<Adjustments>(DEFAULT_ADJUSTMENTS);
  const [selectedLut, setSelectedLut] = useState<Lut | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [resolution, setResolution] = useState<Resolution>('1080p');
  const [format, setFormat] = useState<Format>('mp4');

  useEffect(() => {
    // Reset adjustments when video changes
    setAdjustments(DEFAULT_ADJUSTMENTS);
    setSelectedLut(null);
  }, [video.id]);

  const handleAdjustmentChange = (key: keyof Adjustments, value: number) => {
    setAdjustments(prev => ({ ...prev, [key]: value }));
  };

  const handleEnhanceClick = async () => {
    setIsLoading(true);
    const description = await getAIEnhancementDescription();
    onEnhance(video.id, description);
    setIsLoading(false);
  };

  const videoFilterStyle = useMemo(() => {
    const manualFilters = [
      `brightness(${adjustments.brightness / 100})`,
      `contrast(${adjustments.contrast / 100})`,
      `saturate(${adjustments.saturate / 100})`,
      `brightness(${1 + adjustments.exposure / 100})`, // exposure
    ];

    if (adjustments.whiteBalance > 0) {
      manualFilters.push(`sepia(${adjustments.whiteBalance / 200})`);
    } else if (adjustments.whiteBalance < 0) {
      // Simulate cool temp
      manualFilters.push(`hue-rotate(${adjustments.whiteBalance/10}deg)`);
    }

    const lutFilter = selectedLut ? selectedLut.filter : '';
    return `${lutFilter} ${manualFilters.join(' ')}`.trim();
  }, [adjustments, selectedLut]);

  const TabButton: React.FC<{ tab: Tab; icon: React.ReactNode; label: string }> = ({ tab, icon, label }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex-1 flex flex-col items-center justify-center p-3 text-xs md:text-sm font-medium border-b-2 transition-all duration-200 ${
        activeTab === tab ? 'border-indigo-400 text-indigo-300' : 'border-transparent text-gray-400 hover:bg-gray-700/50 hover:text-white'
      }`}
    >
      <div className="w-6 h-6 mb-1">{icon}</div>
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex-1 flex flex-col bg-gray-900 overflow-hidden">
      {/* Video Preview */}
      <div className="flex-1 bg-black flex items-center justify-center p-2 md:p-4 relative">
        <video
          key={video.id}
          src={video.previewUrl}
          controls
          className="max-h-full max-w-full rounded-lg"
          style={{ filter: videoFilterStyle }}
        />
      </div>

      {/* Controls */}
      <div className="bg-gray-800 border-t border-gray-700">
        <div className="flex border-b border-gray-700">
          <TabButton tab="ai" icon={<MagicWandIcon />} label="AI Enhance" />
          <TabButton tab="luts" icon={<PaletteIcon />} label="LUTs" />
          <TabButton tab="adjust" icon={<SlidersIcon />} label="Adjust" />
          <TabButton tab="export" icon={<ExportIcon />} label="Export" />
        </div>
        <div className="p-4 md:p-6 h-48 overflow-y-auto">
          {activeTab === 'ai' && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <button 
                onClick={handleEnhanceClick} 
                disabled={isLoading}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform duration-200 hover:scale-105"
              >
                {isLoading ? 'Enhancing...' : '✨ One-Tap AI Enhance'}
              </button>
              <p className="text-gray-400 mt-4 text-sm max-w-md">
                {video.isEnhanced ? video.enhancementDescription : "Let our AI automatically improve your video's quality, sharpness, and colors."}
              </p>
            </div>
          )}
          {activeTab === 'luts' && (
            <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    <button onClick={() => setSelectedLut(null)} className={`relative group w-full aspect-square rounded-lg border-2 ${!selectedLut ? 'border-indigo-400' : 'border-gray-600 hover:border-indigo-400'}`}>
                        <div className="absolute inset-0 bg-gray-700 flex items-center justify-center rounded-md">
                            <span className="text-gray-300 text-sm">None</span>
                        </div>
                    </button>
                    {LUTS.map(lut => (
                        <button key={lut.id} onClick={() => setSelectedLut(lut)} className={`relative group w-full aspect-square rounded-lg border-2 ${selectedLut?.id === lut.id ? 'border-indigo-400' : 'border-gray-600 hover:border-indigo-400'}`}>
                            <img src={lut.previewImageUrl} alt={lut.name} className="w-full h-full object-cover rounded-md" style={{filter: lut.filter}} />
                            <div className="absolute inset-0 bg-black/50 flex items-end justify-center p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-white text-xs font-medium text-center">{lut.name}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
          )}
          {activeTab === 'adjust' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                {Object.entries(adjustments).map(([key, value]) => {
                    const min = key === 'whiteBalance' ? -100 : (key === 'shadows' || key === 'exposure' ? 0 : 0);
                    const max = key === 'whiteBalance' ? 100 : 200;
                    const defaultValue = key === 'whiteBalance' ? 0 : (key === 'shadows' || key === 'exposure' ? 0 : 100);
                    
                    return (
                        <div key={key} className="flex flex-col">
                            <div className="flex justify-between mb-1">
                                <label className="capitalize text-gray-300">{key.replace(/([A-Z])/g, ' $1')}</label>
                                <span className="text-white font-mono">{value}</span>
                            </div>
                            <input
                                type="range"
                                min={min}
                                max={max}
                                value={value}
                                onChange={(e) => handleAdjustmentChange(key as keyof Adjustments, parseInt(e.target.value))}
                                onDoubleClick={() => handleAdjustmentChange(key as keyof Adjustments, defaultValue)}
                                className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                            />
                        </div>
                    );
                })}
            </div>
          )}
          {activeTab === 'export' && (
             <div className="flex flex-col items-center justify-center h-full text-center">
                 <h3 className="text-xl font-semibold mb-6">Export Settings</h3>
                 <div className="w-full max-w-md space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2 text-left">Resolution</label>
                        <div className="grid grid-cols-3 gap-2 p-1 bg-gray-700/50 rounded-lg">
                            {(['720p', '1080p', '4K'] as Resolution[]).map(res => (
                                <button
                                    key={res}
                                    onClick={() => setResolution(res)}
                                    className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-200 ${resolution === res ? 'bg-indigo-500 text-white' : 'text-gray-300 hover:bg-gray-600/50'}`}
                                >
                                    {res}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2 text-left">Format</label>
                        <div className="grid grid-cols-2 gap-2 p-1 bg-gray-700/50 rounded-lg">
                             {(['mp4', 'mov'] as Format[]).map(fmt => (
                                <button
                                    key={fmt}
                                    onClick={() => setFormat(fmt)}
                                    className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-200 ${format === fmt ? 'bg-indigo-500 text-white' : 'text-gray-300 hover:bg-gray-600/50'}`}
                                >
                                    {fmt.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>
                 </div>
                 <button 
                    onClick={() => alert(`Exporting ${video.file.name} as ${resolution} ${format.toUpperCase()}... (Simulation)`)}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg mt-6 w-full max-w-md"
                >
                    Export Now
                 </button>
                 <p className="text-xs text-gray-500 mt-2">Premium users can export without watermarks.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Editor;
