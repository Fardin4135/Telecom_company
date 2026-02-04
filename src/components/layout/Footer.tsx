import { companyInfo } from '../data/Company';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        
        <div>
          <h3 className="text-xl font-bold text-white mb-3">
            {companyInfo.name}
          </h3>
          <p className="text-sm">
            Delivering telecom deployment, logistics, and technology solutions
            with trust and excellence.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Services</h4>
          <ul className="space-y-2 text-sm">
            {companyInfo.services.map(service => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Office</h4>
          <p className="text-sm">
            C/O {companyInfo.address.careOf}<br />
            {companyInfo.address.street}<br />
            {companyInfo.address.area}<br />
            {companyInfo.address.city}
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800 text-center py-4 text-sm">
        © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
