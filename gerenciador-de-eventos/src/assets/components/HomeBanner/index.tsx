import React from "react";
import { BannerContainer, BannerImage } from "./style";

const HomeBanner: React.FC = () => {
  return (
    <BannerContainer>
      {/* Banner WEB */}
      <BannerImage
        src="/banners/banner-web.png"
        alt="Banner evento"
        className="web"
      />

      <BannerImage
        src="/banners/banner-mobile.png"
        alt="Banner evento mobile"
        className="mobile"
      />
    </BannerContainer>
  );
};

export default HomeBanner;
