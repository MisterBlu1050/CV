
import React, { useState, useRef, useCallback } from 'react';
import { resumeData as initialResumeData } from './constants';
import { ResumeData, MatchResult } from './types';
import { getMatchingScore, generateTailoredResume } from './services/geminiService';
import { Resume } from './components/Resume';
import { JobMatcher } from './components/JobMatcher';

declare global {
  interface Window {
    jspdf: any;
    html2canvas: any;
  }
}

const App: React.FC = () => {
  const [displayedResumeData, setDisplayedResumeData] = useState<ResumeData>(initialResumeData);
  const [jobDescription, setJobDescription] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<MatchResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const pdfResumeRef = useRef<HTMLDivElement>(null);
  const [tailoredResumeDataForPdf, setTailoredResumeDataForPdf] = useState<ResumeData | null>(null);

  const handleAnalyze = async (jd: string) => {
    setIsAnalyzing(true);
    setError(null);
    setAnalysisResult(null);
    setJobDescription(jd);

    try {
      const resumeText = JSON.stringify(initialResumeData, null, 2);
      const result = await getMatchingScore(resumeText, jd);
      setAnalysisResult(result);
    } catch (e: any) {
      setError(e.message || 'An unknown error occurred during analysis.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDownload = useCallback(async () => {
    if (!jobDescription) {
      setError("Please analyze a job description first.");
      return;
    }
    setIsDownloading(true);
    setError(null);

    try {
      const tailoredData = await generateTailoredResume(initialResumeData, jobDescription);
      setTailoredResumeDataForPdf(tailoredData);
      
      // Wait for the state to update and the component to re-render for PDF generation
      setTimeout(async () => {
        const pdfElement = pdfResumeRef.current;
        if (pdfElement) {
          const { jsPDF } = window.jspdf;
          const canvas = await window.html2canvas(pdfElement, {
            scale: 2,
            useCORS: true,
            logging: false,
          });
          const imgData = canvas.toDataURL('image/png');
          
          const pdfWidth = 210; // A4 width in mm
          const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
          
          const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4',
          });
          
          pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
          pdf.save('BrunoMineo_Resume_Tailored.pdf');
        } else {
          throw new Error("PDF component reference not found.");
        }
        setTailoredResumeDataForPdf(null); // Clean up
        setIsDownloading(false);
      }, 100);

    } catch (e: any) {
      setError(e.message || 'An unknown error occurred during PDF generation.');
      setIsDownloading(false);
      setTailoredResumeDataForPdf(null); // Clean up
    }
  }, [jobDescription]);

  return (
    <div className="min-h-screen bg-slate-100 font-sans p-4 sm:p-8">
      <main className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <Resume data={displayedResumeData} />
        </div>
        <div className="lg:col-span-1 lg:sticky lg:top-8">
          <JobMatcher 
            onAnalyze={handleAnalyze}
            onDownload={handleDownload}
            analysisResult={analysisResult}
            isAnalyzing={isAnalyzing}
            isDownloading={isDownloading}
            error={error}
          />
        </div>
      </main>

      {/* Hidden component for PDF generation */}
      {tailoredResumeDataForPdf && (
        <div style={{ position: 'absolute', left: '-9999px', top: 0 }}>
            <div ref={pdfResumeRef} style={{ width: '800px'}}>
                <Resume data={tailoredResumeDataForPdf} />
            </div>
        </div>
      )}
    </div>
  );
};

export default App;
