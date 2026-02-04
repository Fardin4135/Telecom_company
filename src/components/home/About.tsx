import { companyInfo } from "../data/Company";
import { Cpu, Truck, RadioTower } from "lucide-react";

const About = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            About {companyInfo.name}
          </h2>
          <p className="text-slate-600 text-lg">
            A trusted telecom infrastructure partner enabling seamless connectivity
            through reliable deployment, logistics excellence, and smart technology
            solutions.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">
              Who We Are
            </h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              {companyInfo.name} is a telecom-focused organization delivering
              end-to-end infrastructure solutions for operators, vendors, and
              enterprises across India. We specialize in telecom network deployment,
              supply chain logistics, and technology-driven services that support
              modern communication networks.
            </p>
            <p className="text-slate-600 leading-relaxed">
              With a commitment to quality, safety, and timely execution, we help
              telecom partners expand, optimize, and maintain their networks with
              confidence and scale.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "Years of Experience", value: "10+" },
              { label: "Telecom Sites Delivered", value: "1,000+" },
              { label: "Cities Covered", value: "50+" },
              { label: "Enterprise Clients", value: "25+" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm text-center"
              >
                <p className="text-3xl font-extrabold text-cyan-600">
                  {item.value}
                </p>
                <p className="text-slate-600 mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <RadioTower className="h-8 w-8 text-cyan-600" />,
              title: "Telecom Deployment",
              desc: "End-to-end network rollout, site installation, commissioning, and optimization services.",
            },
            {
              icon: <Truck className="h-8 w-8 text-cyan-600" />,
              title: "Logistics & Supply Chain",
              desc: "Reliable transportation, warehousing, and material handling for telecom infrastructure projects.",
            },
            {
              icon: <Cpu className="h-8 w-8 text-cyan-600" />,
              title: "Technology Solutions",
              desc: "Smart, scalable technology services designed to support modern telecom networks.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition"
            >
              <div className="mb-4">{item.icon}</div>
              <h4 className="text-xl font-bold text-slate-800 mb-2">
                {item.title}
              </h4>
              <p className="text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
