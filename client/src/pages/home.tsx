import CompanySlider from "@/components/home/company-slider";
import Hero from "@/components/home/hero";

export default function HomePage() {
  return (
    <div className="my-auto">
      <title>AlumLens: interview prep from SGSITS seniors</title>
      <Hero />
      <CompanySlider />
    </div>
  );
}
