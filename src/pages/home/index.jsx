import AppTemplate from "../../component/app-template";
import {
  CtaBanner,
  FeaturedServices,
  Hero,
  HowItWorks,
} from "../../component/home";

const HomePage = () => {
  return (
    <AppTemplate
      pageTitle="home.pageTitle"
      pageDescription="home.pageDescription"
    >
      <Hero />
      <HowItWorks />
      <FeaturedServices />
      <CtaBanner />
    </AppTemplate>
  );
};

export default HomePage;
