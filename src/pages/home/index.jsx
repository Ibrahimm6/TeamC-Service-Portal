import AppTemplate from "../../component/app-template";
import {
  CtaBanner,
  FeaturedServices,
  Hero,
  HowItWorks,
} from "../../component/home";
import MainLoader from "../../component/main-loader";

const HomePage = () => {
  return <MainLoader fullScreen />;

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