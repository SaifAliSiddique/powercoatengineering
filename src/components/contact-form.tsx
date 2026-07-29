"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
type Form = {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};
export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Form>();
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const [sending, setSending] = useState(false);
  const submit = async (data: Form) => {
    setSending(true); setServerError("");
    try { const response=await fetch("/api/submissions",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});const result=await response.json();if(!response.ok)throw new Error(result.error||"Submission failed");setSent(true);reset(); }
    catch(error){setServerError(error instanceof Error?error.message:"Please try again.");}
    finally{setSending(false);}
  };
  if (sent)
    return (
      <div className="card p-12 text-center">
        <CheckCircle className="mx-auto text-[#d4a72c]" size={50} />
        <h3 className="display text-4xl mt-5">Request received.</h3>
        <p className="text-neutral-400 mt-3">
          Our team will contact you shortly.
        </p>
      </div>
    );
  const field =
    "w-full bg-[#111] border border-white/15 rounded-md px-4 py-4 outline-none focus:border-[#d4a72c]";
  return (
    <form onSubmit={handleSubmit(submit)} className="contact-form">
      <div>
        <input
          className={field}
          placeholder="Your name *"
          {...register("name", { required: true })}
        />
        {errors.name && (
          <small className="text-red-400">Name is required</small>
        )}
      </div>
      <input className={field} placeholder="Company" {...register("company")} />
      <input
        className={field}
        placeholder="Phone *"
        {...register("phone", { required: true })}
      />
      <div>
        <input
          className={field}
          type="email"
          placeholder="Email *"
          {...register("email", { required: true })}
        />
        {errors.email && (
          <small className="text-red-400">Email is required</small>
        )}
      </div>
      <select className={`${field} text-neutral-400`} {...register("service")}>
        <option>Service required</option>
        <option>Powder Coating</option>
        <option>Laser Cutting</option>
        <option>Metal Fabrication</option>
        <option>Industrial Finishing</option>
      </select>
      <textarea
        className={`${field} sm:col-span-2 min-h-40`}
        placeholder="Tell us about your project"
        {...register("message")}
      />
      {serverError && <p className="text-red-400 sm:col-span-2">{serverError}</p>}
      <button disabled={sending} className="btn btn-gold sm:col-span-2 sm:justify-self-start">
        {sending ? "Sending..." : "Send request"} <Send size={16} />
      </button>
    </form>
  );
}
