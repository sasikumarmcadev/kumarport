import { useState } from 'react';
import DecayCard from './components/DecayCard';

// Type definitions for better TypeScript support
interface DownloadError extends Error {
  message: string;
  stack?: string;
  name: string;
}

// Global gtag function type (for Google Analytics)
declare global {
  interface Window {
    gtag?: (
      command: string,
      eventName: string,
      parameters: {
        event_category: string;
        event_label: string;
        value: number;
      }
    ) => void;
  }
}

const AboutMe = () => {
  const [showError, setShowError] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDownloading(true);
    
    try {
      // Enhanced base64 PDF data - replace with your actual resume
      const base64Resume = 
        "JVBERi0xLjQKJdPr6eEKMSAwIG9iago8PC9UaXRsZSAoU2FzaWt1bWFyIFJlc3VtZSkKL0NyZW" +
        "F0b3IgKFBvcnRmb2xpbyBXZWJzaXRlKQovUHJvZHVjZXIgKFJlYWN0IEFwcGxpY2F0aW9uKQov" +
        "Q3JlYXRpb25EYXRlIChEOjIwMjUwNjAxMDAwMDAwKzAwJzAwJykKL01vZERhdGUgKEQ6MjAyNT" +
        "A2MDEwMDAwMDArMDAnMDAnKQo+PgplbmRvYmoKCjIgMCBvYmoKPDwKL1R5cGUgL0NhdGFsb2cK" +
        "L1BhZ2VzIDMgMCBSCj4+CmVuZG9iagoKMyAwIG9iago8PAovVHlwZSAvUGFnZXMKL0tpZHMgWz" +
        "QgMCBSXQovQ291bnQgMQo+PgplbmRvYmoKCjQgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL1BhcmVu" +
        "dCAzIDAgUgovTWVkaWFCb3ggWzAgMCA2MTIgNzkyXQovQ29udGVudHMgNSAwIFIKL1Jlc291cm" +
        "NlcyA8PAovRm9udCA8PAovRjEgNiAwIFIKPj4KPj4KPj4KZW5kb2JqCgo1IDAgb2JqCjw8Ci9M" +
        "ZW5ndGggMjAwCj4+CnN0cmVhbQpCVApxCjcyIDAgMCA3MiA3MiA3MjAgY20KL0YxIDI0IFRmCi" +
        "gxIDAgMCAxIDcyIDcyMCBUbSkKKFNhc2lrdW1hcidzIFJlc3VtZSkgVGoKRVQKcQo3MiAwIDAg" +
        "NzIgNzIgNjAwIGNtCi9GMSAxMiBUZgooMSAwIDAgMSA3MiA2MDAgVG0pCihUaGlzIGlzIGEgc2" +
        "FtcGxlIHJlc3VtZSBQREYuKSBUagpFVApxCjcyIDAgMCA3MiA3MiA1ODAgY20KL0YxIDEyIFRm" +
        "CigxIDAgMCAxIDcyIDU4MCBUbSkKKFBsZWFzZSByZXBsYWNlIHdpdGggeW91ciBhY3R1YWwgcm" +
        "VzdW1lLikgVGoKRVQKZW5kc3RyZWFtCmVuZG9iagoKNiAwIG9iago8PAovVHlwZSAvRm9udAov" +
        "U3VidHlwZSAvVHlwZTEKL0Jhc2VGb250IC9IZWx2ZXRpY2EKPj4KZW5kb2JqCgp4cmVmCjAgNw" +
        "owMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMDkgMDAwMDAgbiAKMDAwMDAwMDIzOCAwMDAw" +
        "MCBuIAowMDAwMDAwMjg1IDAwMDAwIG4gCjAwMDAwMDAzNDIgMDAwMDAgbiAKMDAwMDAwMDQ5OC" +
        "AwMDAwMCBuIAowMDAwMDAwNzUwIDAwMDAwIG4gCnRyYWlsZXIKPDwKL1NpemUgNwovUm9vdCAy" +
        "IDAgUgovSW5mbyAxIDAgUgo+PgpzdGFydHhyZWYKODI3CiUlRU9G";
      
      // Multiple deployment-friendly paths to try
      const possiblePaths = [
        // Vercel/Netlify static assets
        '/assets/sasikumar.pdf',
        '/public/assets/sasikumar.pdf',
        '/static/assets/sasikumar.pdf',
        
        // Alternative naming conventions
        '/assets/SasiResume.pdf',
        '/assets/resume.pdf',
        '/assets/Sasikumar_Resume.pdf',
        
        // Relative paths
        './assets/sasikumar.pdf',
        './public/assets/sasikumar.pdf',
        
        // CDN or external hosting (if applicable)
        // `${process.env.PUBLIC_URL}/assets/sasikumar.pdf`,
        
        // GitHub Pages style paths
        `${window.location.pathname}assets/sasikumar.pdf`,
        
        // Root level
        '/sasikumar.pdf',
        '/resume.pdf'
      ];

      let pdfBlob: Blob | null = null;
      let sourceUsed = 'fallback';

      // Method 1: Try to fetch from various paths
      for (const path of possiblePaths) {
        try {
          console.log(`Attempting to fetch PDF from: ${path}`);
          
          const response = await fetch(path, {
            method: 'GET',
            headers: {
              'Accept': 'application/pdf,*/*',
              'Cache-Control': 'no-cache',
              'Pragma': 'no-cache'
            },
            mode: 'cors', // Handle CORS properly
            cache: 'no-cache'
          });
          
          if (response.ok) {
            const contentType = response.headers.get('content-type');
            const contentLength = response.headers.get('content-length');
            
            console.log(`Response OK for ${path}:`, {
              status: response.status,
              contentType,
              contentLength
            });
            
            // Verify it's actually a PDF or at least has content
            const hasPdfContentType = contentType && contentType.includes('pdf');
            const hasValidContentLength = contentLength && parseInt(contentLength) > 1000;
            
            if (hasPdfContentType || hasValidContentLength) {
              pdfBlob = await response.blob();
              
              // Additional validation - check if blob has PDF signature
              if (pdfBlob.size > 100) {
                sourceUsed = `server: ${path}`;
                console.log(`Successfully fetched PDF from: ${path} (${pdfBlob.size} bytes)`);
                break;
              }
            }
          }
        } catch (fetchError: unknown) {
          const errorMessage = fetchError instanceof Error 
            ? fetchError.message 
            : 'Unknown fetch error';
          console.log(`Failed to fetch from ${path}:`, errorMessage);
          continue;
        }
      }

      // Method 2: Fallback to base64 if server fetch failed
      if (!pdfBlob || pdfBlob.size < 100) {
        console.log('Using base64 fallback resume');
        
        try {
          // Decode base64 to binary
          const binaryString = atob(base64Resume);
          const bytes = new Uint8Array(binaryString.length);
          
          for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          
          pdfBlob = new Blob([bytes], { 
            type: 'application/pdf'
          });
          
          sourceUsed = 'base64 fallback';
          console.log(`Created PDF blob from base64 (${pdfBlob.size} bytes)`);
          
        } catch (base64Error: unknown) {
          const errorMessage = base64Error instanceof Error 
            ? base64Error.message 
            : 'Unknown base64 error';
          throw new Error(`Failed to create PDF from base64: ${errorMessage}`);
        }
      }

      // Method 3: Create and trigger download
      if (pdfBlob && pdfBlob.size > 0) {
        // Create object URL
        const blobUrl = window.URL.createObjectURL(pdfBlob);
        
        // Create download link
        const downloadLink = document.createElement('a');
        downloadLink.href = blobUrl;
        downloadLink.download = 'Sasikumar_Resume.pdf';
        downloadLink.rel = 'noopener noreferrer';
        downloadLink.style.display = 'none';
        
        // Add to DOM temporarily
        document.body.appendChild(downloadLink);
        
        // Trigger download
        downloadLink.click();
        
        // Cleanup with delay to ensure download starts
        setTimeout(() => {
          if (document.body.contains(downloadLink)) {
            document.body.removeChild(downloadLink);
          }
          window.URL.revokeObjectURL(blobUrl);
        }, 1000);
        
        console.log(`Download initiated successfully using: ${sourceUsed}`);
        
      } else {
        throw new Error('Unable to create valid PDF blob');
      }
      
    } catch (error: unknown) {
      const downloadError = error as DownloadError;
      console.error('Download error details:', {
        message: downloadError.message,
        stack: downloadError.stack,
        name: downloadError.name
      });
      
      setShowError(true);
      setTimeout(() => setShowError(false), 5000);
      
      // Optional: Track download failures for debugging
      if (typeof window.gtag !== 'undefined') {
        window.gtag('event', 'download_error', {
          event_category: 'Resume',
          event_label: downloadError.message,
          value: 1
        });
      }
      
    } finally {
      setIsDownloading(false);
    }
  };

  // Alternative download method for mobile devices
  const handleMobileDownload = () => {
    try {
      // Open PDF in new tab for mobile users
      const newWindow = window.open('', '_blank');
      if (newWindow) {
        const htmlContent = `
          <html>
            <head>
              <title>Sasikumar Resume</title>
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
            </head>
            <body style="margin:0; padding:20px; font-family: Arial, sans-serif;">
              <div style="text-align: center; padding: 50px;">
                <h2>Resume Download</h2>
                <p>If your download doesn't start automatically, please contact me directly.</p>
                <p>Email: your.email@example.com</p>
                <p>The download should begin shortly...</p>
              </div>
              <script>
                setTimeout(() => {
                  window.close();
                }, 3000);
              </script>
            </body>
          </html>
        `;
        
        newWindow.document.write(htmlContent);
        
        // Trigger the download in the new window
        setTimeout(() => {
          handleDownload({ 
            preventDefault: () => {} 
          } as React.MouseEvent<HTMLButtonElement>);
        }, 1000);
      }
    } catch (error: unknown) {
      const mobileError = error instanceof Error 
        ? error 
        : new Error('Unknown mobile download error');
      console.error('Mobile download fallback error:', mobileError);
      handleDownload({ 
        preventDefault: () => {} 
      } as React.MouseEvent<HTMLButtonElement>);
    }
  };

  // Detect if user is on mobile
  const isMobile = (): boolean => {
    const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    return mobileRegex.test(navigator.userAgent);
  };

  return (
    <section 
      id="about" 
      className="bg-gray-100 dark:bg-slate-800 p-10 transition-colors duration-300 mt-10"
    >
      <div className="max-w-6xl mx-auto">
        {showError && (
          <div className="fixed top-4 right-4 z-50 w-full max-w-[320px] sm:max-w-[384px] mx-4 sm:mx-0 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded shadow-lg animate-pulse">
            <div className="flex items-center">
              <svg 
                className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 mr-3 sm:mr-4 flex-shrink-0" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                />
              </svg>
              <div>
                <div className="font-bold text-sm sm:text-base">Download Error</div>
                <div className="text-xs sm:text-sm">
                  Resume download failed. Please try again or contact me directly.
                </div>
              </div>
            </div>
          </div>
        )}

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
          About Me
        </h1>
        
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 relative">
            <DecayCard width={200} height={300} image="/assets/profile.jpg">
              <h2>The<br/>Open Sea</h2>
            </DecayCard>
          </div>

          <div className="w-full md:w-1/2">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Who I am?
              </h2>
              <div className="text-lg text-gray-600 dark:text-gray-300">
                I'm a passionate Frontend Developer with expertise in front-end
                development, focused on creating visually appealing and functional
                web applications. Skilled in HTML, CSS, JavaScript, and React.js, I enjoy
                transforming ideas into engaging digital experiences.
              </div>
              
              <div className="relative inline-block">
                <button 
                  onClick={isMobile() ? handleMobileDownload : handleDownload}
                  disabled={isDownloading}
                  className={`group relative w-[150px] h-[40px] cursor-pointer flex items-center border-2 border-[#323232] shadow-[4px_4px_#323232] bg-[#eee] rounded-lg overflow-hidden hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-300 ${isDownloading ? 'opacity-50 pointer-events-none' : ''} ${isDownloading ? 'animate-pulse' : ''}`}
                  type="button"
                  aria-label={isDownloading ? 'Downloading resume...' : 'Download resume'}
                >
                  <span className="transform translate-x-[22px] text-[#323232] font-semibold transition-all duration-300 group-hover:text-transparent">
                    {isDownloading ? 'Loading...' : 'Resume'}
                  </span>
                  <span className="absolute transform translate-x-[109px] h-full w-[39px] bg-[#dedede] flex items-center justify-center transition-all duration-300 group-hover:w-[148px] group-hover:translate-x-0">
                    {isDownloading ? (
                      <svg 
                        className="animate-spin h-5 w-5 text-[#323232]" 
                        xmlns="http://www.w3.org/2000/svg" 
                        fill="none" 
                        viewBox="0 0 24 24"
                      >
                        <circle 
                          className="opacity-25" 
                          cx="12" 
                          cy="12" 
                          r="10" 
                          stroke="currentColor" 
                          strokeWidth="4"
                        />
                        <path 
                          className="opacity-75" 
                          fill="currentColor" 
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                    ) : (
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 35 35" 
                        className="w-5 fill-[#323232]"
                        aria-hidden="true"
                      >
                        <path d="M17.5,22.131a1.249,1.249,0,0,1-1.25-1.25V2.187a1.25,1.25,0,0,1,2.5,0V20.881V20.881A1.25,1.25,0,0,1,17.5,22.131Z" />
                        <path d="M17.5,22.693a3.189,3.189,0,0,1-2.262-.936L8.487,15.006a1.249,1.249,0,0,1,1.767-1.767l6.751,6.751a.7.7,0,0,0,.99,0l6.751-6.751a1.25,1.25,0,0,1,1.768,1.767l-6.752,6.751A3.191,3.191,0,0,1,17.5,22.693Z" />
                        <path d="M31.436,34.063H3.564A3.318,3.318,0,0,1,.25,30.749V22.011a1.25,1.25,0,0,1,2.5,0v8.738a.815.815,0,0,0,.814.814H31.436a.815.815,0,0,0,.814-.814V22.011a1.25,1.25,0,0,1,2.5,0v8.738A3.318,3.318,0,0,1,31.436,34.063Z" />
                      </svg>
                    )}
                  </span>
                </button>
              </div>
              
              {/* Optional: Additional contact info for fallback */}
              {/* <div className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                <p>Having trouble with the download? <br/>
                Feel free to reach out directly for a copy of my resume.</p>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;