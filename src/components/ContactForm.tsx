
import React, { useRef, useState } from "react";
import Win11Window from "./Win11Window";
import { useToast } from "@/hooks/use-toast";
import { Mail } from "lucide-react";

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData(formRef.current!);
    // Simulate sending email (replace with backend/mailer if available)
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      formRef.current?.reset();
    }, 1200);
  };

  return (
    <section id="contact" className="mb-12 scroll-mt-24">
      <Win11Window>
        <div className="w-full flex justify-center items-center min-h-[380px]">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="bg-white/90 rounded-t-[16px] px-6 md:px-10 py-8 flex flex-col gap-5 w-full max-w-[420px] mx-auto shadow-none"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-win11accent2 flex items-center gap-2 justify-center">
              <Mail size={28} className="text-win11accent" /> 
              <span>Contact Me</span>
            </h2>
            <input
              name="name"
              type="text"
              required
              placeholder="Your Name"
              className="bg-transparent border-2 border-win11accent2 py-2 px-4 rounded-lg outline-none focus:ring-2 focus:ring-win11accent text-base placeholder:text-gray-400"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Your Email"
              className="bg-transparent border-2 border-win11accent2 py-2 px-4 rounded-lg outline-none focus:ring-2 focus:ring-win11accent text-base placeholder:text-gray-400"
            />
            <input
              name="subject"
              type="text"
              placeholder="Subject"
              className="bg-transparent border-2 border-win11accent2 py-2 px-4 rounded-lg outline-none focus:ring-2 focus:ring-win11accent text-base placeholder:text-gray-400"
            />
            <textarea
              name="message"
              required
              placeholder="Your Message"
              rows={5}
              className="bg-transparent border-2 border-win11accent2 py-2 px-4 rounded-lg outline-none focus:ring-2 focus:ring-win11accent text-base resize-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-win11accent2 text-white py-3 rounded-lg font-bold text-lg hover:bg-win11accent transition-colors disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </Win11Window>
    </section>
  );
};

export default ContactForm;
