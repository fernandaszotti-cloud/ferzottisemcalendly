import React, { useEffect } from 'react';

const VideoSection: React.FC = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://fast.wistia.net/player.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <section id="mensagem" className="py-16 bg-white border-b border-brand-100/50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10 animate-fade-in-up">
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-900">
            Clique abaixo para ouvir
          </h2>
        </div>
        
        <div className="max-w-[350px] mx-auto rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white ring-1 ring-brand-100 transform hover:scale-[1.01] transition-transform duration-500">
           {/* Wistia Embed Code */}
           <div className="wistia_responsive_padding" style={{padding:'177.78% 0 0 0', position:'relative'}}>
             <div className="wistia_responsive_wrapper" style={{height:'100%', left:0, position:'absolute', top:0, width:'100%'}}>
               <iframe 
                 src="https://fast.wistia.net/embed/iframe/cpuhhjrkrg?web_component=true&seo=false" 
                 title="Mensagem Fernanda Zotti" 
                 allow="autoplay; fullscreen" 
                 allowTransparency={true} 
                 frameBorder="0" 
                 scrolling="no" 
                 className="wistia_embed" 
                 name="wistia_embed" 
                 width="100%" 
                 height="100%"
               />
             </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;