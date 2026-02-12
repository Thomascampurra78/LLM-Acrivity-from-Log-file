
import React, { useState } from 'react';
import Header from './components/Header';
import FtpForm from './components/FtpForm';
import Dashboard from './components/Dashboard';
import { AppState, FtpCredentials, AnalysisReport } from './types';
import { generateMockAnalysis } from './services/gemini';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [currentDomain, setCurrentDomain] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleAnalyze = async (creds: FtpCredentials) => {
    setCurrentDomain(creds.domain);
    setAppState(AppState.CONNECTING);
    setStatusMessage(`Securing connection to ${creds.domain} via FTP...`);

    try {
      // Step 1: Simulated Connection
      await new Promise(r => setTimeout(r, 1200));
      
      setAppState(AppState.FETCHING);
      setStatusMessage(`Scanning /logs for LLM signatures (GPTBot, Claude, CCBot)...`);
      await new Promise(r => setTimeout(r, 1800));
      
      setAppState(AppState.ANALYZING);
      setStatusMessage(`Analyzing scraping patterns and calculating AI traffic volume...`);
      
      // Step 2: Use Gemini to generate realistic data based on the domain
      const result = await generateMockAnalysis(creds.domain);
      
      setReport(result);
      setAppState(AppState.SUCCESS);
    } catch (error) {
      console.error("Analysis failed:", error);
      setAppState(AppState.ERROR);
      setStatusMessage("Could not isolate LLM traffic. Ensure the /logs folder is accessible and contains recent access logs.");
    }
  };

  const reset = () => {
    setAppState(AppState.IDLE);
    setReport(null);
    setCurrentDomain('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12">
        {appState === AppState.IDLE && (
          <div className="py-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
                See which <span className="text-indigo-600">LLMs</span> are training on your data.
              </h1>
              <p className="text-xl text-slate-600">
                Connect your FTP server to identify and visualize AI bot traffic from GPTBot, Claude, and dozens of other scrapers.
              </p>
            </div>
            <FtpForm onSubmit={handleAnalyze} isLoading={false} />
            
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                { title: 'AI Crawler Detection', desc: 'Identifies specific LLM families like OpenAI, Anthropic, and Common Crawl from access logs.' },
                { title: 'Scraping Volume', desc: 'Measures how many requests and how much bandwidth AI bots are consuming daily.' },
                { title: 'Resource Hotspots', desc: 'Discover which parts of your site are most targeted by AI data collectors.' }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/50 shadow-sm">
                  <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {(appState === AppState.CONNECTING || appState === AppState.FETCHING || appState === AppState.ANALYZING) && (
          <div className="flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in duration-500">
            <div className="w-24 h-24 mb-8 relative">
              <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Analyzing AI Signatures</h2>
            <p className="text-slate-500 font-medium text-center max-w-md">{statusMessage}</p>
            
            <div className="mt-8 w-64 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-indigo-600 transition-all duration-1000 ${
                    appState === AppState.CONNECTING ? 'w-1/3' : 
                    appState === AppState.FETCHING ? 'w-2/3' : 'w-[90%]'
                  }`}
                ></div>
            </div>
          </div>
        )}

        {appState === AppState.SUCCESS && report && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <button 
              onClick={reset}
              className="mb-8 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              New Audit
            </button>
            <Dashboard report={report} domain={currentDomain} />
          </div>
        )}

        {appState === AppState.ERROR && (
          <div className="max-w-md mx-auto py-20 text-center">
            <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Audit Failed</h2>
            <p className="text-slate-600 mb-8">{statusMessage}</p>
            <button 
              onClick={reset}
              className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
            >
              Retry Connection
            </button>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2024 LogTrace AI Audit. Protecting content integrity.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-900">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900">Bot Database</a>
            <a href="#" className="hover:text-slate-900">API</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
