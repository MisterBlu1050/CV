
import React, { useState } from 'react';
import { MatchResult } from '../types';

interface JobMatcherProps {
  onAnalyze: (jobDescription: string) => void;
  onDownload: () => void;
  analysisResult: MatchResult | null;
  isAnalyzing: boolean;
  isDownloading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
    <div className="w-5 h-5 border-2 border-slate-200 border-t-transparent rounded-full animate-spin"></div>
);

const ScoreCircle: React.FC<{ score: number }> = ({ score }) => {
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (score / 100) * circumference;
    const color = score >= 75 ? 'stroke-green-500' : score >= 50 ? 'stroke-yellow-500' : 'stroke-red-500';

    return (
        <div className="relative w-32 h-32">
            <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle
                    className="text-slate-200"
                    strokeWidth="10"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                />
                <circle
                    className={`${color} transition-all duration-1000 ease-in-out`}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                    transform="rotate(-90 50 50)"
                />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-slate-700">
                {score}
                <span className="text-lg">%</span>
            </span>
        </div>
    );
};


export const JobMatcher: React.FC<JobMatcherProps> = ({ onAnalyze, onDownload, analysisResult, isAnalyzing, isDownloading, error }) => {
  const [jobDescription, setJobDescription] = useState('');

  const handleAnalyzeClick = () => {
    if (jobDescription.trim()) {
      onAnalyze(jobDescription);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md space-y-4">
      <h2 className="text-2xl font-bold text-slate-800">Resume Matcher AI</h2>
      <p className="text-sm text-slate-500">
        Paste a job description below. Our AI will calculate a match score and can generate a tailored version of the resume for you to download.
      </p>
      
      <div>
        <label htmlFor="job-description" className="block text-sm font-medium text-slate-700 mb-1">
          Job Description
        </label>
        <textarea
          id="job-description"
          rows={8}
          className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
          placeholder="Paste the job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
      </div>

      <button
        onClick={handleAnalyzeClick}
        disabled={isAnalyzing || !jobDescription.trim()}
        className="w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all"
      >
        {isAnalyzing ? <><LoadingSpinner /> <span className="ml-2">Analyzing...</span></> : 'Analyze Match'}
      </button>

      {error && <p className="text-red-500 text-sm bg-red-50 p-3 rounded-md">{error}</p>}
      
      {analysisResult && (
        <div className="border-t border-slate-200 pt-4 mt-4 space-y-4">
            <h3 className="text-xl font-semibold text-slate-700">Analysis Result</h3>
            <div className="flex flex-col items-center space-y-4 bg-slate-50 p-4 rounded-lg">
                <ScoreCircle score={analysisResult.score} />
                <div className="prose prose-sm text-slate-600 max-w-none">
                    <p dangerouslySetInnerHTML={{ __html: analysisResult.feedback.replace(/\n/g, '<br />') }} />
                </div>
            </div>

            <button
                onClick={onDownload}
                disabled={isDownloading}
                className="w-full flex items-center justify-center bg-green-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-slate-400 transition-all"
            >
                {isDownloading ? <><LoadingSpinner /> <span className="ml-2">Generating PDF...</span></> : 'Download Tailored Resume (PDF)'}
            </button>
        </div>
      )}
    </div>
  );
};
