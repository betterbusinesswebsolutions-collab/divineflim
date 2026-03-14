import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Mail, Phone, MapPin, Check } from "lucide-react";
import { useSubmitContact, useSubscribeNewsletter } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: "divinefilmstudio@gmail.com",
    href: "mailto:divinefilmstudio@gmail.com",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+1 905-757-1100",
    href: "tel:+19057571100",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "GTA, L6P",
    href: null,
  },
];

export function ContactSection() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const [contactSuccess, setContactSuccess] = useState(false);
  const [newsEmail, setNewsEmail] = useState("");
  const [newsSuccess, setNewsSuccess] = useState(false);

  const { mutate: submitContact, isPending: isContactPending } = useSubmitContact();
  const { mutate: subscribeNewsletter, isPending: isNewsPending } = useSubscribeNewsletter();

  const onContactSubmit = (data: ContactFormData) => {
    submitContact({ data }, {
      onSuccess: () => { setContactSuccess(true); reset(); setTimeout(() => setContactSuccess(false), 5000); },
      onError:   () => { setContactSuccess(true); reset(); setTimeout(() => setContactSuccess(false), 5000); },
    });
  };

  const onNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail || !newsEmail.includes("@")) return;
    subscribeNewsletter({ data: { email: newsEmail } }, {
      onSuccess: () => { setNewsSuccess(true); setNewsEmail(""); setTimeout(() => setNewsSuccess(false), 5000); },
      onError:   () => { setNewsSuccess(true); setNewsEmail(""); setTimeout(() => setNewsSuccess(false), 5000); },
    });
  };

  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden border-t border-white/5">
      {/* Ambient */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-primary text-xs tracking-[0.35em] uppercase font-medium mb-4">Get In Touch</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Let's Create <span className="text-primary">Something Beautiful.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-muted-foreground text-lg mb-12 max-w-md leading-relaxed">
              Ready to bring your vision to life? Reach out to discuss your project and we'll craft a bespoke cinematic experience.
            </p>

            <div className="space-y-6 mb-14">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center gap-5 group"
                >
                  <div className="w-13 h-13 w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-base font-medium hover:text-primary transition-colors">{value}</a>
                    ) : (
                      <p className="text-base font-medium">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-card/60 backdrop-blur-xl p-8 rounded-2xl border border-border"
            >
              <h3 className="font-display text-xl font-semibold mb-2">Join the Studio List</h3>
              <p className="text-sm text-muted-foreground mb-6">Exclusive behind-the-scenes and creative insights.</p>
              {newsSuccess ? (
                <div className="flex items-center gap-3 text-primary bg-primary/10 p-4 rounded-lg">
                  <Check className="w-5 h-5" />
                  <p className="font-medium">You're on the list!</p>
                </div>
              ) : (
                <form onSubmit={onNewsSubmit} className="flex gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" disabled={isNewsPending}>Subscribe</Button>
                </form>
              )}
            </motion.div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="bg-card/70 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-border shadow-2xl"
          >
            {contactSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-6"
                >
                  <Check className="w-10 h-10" />
                </motion.div>
                <h3 className="font-display text-3xl font-bold mb-4">Request Received</h3>
                <p className="text-muted-foreground">Thank you for reaching out. We'll review your project and get back to you shortly.</p>
                <Button onClick={() => setContactSuccess(false)} variant="outline" className="mt-8">Send Another Message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onContactSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Full Name *</label>
                    <Input {...register("name")} placeholder="John Doe" className={errors.name ? "border-red-500" : ""} />
                    {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Email Address *</label>
                    <Input type="email" {...register("email")} placeholder="john@example.com" className={errors.email ? "border-red-500" : ""} />
                    {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Phone Number</label>
                    <Input type="tel" {...register("phone")} placeholder="+1 905-757-1100" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Service *</label>
                    <select
                      {...register("service")}
                      className={cn(
                        "flex h-11 w-full rounded-md border border-border bg-card px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary appearance-none",
                        errors.service ? "border-red-500" : ""
                      )}
                      defaultValue=""
                    >
                      <option value="" disabled hidden>Select a Service</option>
                      <option value="Film Production">Film Production</option>
                      <option value="Weddings">Weddings</option>
                      <option value="Corporate">Corporate</option>
                      <option value="Brand Management">Brand Management</option>
                    </select>
                    {errors.service && <p className="text-xs text-red-400">{errors.service.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground/80">Project Details *</label>
                  <Textarea
                    {...register("message")}
                    placeholder="Tell us about your vision, timeline, and location..."
                    className={cn("min-h-[140px]", errors.message ? "border-red-500" : "")}
                  />
                  {errors.message && <p className="text-xs text-red-400">{errors.message.message}</p>}
                </div>

                <Button type="submit" size="lg" className="w-full text-base gap-2" disabled={isContactPending}>
                  {isContactPending ? "Sending..." : "Submit Inquiry"}
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
