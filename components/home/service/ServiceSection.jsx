import Header from "@/components/general/Header";
import ServiceCard from "./ServiceCard";
import { TbSeo } from "react-icons/tb";
import { FaMobileScreen } from "react-icons/fa6";
import { RiCustomerService2Line } from "react-icons/ri";
// import { Code, Smartphone, Globe } from "lucide-react";

const ServiceSection = () => {
  return (
    <section id="services" className="py-20">
      <Header
        title="Our Services"
        text="We deliver high-quality digital solutions tailored to your business needs."
      />
      <div className="mt-12 w-[90%] sm:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
        <ServiceCard
          name="SEO & Optimization"
          icon={<RiCustomerService2Line />}
          description="Improve visibility and performance with smart optimization."
        />

        <ServiceCard
          name="Web Development"
          icon={<TbSeo />}
          description="Modern, scalable, and performance-focused web applications."
        />

        <ServiceCard
          name="Mobile App Development"
          icon={<FaMobileScreen />}
          description="Cross-platform mobile apps with smooth user experience."
        />
        <ServiceCard
          name="Web Development"
          icon={<TbSeo />}
          description="Modern, scalable, and performance-focused web applications."
        />
      </div>
    </section>
  );
};

export default ServiceSection;
