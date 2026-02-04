import { MapPin, Phone, Mail } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Contact TechEast Network
          </h2>
          <p className="text-slate-600 text-lg">
            Reach out to discuss your telecom infrastructure requirements.
            Our team is ready to assist you.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Get in Touch
            </h3>

            <div className="space-y-6 text-slate-600">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-cyan-600 mt-1" />
                <p>
                  <strong className="text-slate-800">Address:</strong><br />
                  C/O Alok Kumar, Road No-10,<br />
                  Near St. Loreto School, Sadhanapuri,<br />
                  Gardanibagh, Patna – 80002
                </p>
              </div>

              <div className="flex gap-4">
                <Phone className="w-6 h-6 text-cyan-600 mt-1" />
                <p>
                  <strong className="text-slate-800">Phone:</strong><br />
                  6200643763 / 9576124467
                </p>
              </div>

              <div className="flex gap-4">
                <Mail className="w-6 h-6 text-cyan-600 mt-1" />
                <p>
                  <strong className="text-slate-800">Email:</strong><br />
                  info@techeastnetwork.com
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your requirements"
                  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-cyan-600 text-white py-3 rounded-lg font-semibold hover:bg-cyan-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
