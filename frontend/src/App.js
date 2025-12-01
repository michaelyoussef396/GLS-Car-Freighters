import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Truck, Clock, Shield, BarChart3, Globe, CheckCircle2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// --- Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img 
            src="https://customer-assets.emergentagent.com/job_gls-logistics/artifacts/6peb4boh_GLS%20Logo%20Small.png" 
            alt="GLS Car Freighters" 
            className="h-14 md:h-16 w-auto"
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {['Services', 'Network', 'Fleet Status', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className={`font-primary font-medium text-sm uppercase tracking-wide hover:text-primary-amber transition-colors ${isScrolled ? 'text-primary-charcoal' : 'text-white/90'}`}
              >
                {item}
              </a>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
            <a href="tel:1300457227" className={`flex items-center gap-2 font-bold transition-colors ${isScrolled ? 'text-primary-charcoal hover:text-primary-amber' : 'text-white hover:text-primary-amber'}`}>
              <Phone size={18} />
              <span>1300 457 227</span>
            </a>
            <button className="button-primary py-2 px-6 text-sm">
              Get Quote
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-primary-amber"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-neutral-200 p-6 shadow-xl animate-in slide-in-from-top-5">
          <nav className="flex flex-col gap-4">
            {['Services', 'Network', 'Fleet Status', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="font-primary font-semibold text-lg text-primary-charcoal"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
             <a href="tel:1300457227" className="flex items-center gap-2 font-bold text-primary-charcoal mt-2">
              <Phone size={18} className="text-primary-amber" />
              <span>1300 457 227</span>
            </a>
            <button className="button-primary w-full mt-2">
              Get Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 md:pt-40 overflow-hidden bg-primary-charcoal">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2940&auto=format&fit=crop" 
          alt="Industrial Logistics" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-charcoal via-primary-charcoal/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-steel-blue/20 border border-primary-steel-blue/30 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-accent-success-green animate-pulse"></span>
            <span className="text-mono text-xs text-secondary-ice-white">SYSTEM OPERATIONAL</span>
          </div>
          
          <h1 className="heading-1 text-white">
            Industrial Precision <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-amber to-accent-signal-orange">
              Meets Digital Innovation
            </span>
          </h1>
          
          <p className="body-large text-neutral-300 max-w-xl">
            Reliable • On-Time • Australia-Wide Vehicle Logistics Since 2011. 
            Experience the future of car transport with real-time tracking and fleet status monitoring.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="tel:1300457227" className="button-primary inline-flex items-center justify-center">
              Start Shipping
            </a>
            <button className="button-secondary border-white/20 text-white hover:bg-white hover:text-primary-charcoal">
              Track Vehicle
            </button>
          </div>

          <div className="flex items-center gap-8 pt-8 border-t border-white/10">
            <div>
              <p className="text-3xl font-bold text-white font-primary">14+</p>
              <p className="text-sm text-neutral-400 font-secondary">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white font-primary">50k+</p>
              <p className="text-sm text-neutral-400 font-secondary">Vehicles Moved</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white font-primary">100%</p>
              <p className="text-sm text-neutral-400 font-secondary">Coverage</p>
            </div>
          </div>
        </div>

        {/* Quote Form - Vehicle Loading Bay */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-amber to-accent-signal-orange"></div>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white font-primary flex items-center gap-2">
              <Truck className="text-primary-amber" size={20} />
              Vehicle Loading Bay
            </h3>
            <p className="text-sm text-neutral-400 mt-1">Get an instant quote for your transport</p>
          </div>

          <form className="space-y-4" action="mailto:laimahptyltd@yahoo.com.au" method="post" encType="text/plain">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-neutral-300 text-xs uppercase tracking-wider">Pickup</Label>
                <Input name="pickup" placeholder="Postcode or Suburb" className="bg-primary-charcoal/50 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-primary-amber" />
              </div>
              <div className="space-y-2">
                <Label className="text-neutral-300 text-xs uppercase tracking-wider">Dropoff</Label>
                <Input name="dropoff" placeholder="Postcode or Suburb" className="bg-primary-charcoal/50 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-primary-amber" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-neutral-300 text-xs uppercase tracking-wider">Vehicle Type</Label>
              <Select name="vehicle_type">
                <SelectTrigger className="bg-primary-charcoal/50 border-neutral-700 text-white">
                  <SelectValue placeholder="Select vehicle type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedan">Sedan / Hatch</SelectItem>
                  <SelectItem value="suv">SUV / 4WD</SelectItem>
                  <SelectItem value="ute">Ute / Van</SelectItem>
                  <SelectItem value="luxury">Luxury / Classic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-4">
              <button type="submit" className="w-full button-primary flex items-center justify-center gap-2">
                Calculate Estimate <ChevronRight size={16} />
              </button>
              <p className="text-center mt-3 text-xs text-neutral-400">
                Or call us directly at <a href="tel:1300457227" className="text-primary-amber hover:underline">1300 457 227</a>
              </p>
            </div>
          </form>
          
          {/* Decorative elements */}
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary-amber/10 rounded-full blur-3xl pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Dealer & Fleet",
      desc: "Comprehensive logistics solutions for automotive dealerships and corporate fleets.",
      icon: <BarChart3 size={24} className="text-primary-amber" />
    },
    {
      title: "Interstate Transport",
      desc: "Seamless vehicle relocation across all Australian states and territories.",
      icon: <Globe size={24} className="text-primary-amber" />
    },
    {
      title: "Auction & Trade",
      desc: "Specialized transport services for auction houses and trade events.",
      icon: <Shield size={24} className="text-primary-amber" />
    },
    {
      title: "Private Relocation",
      desc: "Door-to-door service for individuals moving interstate or buying online.",
      icon: <Truck size={24} className="text-primary-amber" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-secondary-ice-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-mono text-primary-steel-blue mb-2 block">ROUTE NETWORK</span>
          <h2 className="heading-2 mb-4">Comprehensive Logistics Solutions</h2>
          <p className="body-regular">End-to-end vehicle transport services tailored to your specific requirements.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div key={idx} className="card-service group">
              <div className="mb-6 w-12 h-12 bg-neutral-100 rounded-sm flex items-center justify-center group-hover:bg-primary-charcoal transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="heading-3 text-xl mb-3 text-primary-charcoal">{service.title}</h3>
              <p className="body-regular text-sm mb-6">{service.desc}</p>
              <a href="#" className="text-primary-steel-blue font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more <ChevronRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
      
      {/* Route Tracer Background */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-neutral-200 route-tracer"></div>
    </section>
  );
};

const FleetStatus = () => {
  const [statusData, setStatusData] = useState([
    { id: 'TRK-8842', route: 'MEL -> SYD', status: 'In Transit', progress: 65 },
    { id: 'TRK-9921', route: 'BNE -> MEL', status: 'Loading', progress: 10 },
    { id: 'TRK-7734', route: 'PER -> ADL', status: 'Scheduled', progress: 0 },
    { id: 'TRK-1102', route: 'SYD -> CBR', status: 'Completed', progress: 100 },
  ]);

  return (
    <section id="fleet-status" className="py-24 bg-neutral-50 border-y border-neutral-200">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="heading-2 mb-2">Fleet Status Board</h2>
            <p className="body-regular">Live tracking of our active transport network.</p>
          </div>
          <div className="flex items-center gap-2 text-mono text-sm text-neutral-500">
            <span className="w-2 h-2 rounded-full bg-accent-success-green animate-pulse"></span>
            LIVE UPDATES ACTIVE
          </div>
        </div>

        <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden shadow-sm">
          <div className="grid grid-cols-5 gap-4 p-4 bg-neutral-100 border-b border-neutral-200 text-xs font-bold text-neutral-500 uppercase tracking-wider font-secondary">
            <div className="col-span-1">Unit ID</div>
            <div className="col-span-2">Route</div>
            <div className="col-span-1">Status</div>
            <div className="col-span-1">Progress</div>
          </div>
          
          {statusData.map((item, idx) => (
            <div key={idx} className="grid grid-cols-5 gap-4 p-4 border-b border-neutral-100 items-center hover:bg-neutral-50 transition-colors">
              <div className="col-span-1 font-mono text-primary-steel-blue font-medium">{item.id}</div>
              <div className="col-span-2 font-medium text-primary-charcoal">{item.route}</div>
              <div className="col-span-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                  ${item.status === 'In Transit' ? 'bg-blue-100 text-blue-800' : 
                    item.status === 'Loading' ? 'bg-yellow-100 text-yellow-800' :
                    item.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'}`}>
                  {item.status}
                </span>
              </div>
              <div className="col-span-1">
                <div className="w-full bg-neutral-200 rounded-full h-1.5">
                  <div 
                    className="bg-primary-amber h-1.5 rounded-full transition-all duration-1000" 
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChoose = () => {
  return (
    <section id="about" className="py-24 bg-primary-charcoal text-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-mono text-primary-amber mb-2 block">SINCE 2011</span>
            <h2 className="heading-2 text-white mb-6">Why Choose GLS Car Freighters?</h2>
            <p className="body-large text-neutral-400 mb-8">
              We combine over a decade of industry expertise with cutting-edge logistics technology to deliver a superior transport experience.
            </p>
            
            <div className="space-y-6">
              {[
                "Real-time GPS tracking for every vehicle",
                "Fully insured door-to-door service",
                "Specialized handling for luxury & classic cars",
                "Dedicated support team based in Campbellfield, VIC"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <CheckCircle2 className="text-primary-amber shrink-0 mt-1" size={20} />
                  <p className="text-neutral-300 font-secondary">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <button className="button-secondary border-neutral-600 text-white hover:bg-white hover:text-primary-charcoal">
                View Our Credentials
              </button>
            </div>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <img src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2940&auto=format&fit=crop" className="rounded-lg opacity-80 hover:opacity-100 transition-opacity duration-500" alt="Transport Truck" />
                <div className="bg-neutral-800 p-6 rounded-lg border border-neutral-700">
                  <h4 className="text-3xl font-bold text-primary-amber mb-1">98%</h4>
                  <p className="text-sm text-neutral-400">On-Time Delivery Rate</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-neutral-800 p-6 rounded-lg border border-neutral-700">
                  <h4 className="text-3xl font-bold text-primary-amber mb-1">24/7</h4>
                  <p className="text-sm text-neutral-400">Support Availability</p>
                </div>
                <img src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2940&auto=format&fit=crop" className="rounded-lg opacity-80 hover:opacity-100 transition-opacity duration-500" alt="Car Loading" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-secondary-ice-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <span className="text-mono text-primary-steel-blue mb-2 block">GET IN TOUCH</span>
            <h2 className="heading-2 mb-6">Ready to Move?</h2>
            <p className="body-regular mb-8">
              Contact our Melbourne team for a personalized quote or to discuss your fleet transport needs.
            </p>

            <div className="space-y-6 mb-10">
              <a href="tel:1300457227" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white border border-neutral-200 rounded-sm flex items-center justify-center text-primary-amber group-hover:bg-primary-amber group-hover:text-primary-charcoal transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 font-medium">Call Us</p>
                  <p className="text-lg font-bold text-primary-charcoal">1300 457 227</p>
                </div>
              </a>
              
              <a href="mailto:laimahptyltd@yahoo.com.au" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white border border-neutral-200 rounded-sm flex items-center justify-center text-primary-amber group-hover:bg-primary-amber group-hover:text-primary-charcoal transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 font-medium">Email Us</p>
                  <p className="text-lg font-bold text-primary-charcoal break-all">laimahptyltd@yahoo.com.au</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white border border-neutral-200 rounded-sm flex items-center justify-center text-primary-amber">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 font-medium">Head Office</p>
                  <p className="text-lg font-bold text-primary-charcoal">12 Truck City Drive, Campbellfield VIC</p>
                </div>
              </div>
              
              <div className="pt-4">
                 <p className="text-sm text-neutral-500 font-medium">ABN: <span className="text-primary-charcoal font-bold">81 140 461 392</span></p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg border border-neutral-200 shadow-lg">
            <h3 className="heading-3 text-xl mb-6 text-primary-charcoal">Send us a message</h3>
            <form className="space-y-4" action="mailto:laimahptyltd@yahoo.com.au" method="post" encType="text/plain">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input name="first_name" className="input-field" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input name="last_name" className="input-field" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input name="email" className="input-field" type="email" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <Label>Message</Label>
                <textarea name="message" className="input-field min-h-[120px]" placeholder="Tell us about your transport needs..."></textarea>
              </div>
              <button type="submit" className="button-primary w-full">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary-charcoal text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <img 
                src="https://customer-assets.emergentagent.com/job_gls-logistics/artifacts/6peb4boh_GLS%20Logo%20Small.png" 
                alt="GLS Car Freighters" 
                className="h-16 w-auto"
              />
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Australia's premier vehicle logistics provider. Delivering industrial precision with digital innovation since 2011.
            </p>
            <p className="text-xs text-neutral-500 font-mono mb-4">ABN: 81 140 461 392</p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-amber hover:text-primary-charcoal transition-colors cursor-pointer">
                <span className="sr-only">Facebook</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </div>
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-amber hover:text-primary-charcoal transition-colors cursor-pointer">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-primary">Services</h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li><a href="#" className="hover:text-primary-amber transition-colors">Dealer Transport</a></li>
              <li><a href="#" className="hover:text-primary-amber transition-colors">Fleet Logistics</a></li>
              <li><a href="#" className="hover:text-primary-amber transition-colors">Interstate Moving</a></li>
              <li><a href="#" className="hover:text-primary-amber transition-colors">Auction Transport</a></li>
              <li><a href="#" className="hover:text-primary-amber transition-colors">Enclosed Transport</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-primary">Contact</h4>
            <ul className="space-y-4 text-sm text-neutral-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-amber shrink-0 mt-1" />
                <span>12 Truck City Drive,<br />Campbellfield VIC</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-amber shrink-0" />
                <a href="tel:1300457227" className="hover:text-primary-amber transition-colors">1300 457 227</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-amber shrink-0" />
                <a href="mailto:laimahptyltd@yahoo.com.au" className="hover:text-primary-amber transition-colors break-all">laimahptyltd@yahoo.com.au</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-primary">Newsletter</h4>
            <p className="text-sm text-neutral-400 mb-4">Subscribe for industry updates and fleet management tips.</p>
            <div className="flex gap-2">
              <Input placeholder="Email address" className="bg-white/5 border-white/10 text-white placeholder:text-neutral-600 focus:border-primary-amber" />
              <button className="bg-primary-amber text-primary-charcoal px-4 rounded-sm font-bold hover:bg-accent-signal-orange transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-500 font-mono">
            © 2024 GLS Car Freighters. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-neutral-500">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App Component ---

function App() {
  return (
    <div className="min-h-screen bg-secondary-ice-white font-secondary selection:bg-primary-amber selection:text-primary-charcoal">
      <Header />
      <main>
        <Hero />
        <Services />
        <FleetStatus />
        <WhyChoose />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
