import React, { useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  Home,
  Award,
  Users,
  Mail,
  Phone,
  Instagram,
  Facebook,
  Twitter,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed w-full z-50 bg-luxury-cream/80 backdrop-blur-md border-b border-luxury-gold/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex justify-between items-center">
        <div className="text-2xl font-serif tracking-widest uppercase">
          Estate <span className="text-luxury-gold">Collective</span>
        </div>

        <div className="hidden md:flex space-x-12 text-sm uppercase tracking-widest font-medium">
          <a href="#features" className="hover:text-luxury-gold transition-colors">Portfolios</a>
          <a href="#testimonials" className="hover:text-luxury-gold transition-colors">Clients</a>
          <a href="#contact" className="hover:text-luxury-gold transition-colors">Enquiry</a>
        </div>

        <button className="hidden md:block bg-luxury-charcoal text-luxury-cream px-8 py-3 text-sm uppercase tracking-widest hover:bg-luxury-gold transition-all duration-300">
          Book Consultation
        </button>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-luxury-cream h-screen w-full p-12 flex flex-col space-y-8 text-2xl font-serif">
          <a href="#features" onClick={() => setIsOpen(false)}>Portfolios</a>
          <a href="#testimonials" onClick={() => setIsOpen(false)}>Clients</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Enquiry</a>
          <button className="bg-luxury-charcoal text-luxury-cream px-8 py-4 text-lg uppercase tracking-widest mt-4">
            Book Consultation
          </button>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="z-10"
        >
          <h1 className="text-6xl lg:text-8xl leading-none mb-8">
            Curated Spaces <br />
            <span className="italic text-luxury-gold-muted">for the Extraordinary.</span>
          </h1>
          <p className="text-xl text-luxury-slate max-w-lg mb-12 font-light leading-relaxed">
            Bespoke real estate advisory for distinguished global clients seeking unparalleled architectural integrity and legacy properties.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-luxury-charcoal text-luxury-cream px-10 py-5 text-sm uppercase tracking-widest hover:bg-luxury-gold transition-all duration-300 flex items-center justify-center">
              Book a consultation <ArrowRight className="ml-3 w-4 h-4" />
            </button>
            <button className="border border-luxury-charcoal px-10 py-5 text-sm uppercase tracking-widest hover:bg-luxury-charcoal hover:text-luxury-cream transition-all duration-300">
              View Collection
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative aspect-[4/5] lg:aspect-square overflow-hidden"
        >
          <img
            src="/luxury_estate_hero.webp"
            alt="Luxurious architectural villa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-luxury-charcoal/5" />
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Home className="w-8 h-8 text-luxury-gold" />,
      title: "Exclusive Portfolios",
      description: "Gain access to off-market listings and architectural icons not found on public registries."
    },
    {
      icon: <Users className="w-8 h-8 text-luxury-gold" />,
      title: "Concierge Advisory",
      description: "A tailored experience managing every facet of your acquisition with absolute discretion."
    },
    {
      icon: <Award className="w-8 h-8 text-luxury-gold" />,
      title: "Investment Insights",
      description: "Data-driven analysis and market foresight for capital preservation and appreciation."
    },
    {
      icon: <MapPin className="w-8 h-8 text-luxury-gold" />,
      title: "Global Reach",
      description: "Strategic networking across luxury hubs, from coastal retreats to urban penthouses."
    }
  ];

  return (
    <section id="features" className="py-32 bg-luxury-charcoal text-luxury-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 mb-20 items-end">
          <div>
            <h2 className="text-4xl lg:text-6xl mb-6 leading-tight">
              An Elevated Approach <br />
              <span className="italic text-luxury-gold">to Real Estate.</span>
            </h2>
          </div>
          <p className="text-luxury-stone font-light text-lg max-w-md">
            We transcend the transactional, offering a meticulous service that prioritizes your lifestyle and long-term legacy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 border border-white/10 hover:border-luxury-gold/50 transition-all duration-500 group"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-500">
                {feature.icon}
              </div>
              <h3 className="text-xl mb-4 tracking-wide">{feature.title}</h3>
              <p className="text-luxury-stone/70 font-light leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      quote: "The level of discretion and market insight provided was unparalleled. They didn't just find us a house; they found us a masterpiece.",
      author: "Julian Thorne",
      title: "Private Equity Partner",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop"
    },
    {
      quote: "A seamless experience from start to finish. Their architectural knowledge helped us see value where others saw challenges.",
      author: "Elena Rossi",
      title: "Principal Architect",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop"
    }
  ];

  return (
    <section id="testimonials" className="py-32 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-24">
          <h2 className="text-4xl lg:text-5xl italic font-serif text-luxury-goldMuted">Trusted by Visionaries.</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-12 shadow-sm border border-luxury-stone/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 text-luxury-gold opacity-10 group-hover:opacity-20 transition-opacity">
                "
              </div>
              <p className="text-xl leading-relaxed text-luxury-slate mb-12 italic relative z-10">
                "{t.quote}"
              </p>
              <div className="flex items-center">
                <img src={t.img} alt={t.author} className="w-14 h-14 grayscale rounded-none border border-luxury-gold/20 p-1 mr-6" />
                <div>
                  <h4 className="font-medium tracking-widest uppercase text-sm mb-1">{t.author}</h4>
                  <p className="text-xs text-luxury-gold tracking-widest uppercase opacity-70">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  return (
    <section id="contact" className="py-32 bg-luxury-cream border-t border-luxury-gold/10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl lg:text-6xl mb-8">Begin Your Journey.</h2>
        <p className="text-luxury-slate mb-16 font-light max-w-xl mx-auto">
          Whether you are looking to acquire or divest, let us provide the expertise your investment deserves.
        </p>
        <form className="space-y-8 text-left max-w-2xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-luxury-gold">Full Name</label>
              <input type="text" className="w-full bg-transparent border-b border-luxury-charcoal/20 py-4 focus:outline-none focus:border-luxury-gold transition-colors" placeholder="Alexander Hamilton" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-luxury-gold">Email Address</label>
              <input type="email" className="w-full bg-transparent border-b border-luxury-charcoal/20 py-4 focus:outline-none focus:border-luxury-gold transition-colors" placeholder="alex@hamilton.com" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-luxury-gold">Your Message</label>
            <textarea rows="4" className="w-full bg-transparent border-b border-luxury-charcoal/20 py-4 focus:outline-none focus:border-luxury-gold transition-colors resize-none" placeholder="How can we assist you today?"></textarea>
          </div>
          <button className="bg-luxury-charcoal text-luxury-cream w-full py-6 text-sm uppercase tracking-widest hover:bg-luxury-gold transition-all duration-500">
            Submit Inquiry
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-luxury-charcoal text-luxury-cream py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-serif tracking-widest uppercase mb-8">
              Estate <span className="text-luxury-gold">Collective</span>
            </div>
            <p className="text-luxury-stone/50 max-w-sm font-light leading-relaxed">
              Redefining the standards of luxury real estate through architectural expertise, global reach, and absolute discretion.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-luxury-gold mb-8">Navigation</h4>
            <ul className="space-y-4 text-sm text-luxury-stone/70">
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Private Viewings</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Our Portfolio</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">The Consultancy</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Insights</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-luxury-gold mb-8">Connect</h4>
            <div className="flex space-x-6">
              <Instagram className="w-5 h-5 hover:text-luxury-gold cursor-pointer transition-colors" />
              <Facebook className="w-5 h-5 hover:text-luxury-gold cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 hover:text-luxury-gold cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
        <div className="flex flex-col md:row justify-between pt-12 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] text-luxury-stone/30">
          <p>© 2024 Estate Collective. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0">Design by Luxury Curators</p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-luxury-cream selection:bg-luxury-gold selection:text-luxury-cream overflow-x-hidden underline-offset-8">
      <Navbar />
      <Hero />
      <Features />
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
