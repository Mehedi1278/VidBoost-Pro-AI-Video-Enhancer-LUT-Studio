import React, { useEffect, useRef } from 'react';

const AdBanner: React.FC = () => {
  const adContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const adContainer = adContainerRef.current;
    // Ensure the script is only loaded once by checking if the container is empty
    if (adContainer && adContainer.children.length === 0) {
      const atOptionsScript = document.createElement('script');
      atOptionsScript.type = 'text/javascript';
      atOptionsScript.innerHTML = `
        atOptions = {
          'key' : 'b1e916d3d030219c5e85e13e50f5fa12',
          'format' : 'iframe',
          'height' : 300,
          'width' : 160,
          'params' : {}
        };
      `;
      
      const invokeScript = document.createElement('script');
      invokeScript.type = 'text/javascript';
      invokeScript.src = '//www.highperformanceformat.com/b1e916d3d030219c5e85e13e50f5fa12/invoke.js';
      invokeScript.async = true;

      // Append scripts to the container
      adContainer.appendChild(atOptionsScript);
      adContainer.appendChild(invokeScript);
    }
  }, []);

  return (
    <div className="flex justify-center my-4 container mx-auto">
      <div ref={adContainerRef}></div>
    </div>
  );
};

export default AdBanner;
