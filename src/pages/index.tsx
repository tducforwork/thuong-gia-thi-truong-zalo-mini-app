import React from "react";
import { Page } from "zmp-ui";
import HeroSlider from "../components/home/hero-slider";
import SubBanners from "../components/home/sub-banners";
import Categories from "../components/home/categories";
import Promotions from "../components/home/promotions";
import FeaturedToday from "../components/home/featured-today";
import FeatureStrip from "../components/home/feature-strip";

const HomePage: React.FunctionComponent = () => {
  return (
    <Page className="page bg-white !pb-[80px]">
      <div className="w-full flex-col overflow-y-auto overflow-x-hidden pb-10">
        <HeroSlider />
        <SubBanners />
        <Categories />
        <Promotions />
        <FeaturedToday />
        <FeatureStrip />
      </div>
    </Page>
  );
};

export default HomePage;
