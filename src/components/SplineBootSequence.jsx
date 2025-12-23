import React, { useEffect } from 'react';

const SplineBootSequence = () => {
    const viewerRef = React.useRef(null);

    useEffect(() => {
        // Dynamically load the Spline Viewer script
        const script = document.createElement('script');
        script.type = 'module';
        script.src = 'https://unpkg.com/@splinetool/viewer@1.9.59/build/spline-viewer.js';
        document.body.appendChild(script);

        return () => {
            // Cleanup: Remove script and force unload viewer to stop audio
            document.body.removeChild(script);
            if (viewerRef.current) {
                viewerRef.current.url = ''; // Clear URL to stop scene/audio
                viewerRef.current.remove(); // Explicitly remove from DOM
            }
        };
    }, []);

    return (
        <div className="absolute inset-0 z-0 bg-black overflow-hidden">
            {/* 1. pointer-events-none: Prevents mouse clicks from being trapped by Spline, ensuring user can type.
                2. scale-110: Zooms in slightly to push the bottom-right watermark off-screen.
            */}
            <div className="w-full h-full scale-110 pointer-events-none flex items-center justify-center">
                <spline-viewer ref={viewerRef} url="https://prod.spline.design/L8jb93pk6CfR2VV3/scene.splinecode"></spline-viewer>
            </div>
        </div>
    );
};

export default SplineBootSequence;
