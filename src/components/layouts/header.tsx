import Image from "next/image";

import images from "@/constants/images";

const Header = () => {
  return (
    <div>
      <Image
        src={images.LogoHeader}
        alt="Logo IZZZI"
        className="text-content"
        width={112}
        height={53}
      />
    </div>
  );
};
export default Header;
