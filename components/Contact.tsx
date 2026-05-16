"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const contactSchema = z.object({
  email: z.string().email("Please enter a valid work email address"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong");
      }

      setStatus("success");
      reset();
      // Reset success message after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message);
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto glass rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-purple/20 via-transparent to-brand-violet/20 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-8 tracking-tight"
          >
            Ready to build the <br /> next generation?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg md:text-xl max-w-2xl mb-12"
          >
            Join the ranks of innovative companies leveraging our neural infrastructure 
            to redefine their industries.
          </motion.p>
          
          <form 
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 w-full max-w-md relative"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <input 
                  {...register("email")}
                  type="email" 
                  placeholder="Enter your work email" 
                  disabled={status === "loading" || status === "success"}
                  className={`w-full px-6 py-4 rounded-full bg-white/5 border outline-none transition-all ${
                    errors.email 
                      ? "border-red-500/50 focus:border-red-500" 
                      : "border-white/10 focus:border-brand-purple"
                  } ${status === "success" ? "border-emerald-500/50" : ""}`}
                />
                <AnimatePresence>
                  {errors.email && (
                    <motion.span 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute -bottom-6 left-6 text-xs text-red-500 font-medium"
                    >
                      {errors.email.message}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              <button 
                type="submit"
                disabled={status === "loading" || status === "success"}
                className={`px-8 py-4 font-bold rounded-full transition-all flex items-center justify-center gap-2 min-w-[160px] ${
                  status === "success" 
                    ? "bg-emerald-500 text-white" 
                    : "bg-white text-black hover:bg-white/90"
                } disabled:opacity-70 disabled:cursor-not-allowed`}
              >
                {status === "loading" ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : status === "success" ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <>
                    Get Started
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            <AnimatePresence>
              {status === "success" && (
                <motion.p 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-emerald-400 text-sm font-bold mt-4"
                >
                  Success! We'll reach out to you shortly.
                </motion.p>
              )}
              {status === "error" && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center justify-center gap-2 text-red-400 text-sm font-bold mt-4"
                >
                  <AlertCircle className="w-4 h-4" />
                  {errorMessage}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
