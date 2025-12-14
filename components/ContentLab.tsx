import React, { useState } from 'react';
import { PenTool, Image as ImageIcon, Send, Sparkles, Copy, Check, Loader2, Calendar } from 'lucide-react';
import { generateMarketingContent } from '../services/geminiService';

const ContentLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'text' | 'image' | 'video'>('text');
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [tone, setTone] = useState('Professional');
  
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsGenerating(true);
    setGeneratedContent('');
    
    try {
      const result = await generateMarketingContent(topic, platform, tone);
      setGeneratedContent(result);
    } catch (e) {
      console.error(e);
      setGeneratedContent("An error occurred during generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Content Lab</h2>
        <p className="text-slate-500 mt-1">Create high-converting media assets using GenAI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        {/* Left Control Panel */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col h-full">
          <div className="flex space-x-2 bg-slate-100 p-1 rounded-lg mb-6">
            <button 
              onClick={() => setActiveTab('text')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'text' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <PenTool className="w-4 h-4" /> Text
            </button>
            <button 
              onClick={() => setActiveTab('image')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'image' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <ImageIcon className="w-4 h-4" /> Image
            </button>
          </div>

          <div className="space-y-5 flex-1">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Topic / Product</label>
              <textarea 
                className="w-full h-24 p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm resize-none"
                placeholder="E.g., Summer promotion for our Italian restaurant, 20% off pasta..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Platform</label>
                <select 
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 text-sm"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                >
                  <option>Instagram</option>
                  <option>LinkedIn</option>
                  <option>Facebook</option>
                  <option>Twitter / X</option>
                  <option>Email</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tone</label>
                <select 
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 text-sm"
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                >
                  <option>Professional</option>
                  <option>Casual</option>
                  <option>Excited</option>
                  <option>Luxury</option>
                  <option>Urgent</option>
                </select>
              </div>
            </div>

            {activeTab === 'image' && (
               <div className="p-3 bg-amber-50 text-amber-800 text-xs rounded-lg border border-amber-200">
                  Image generation requires the Gemini Pro Vision model or Replicate integration. Switching to description generation mode for now.
               </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <button 
              onClick={handleGenerate}
              disabled={!topic || isGenerating}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-3 rounded-xl font-medium shadow-lg hover:shadow-indigo-500/30 transition-all disabled:opacity-70"
            >
              {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              {isGenerating ? 'Nova Brain Thinking...' : 'Generate Content'}
            </button>
          </div>
        </div>

        {/* Right Output Panel */}
        <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="flex gap-2">
              <button 
                onClick={handleCopy}
                disabled={!generatedContent}
                className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded transition-colors"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </button>
              <button className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded transition-colors" title="Schedule">
                <Calendar className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto font-mono text-sm text-slate-300 relative">
            {!generatedContent && !isGenerating && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600">
                <Sparkles className="w-12 h-12 mb-4 opacity-20" />
                <p>Ready to create.</p>
                <p className="text-xs mt-2">Enter parameters on the left to start.</p>
              </div>
            )}
            
            {isGenerating && (
              <div className="space-y-4 animate-pulse">
                 <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                 <div className="h-4 bg-slate-800 rounded w-full"></div>
                 <div className="h-4 bg-slate-800 rounded w-5/6"></div>
                 <div className="h-4 bg-slate-800 rounded w-4/6"></div>
              </div>
            )}

            {generatedContent && (
              <div className="whitespace-pre-wrap leading-relaxed animate-fade-in">
                {generatedContent}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentLab;
