import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Send, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { mockDinosaurs } from '../data/mockData';

const schema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  eventDate: z.string().min(1, 'Please select an event date'),
  eventLocation: z.string().min(2, 'Please enter the event location'),
  eventType: z.string().min(1, 'Please select an event type'),
  participantsCount: z.string().optional(),
  dinosaurId: z.string().optional(),
  dinosaurNameFree: z.string().optional(),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface InquiryFormProps {
  prefillDinosaurId?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

const fieldClass = 'w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-btn focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all';
const labelClass = 'block text-sm font-medium text-gray-700 mb-1.5';
const errorClass = 'text-xs text-red-500 mt-1';

export function InquiryForm({ prefillDinosaurId, onSuccess, compact = false }: InquiryFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { dinosaurId: prefillDinosaurId || '' },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    await new Promise((r) => setTimeout(r, 1200));
    console.log('Inquiry submitted:', data);
    toast.success('Inquiry sent! We will contact you within 24 hours.', {
      description: `Thank you, ${data.fullName}!`,
    });
    reset();
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className={cn('grid gap-4', compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2')}>
        {/* Full Name */}
        <div>
          <label className={labelClass}>Full Name *</label>
          <input {...register('fullName')} placeholder="John Smith" className={fieldClass} />
          {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className={labelClass}>Email *</label>
          <input {...register('email')} type="email" placeholder="john@example.com" className={fieldClass} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className={labelClass}>Phone *</label>
          <input {...register('phone')} placeholder="+1 (555) 000-0000" className={fieldClass} />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>

        {/* Event Date */}
        <div>
          <label className={labelClass}>Event Date *</label>
          <input {...register('eventDate')} type="date" className={fieldClass} />
          {errors.eventDate && <p className={errorClass}>{errors.eventDate.message}</p>}
        </div>

        {/* Event Location */}
        <div>
          <label className={labelClass}>Event Location *</label>
          <input {...register('eventLocation')} placeholder="Tel Aviv Convention Center" className={fieldClass} />
          {errors.eventLocation && <p className={errorClass}>{errors.eventLocation.message}</p>}
        </div>

        {/* Event Type */}
        <div>
          <label className={labelClass}>Event Type *</label>
          <select {...register('eventType')} className={fieldClass}>
            <option value="">Select event type...</option>
            <option value="birthday">Birthday Party</option>
            <option value="corporate">Corporate Event</option>
            <option value="festival">Festival</option>
            <option value="wedding">Wedding</option>
            <option value="school">School Event</option>
            <option value="production">Film / TV Production</option>
            <option value="other">Other</option>
          </select>
          {errors.eventType && <p className={errorClass}>{errors.eventType.message}</p>}
        </div>

        {/* Participants */}
        <div>
          <label className={labelClass}>Expected Participants</label>
          <input
            {...register('participantsCount')}
            type="number"
            min={1}
            placeholder="200"
            className={fieldClass}
          />
        </div>

        {/* Dinosaur */}
        <div>
          <label className={labelClass}>Preferred Dinosaur</label>
          <select {...register('dinosaurId')} className={fieldClass}>
            <option value="">Not sure yet</option>
            {mockDinosaurs.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className={labelClass}>Additional Notes</label>
        <textarea
          {...register('notes')}
          rows={compact ? 3 : 4}
          placeholder="Tell us more about your event, special requirements, or any questions..."
          className={cn(fieldClass, 'resize-none')}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white py-3 px-6 rounded-btn font-semibold text-sm transition-all disabled:opacity-70 hover:shadow-lg"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={18} />
            Send Inquiry
          </>
        )}
      </button>
    </form>
  );
}
