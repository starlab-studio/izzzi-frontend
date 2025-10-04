import Image from "next/image";

const HashTag = ({ text, className, style }: { text: string; className?: string; style?: string }) => (
  <div className={`inline-flex px-[80px] py-[30px] justify-center items-center gap-[10px] rounded-[200px] ${style} ${className}`}>
    <p className="font-title text-[14px] leading-[18px] text-quaternary-light text-center">
      {text}
    </p>
  </div>
);

const Footer = () => {
  return (
    <footer className="relative w-full">
      <div className="relative h-[110px] ">
        <div className="absolute w-full">
          <div className="relative w-full flex flex-row  gap-25">
            <div className="relative">
              <HashTag 
                text="#Love" 
                style="bg-secondary-dark"
                className="rotate-[30deg] transform" 
              />
              <HashTag 
                text="IA + education = <3" 
                style="bg-background border border-[#E0E0E0]"
                className="rotate-[2deg] transform -ml-10" 
              />
            </div>
            <div className="relative flex-1 flex justify-center">
              <HashTag 
                text="#QualiopiFriendly" 
                style="bg-primary-light"
                className="-rotate-[17.117deg] transform" 
              />
              <HashTag 
                text="#Simple" 
                style="bg-secondary-dark"
                className="rotate-[25.056deg] transform -ml-4 relative z-10" 
              />
              <HashTag 
                text="#DoubleSatisfaction" 
                style="bg-[#FBFBFB] border border-[#E0E0E0]"
                className="transform -ml-4" 
              />
              <HashTag 
                text="#LiveReview" 
                style="bg-primary-light"
                className="rotate-[23.339deg] transform -ml-4" 
              />
              <HashTag 
              text="#Sincère" 
              style="bg-secondary-dark"
              className="-rotate-[43.663deg] transform -ml-10" 
            />
            </div>

            
          </div>
        </div>
      </div>

      <div className="bg-primary-dark w-full text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-3">
              <div className="h-[62px] w-[130px] relative mb-10">
                <Image
                  src="/images/LogoFooter.svg"
                  alt="Izzzi Logo"
                  width={130}
                  height={62}
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="col-span-5"></div>

            <div className="col-span-2">
              <h3 className="font-title text-[18px] text-white mb-10">
                Plan du site
              </h3>
              <div className="flex flex-col gap-4 font-content text-[16px] text-white">
                <p className="text-white">Nos tarifs</p>
                <p className="text-white">S'inscrire</p>
                <p className="text-white">Se connecter</p>
              </div>
            </div>

            <div className="col-span-2">
              <h3 className="font-title text-[18px] text-white mb-10">
                Nous contacter
              </h3>
              <div className="border border-white rounded-lg px-10 py-5 flex items-center justify-center">
                <p className="font-content text-[16px] text-white">
                  hello@izzzi.io
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex justify-end gap-10 font-content text-[12px] text-white">
              <p>Mentions légales</p>
              <p>FAQ</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
