import { useState } from "react";
import { Wifi, Truck, Cpu, ArrowRight } from "lucide-react";
import Modal from "../common/Modal";

const services = [
  {
    icon: Wifi,
    title: "Telecom Deployment",
    short:
      "Tower installation, BTS, OFC rollout, and network expansion services.",
    details:
      "We provide complete telecom deployment services including site surveys, tower installation, BTS setup, OFC laying, commissioning, and network expansion. Our experienced teams ensure compliance with safety and quality standards while delivering projects on time.",
  },
  {
    icon: Truck,
    title: "Logistics & Supply Chain",
    short:
      "End-to-end supply chain & material movement for telecom projects.",
    details:
      "Our logistics services cover transportation, warehousing, inventory management, and last-mile delivery. We ensure seamless material flow across telecom sites, reducing downtime and improving project efficiency.",
  },
  {
    icon: Cpu,
    title: "Technology Solutions",
    short:
      "Smart monitoring, network optimization & enterprise IT solutions.",
    details:
      "We deliver technology-driven solutions including network monitoring, optimization, automation, and enterprise IT support to enhance telecom performance and operational visibility.",
  },
];

const Services = () => {
  const [open, setOpen] = useState(false);
  const [activeService, setActiveService] = useState<typeof services[0] | null>(null);

  const handleOpen = (service: typeof services[0]) => {
    setActiveService(service);
    setOpen(true);
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-slate-600 text-lg">
            End-to-end telecom infrastructure services built for scale,
            reliability, and performance.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group bg-white p-8 rounded-2xl shadow-sm
                         hover:shadow-xl transition border"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-cyan-50 mb-6">
                <service.icon className="w-7 h-7 text-cyan-600" />
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-6">
                {service.short}
              </p>

              <button
                onClick={() => handleOpen(service)}
                className="inline-flex items-center text-cyan-600 font-semibold hover:translate-x-1 transition"
              >
                Learn more
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={activeService?.title || ""}
      >
        {activeService?.details}
      </Modal>
    </section>
  );
};

export default Services;
