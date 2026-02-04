import telecom_hero from "../../assets/images/telecom-hero.png";
import { CheckCircle } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          {/* Trust Strip */}
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm mb-6">
            <span className="text-cyan-400 font-semibold">Trusted Telecom Partner</span>
            <span className="text-gray-300">Across India</span>
          </div>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight mb-6">
            Powering India’s <br />
            <span className="text-cyan-400">Telecom Infrastructure</span>
          </h1>

          <p className="text-lg text-gray-200 max-w-xl mb-8">
            TechEast Network delivers end-to-end telecom deployment, network rollout,
            and infrastructure support with enterprise-grade reliability and scale.
          </p>

          {/* Feature bullets */}
          <ul className="space-y-3 mb-10">
            <li className="flex items-center gap-3 text-gray-200">
              <CheckCircle className="text-cyan-400" size={20} />
              Telecom Site Deployment & Integration
            </li>
            <li className="flex items-center gap-3 text-gray-200">
              <CheckCircle className="text-cyan-400" size={20} />
              Logistics, Warehousing & Supply Chain
            </li>
            <li className="flex items-center gap-3 text-gray-200">
              <CheckCircle className="text-cyan-400" size={20} />
              Network Operations & Maintenance
            </li>
          </ul>

          {/* CTA */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/contact"
              className="bg-cyan-500 hover:bg-cyan-600 px-7 py-3 rounded-lg font-semibold transition shadow-lg"
            >
              Contact Us
            </a>

            <a
              href="/services"
              className="border border-white/70 hover:bg-white/10 px-7 py-3 rounded-lg font-semibold transition"
            >
              Explore Services
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-2xl font-bold text-cyan-400">10+</p>
              <p className="text-sm text-gray-300">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-400">Pan-India</p>
              <p className="text-sm text-gray-300">Operations</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-400">99.9%</p>
              <p className="text-sm text-gray-300">Uptime Focus</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative hidden md:block">
          <div className="absolute -inset-6 bg-cyan-500/10 blur-3xl rounded-full" />
          <img
            src={telecom_hero}
            alt="Telecom Network Infrastructure"
            className="relative w-full drop-shadow-2xl rounded"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
