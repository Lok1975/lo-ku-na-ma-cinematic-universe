import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-4">
            Reach Us
          </p>
          <h1 className="font-display text-6xl md:text-7xl font-bold text-foreground mb-6">
            Contact
          </h1>
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            For press inquiries, collaboration proposals, or investor
            introductions. We respond to every message personally.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-3"
          >
            {sent ? (
              <div
                data-ocid="contact.success_state"
                className="text-center py-20"
              >
                <CheckCircle className="w-12 h-12 text-primary mx-auto mb-6" />
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                  Message Received
                </h3>
                <p className="text-muted-foreground">
                  We'll be in touch within 48 hours.
                </p>
              </div>
            ) : (
              <form
                data-ocid="contact.form"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                    >
                      Name
                    </Label>
                    <Input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="bg-card border-white/10 focus:border-primary/50 rounded-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="bg-card border-white/10 focus:border-primary/50 rounded-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="subject"
                    className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                  >
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="bg-card border-white/10 focus:border-primary/50 rounded-sm"
                    placeholder="Press inquiry / Collaboration / Investment"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="message"
                    className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="bg-card border-white/10 focus:border-primary/50 rounded-sm resize-none"
                    placeholder="Tell us about your inquiry…"
                  />
                </div>
                <Button
                  type="submit"
                  data-ocid="contact.submit_button"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-xs tracking-[0.25em] uppercase py-6 rounded-sm"
                >
                  <Send className="w-3.5 h-3.5 mr-2" />
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="md:col-span-2 space-y-10"
          >
            {[
              { label: "General", email: "hello@lknm.studio" },
              { label: "Press", email: "press@lknm.studio" },
              { label: "Submissions", email: "submissions@lknm.studio" },
              { label: "Investor Relations", email: "invest@lknm.studio" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-[9px] tracking-[0.3em] uppercase text-primary mb-2">
                  {item.label}
                </p>
                <p className="text-sm text-muted-foreground">{item.email}</p>
              </div>
            ))}
            <div className="pt-4 border-t border-white/5">
              <p className="text-[9px] tracking-[0.3em] uppercase text-primary mb-3">
                Offices
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Los Angeles, CA · Tokyo, Japan · Berlin, Germany
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
