import Hero from "./components/hero/hero";
import GeneralInsurance from "./components/ourPartners/GeneralInsurance";
import HealthInsurance from "./components/ourPartners/HealthInsurance";
import LifeInsurance from "./components/ourPartners/LifeInsurance";
import OurCorporatePartners from "./components/ourPartners/OurCorporatePartners";
import Services from "./components/services/Services";
import Stats from "./components/stats/Stats";
import WhyChooseUs from "./components/whyChooseUs/WhyChooseUs";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-16">
        <Hero />
        {/* <QuoteCalculator /> */}
        <Services />
        <WhyChooseUs />
        <Stats />
        <LifeInsurance />
        <HealthInsurance />
        <GeneralInsurance />
        <OurCorporatePartners />
        {/* <Contact /> */}
      </main>
    </div>
  );
};

export default Home;
