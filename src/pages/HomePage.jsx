import ArticleSection from "../components/ArticleSection/ArticleSection";
import Advertisement from "../components/Advertisement/Advertisement";
import CommunitySnapshots from "../components/CommunitySnapshots/CommunitySnapshots";
import SouthShoreLife from "../components/SouthShoreLife/SouthShoreLife"
import SouthShoreBusiness from "../components/SouthShoreBusiness/SouthShoreBusiness";
import Obituaries from "../components/Obituaries/Obituaries";
import Footer from "../components/Footer/Footer";

import Advertisement1 from "../images/AdvertisementImages/Advertisement1.avif";
import Advertisement2 from "../images/AdvertisementImages/Advertisement2.avif";
import Advertisement3 from "../images/AdvertisementImages/Advertisement3.avif";
import Advertisement4 from "../images/AdvertisementImages/Advertisement4.avif";
import Advertisement5 from "../images/AdvertisementImages/Advertisement5.avif";
import Advertisement6 from "../images/AdvertisementImages/Advertisement6.avif";

function HomePage() {
  return (
    <>
      <Advertisement image={Advertisement1} />

      <ArticleSection />

      <Advertisement image={Advertisement2} />

      <CommunitySnapshots />

      <Advertisement image={Advertisement3} />

      <SouthShoreLife />

      <Advertisement image={Advertisement4} />

      <SouthShoreBusiness />

      <Obituaries />

      <Advertisement image={Advertisement5} />

      <Advertisement image={Advertisement6} />

      <Footer />
    </>
  );
}

export default HomePage;
