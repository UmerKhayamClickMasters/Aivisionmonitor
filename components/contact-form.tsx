'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Loader2, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const fieldClass =
  'h-11 rounded-xl border-white/15 bg-slate-950/60 text-slate-100 shadow-none placeholder:text-slate-500 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/30';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().email('Enter a valid work email'),
  company: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  topic: z.enum(['demo', 'pricing', 'general', 'partner']),
  message: z
    .string()
    .trim()
    .min(20, 'Share a few details (at least 20 characters)')
    .max(8000, 'Message is too long'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm({ className }: { className?: string }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      phone: '',
      topic: 'demo',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json().catch(() => ({ ok: false }));
    if (!response.ok || !result?.ok) {
      throw new Error(result?.error || 'Failed to send');
    }

    toast.success('Thanks — we received your message and will reply within one business day.');
    reset();
  };

  return (
    <div
      id="contact-form"
      className={cn(
        'scroll-mt-28 rounded-2xl border border-white/10 bg-slate-900/50 p-6 shadow-xl ring-1 ring-white/5 backdrop-blur-sm sm:p-8',
        className,
      )}
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white">Contact us</h3>
        <p className="mt-1 text-sm text-slate-400">
          Tell us about your sites and goals. No spam — we only use this to follow up.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(async values => {
          try {
            await onSubmit(values);
          } catch {
            toast.error('Unable to send your message right now. Please try again in a moment.');
          }
        })}
        className="space-y-5"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="contact-name" className="text-slate-300">
              Full name <span className="text-cyan-400">*</span>
            </Label>
            <Input
              id="contact-name"
              autoComplete="name"
              className={fieldClass}
              aria-invalid={!!errors.name}
              {...register('name')}
            />
            {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-email" className="text-slate-300">
              Work email <span className="text-cyan-400">*</span>
            </Label>
            <Input
              id="contact-email"
              type="email"
              autoComplete="email"
              className={fieldClass}
              aria-invalid={!!errors.email}
              {...register('email')}
            />
            {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="contact-company" className="text-slate-300">
              Company
            </Label>
            <Input
              id="contact-company"
              autoComplete="organization"
              className={fieldClass}
              {...register('company')}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-phone" className="text-slate-300">
              Phone <span className="text-slate-500">(optional)</span>
            </Label>
            <Input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              className={fieldClass}
              {...register('phone')}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-topic" className="text-slate-300">
            Topic <span className="text-cyan-400">*</span>
          </Label>
          <select
            id="contact-topic"
            className={cn(
              fieldClass,
              'flex w-full px-3 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-cyan-500/30',
            )}
            {...register('topic')}
          >
            <option value="demo">Book a product demo</option>
            <option value="pricing">Pricing & packaging</option>
            <option value="general">General question</option>
            <option value="partner">Partnership / integration</option>
          </select>
          {errors.topic && <p className="text-xs text-red-400">{errors.topic.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-message" className="text-slate-300">
            Message <span className="text-cyan-400">*</span>
          </Label>
          <Textarea
            id="contact-message"
            rows={5}
            className={cn(fieldClass, 'min-h-[140px] resize-y py-3')}
            placeholder="Sites, camera types, compliance goals, timeline…"
            aria-invalid={!!errors.message}
            {...register('message')}
          />
          {errors.message && <p className="text-xs text-red-400">{errors.message.message}</p>}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-full bg-cyan-500 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400 sm:w-auto sm:px-10"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden />
              Send message
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
