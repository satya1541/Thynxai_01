import { Navbar } from "@/components/navbar";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", project: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      
      <main className="pt-24">
        {/* Header */}
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="max-w-7xl mx-auto">
            <ScrollRevealText className="text-5xl md:text-7xl font-light leading-[1.1] mb-8 block">
              Get In Touch
            </ScrollRevealText>
            <ScrollRevealText className="text-xl md:text-2xl font-light text-white/60 max-w-2xl block">
              Have a project in mind? Let's talk about how we can bring your vision to life.
            </ScrollRevealText>
          </div>
        </section>

        {/* Contact Section */}
        <section className="px-6 py-24 md:px-12 md:py-32 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
            <div>
              <div className="space-y-8">
                <div>
                  <h3 className="font-mono text-xs uppercase text-white/50 mb-4 border-b border-white/10 pb-2">Email</h3>
                  <a href="mailto:hello@zano.com" className="text-2xl md:text-3xl font-light hover:underline">hello@zano.com</a>
                </div>
                
                <div>
                  <h3 className="font-mono text-xs uppercase text-white/50 mb-4 border-b border-white/10 pb-2">Phone</h3>
                  <a href="tel:+1234567890" className="text-2xl md:text-3xl font-light hover:underline">+1 (234) 567-890</a>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase text-white/50 mb-4 border-b border-white/10 pb-2">Socials</h3>
                  <div className="space-y-3 text-sm font-light">
                    <p><a href="#" className="hover:opacity-70 transition-opacity">X (Twitter)</a></p>
                    <p><a href="#" className="hover:opacity-70 transition-opacity">LinkedIn</a></p>
                    <p><a href="#" className="hover:opacity-70 transition-opacity">Instagram</a></p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-mono text-xs uppercase text-white/50 mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:border-white outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase text-white/50 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:border-white outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase text-white/50 mb-2">Project Type</label>
                  <select
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:border-white outline-none transition-colors"
                  >
                    <option value="">Select a project type</option>
                    <option value="branding">Branding</option>
                    <option value="web">Web Design</option>
                    <option value="campaign">Campaign</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase text-white/50 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:border-white outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full border border-white/20 px-6 py-3 font-mono text-xs uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
