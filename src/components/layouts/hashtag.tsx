import React from "react";

const HashTag = ({ text, className, style }: { text: string; className?: string; style?: string }) => (
  <div className={`inline-flex px-[45px] py-[15px] justify-center items-center gap-[10px] rounded-[200px] ${style} ${className}`}>
    <p className="font-title text-[14px] leading-[18px] text-quaternary-light text-center">
      {text}
    </p>
  </div>
);

const HashtagSection = () => {
  return (
    <div className="w-full bg-white ">
      <div className="w-full flex flex-wrap justify-center items-center gap-4 px-4">
        <div className="flex flex-wrap justify-center items-center gap-4">
          <HashTag 
            text="#Love" 
            style="bg-secondary-dark"
            className="animate-hashtag-float-a [animation-delay:0ms]"
          />
          <HashTag 
            text="IA + education = <3" 
            style="bg-background-muted border border-gray-200"
            className="animate-hashtag-float-b [animation-delay:200ms]"
          />
        </div>
        <HashTag 
          text="#QualiopiFriendly" 
          style="bg-primary-light"
          className="animate-hashtag-float-c [animation-delay:400ms]"
        />
        <HashTag 
          text="#Simple" 
          style="bg-secondary-dark"
          className="animate-hashtag-float-d [animation-delay:600ms]"
        />
              <HashTag 
          text="#LiveReview" 
          style="bg-primary-light"
          className="animate-hashtag-float-c [animation-delay:1000ms]"
        />
      
      
        <HashTag 
          text="#Sincère" 
          style="bg-secondary-dark"
          className="animate-hashtag-float-b [animation-delay:1200ms]"
        />
      <HashTag 
          text="#DoubleSatisfaction" 
          style="bg-white border border-gray-200"
          className="animate-hashtag-float-a [animation-delay:800ms]"
        />
      </div>
    </div>
  );
};

export default HashtagSection;
