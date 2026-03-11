import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Loader2, Lock, TrendingUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Content } from "../backend.d";
import { hashPassword, useGetInvestorContent } from "../hooks/useQueries";

export default function InvestorRoom() {
  const [password, setPassword] = useState("");
  const [submittedHash, setSubmittedHash] = useState<Uint8Array | null>(null);
  const [isHashing, setIsHashing] = useState(false);

  const {
    data: contents,
    isLoading,
    isError,
  } = useGetInvestorContent(submittedHash);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsHashing(true);
    try {
      const hash = await hashPassword(password);
      setSubmittedHash(hash);
    } finally {
      setIsHashing(false);
    }
  }

  const accessDenied = isError && submittedHash;

  return (
    <main className="min-h-screen pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {!submittedHash || isError ? (
            <motion.div
              key="gate"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6 }}
              className="min-h-[70vh] flex flex-col items-center justify-center text-center"
            >
              <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center mb-8">
                <Lock className="w-7 h-7 text-primary" />
              </div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-4">
                Restricted Access
              </p>
              <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4">
                Investor Room
              </h1>
              <p className="text-muted-foreground max-w-md leading-relaxed mb-12">
                This area contains confidential investment materials,
                financials, and strategic documents. Authorized access only.
              </p>

              <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm space-y-4"
              >
                <div className="space-y-2 text-left">
                  <Label
                    htmlFor="investor-password"
                    className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                  >
                    Access Password
                  </Label>
                  <Input
                    id="investor-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    data-ocid="investor.password_input"
                    className="bg-card border-white/10 focus:border-primary/50 rounded-sm text-center tracking-[0.3em]"
                    placeholder="••••••••"
                  />
                </div>

                {accessDenied && (
                  <div className="flex items-center gap-2 text-destructive text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>Invalid password. Please try again.</span>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isHashing || isLoading}
                  data-ocid="investor.submit_button"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-xs tracking-[0.25em] uppercase py-6 rounded-sm"
                >
                  {isHashing || isLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                      Verifying…
                    </>
                  ) : (
                    <>Enter Room</>
                  )}
                </Button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              data-ocid="investor.content_section"
            >
              <div className="flex items-center justify-between mb-16">
                <div>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-4">
                    Confidential
                  </p>
                  <h1 className="font-display text-5xl font-bold text-foreground">
                    Investor Room
                  </h1>
                </div>
                <div className="flex items-center gap-2 text-primary">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-xs tracking-widest uppercase">
                    Authorized
                  </span>
                </div>
              </div>

              {isLoading ? (
                <div className="space-y-6">
                  {"abc".split("").map((k) => (
                    <div
                      key={k}
                      className="h-40 bg-muted rounded-sm animate-pulse"
                    />
                  ))}
                </div>
              ) : (contents as Content[]).length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground">
                    No investor content available yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {(contents as Content[]).map((item, i) => (
                    <motion.div
                      key={item.id.toString()}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-card border border-white/8 rounded-sm p-8"
                    >
                      <h3 className="font-display text-2xl font-semibold text-foreground mb-4">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                        {item.body}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setSubmittedHash(null);
                  setPassword("");
                }}
                className="mt-12 text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors border-b border-muted-foreground/30 pb-0.5"
              >
                Exit Room
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
