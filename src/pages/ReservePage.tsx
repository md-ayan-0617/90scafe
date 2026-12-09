import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import styles from './ReservePage.module.css';

const bookingSchema = z.object({
  guestName: z.string().min(2, 'Please enter your name (min 2 characters).'),
  phone: z
    .string()
    .regex(/^[0-9+\-\s]{10,15}$/, 'Enter a valid 10-digit Indian mobile number.'),
  date: z.string().min(1, 'Pick a date.'),
  timeSlot: z.string().min(1, 'Choose a time slot.'),
  guests: z.coerce.number().min(1, 'Minimum 1 guest.').max(25, 'Max 25 per online ticket.'),
  seating: z.string().min(1, 'Select a seating zone.'),
  occasion: z.string().min(1, 'Select an occasion.'),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export const ReservePage: React.FC = () => {
  const [confirmedUrl, setConfirmedUrl] = useState<string | null>(null);
  const [summary, setSummary] = useState<BookingFormValues | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      date: todayStr,
      timeSlot: '7:30 PM',
      guests: 4,
      seating: 'Malgudi Leather Booth',
      occasion: 'Casual Coffee & Vinyl',
    },
  });

  const onSubmit = (data: BookingFormValues) => {
    const message = [
      `Hello *The 90's Cafe - Chapter 2 (Bhilai)*!`,
      `I'd like to reserve a table:`,
      `• *Name:* ${data.guestName}`,
      `• *Phone:* ${data.phone}`,
      `• *Date & Time:* ${data.date} at ${data.timeSlot}`,
      `• *Guests:* ${data.guests}`,
      `• *Zone:* ${data.seating}`,
      `• *Occasion:* ${data.occasion}`,
      data.notes ? `• *Notes:* ${data.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${CAFE_INFO.whatsappRaw}?text=${encodeURIComponent(message)}`;
    setSummary(data);
    setConfirmedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.kicker}>RESERVE YOUR TABLE • INSTANT WHATSAPP</div>
            <h1 className={styles.title}>BOOK A BOOTH AT CHAPTER 2.</h1>
            <p className={styles.desc}>
              Planning an affogato catch-up, a 90s birthday jam session, or a match screening night
              with your crew? Reserve your preferred corner and confirm instantly via WhatsApp.
            </p>

            <div className={styles.infoCard}>
              <div>
                <strong>LOCATION:</strong> {CAFE_INFO.address}
              </div>
              <div>
                <strong>HOURS:</strong> {CAFE_INFO.timings}
              </div>
              <div>
                <strong>DIRECT WHATSAPP:</strong> {CAFE_INFO.phone}
              </div>
              <div>
                <strong>KITCHEN:</strong> 100% Pure Vegetarian • Vegan Options
              </div>
              <div>
                <strong>PERKS:</strong> Free Parking • Wheelchair Accessible • Live Stage
              </div>
            </div>
          </div>

          <div className={styles.formCard}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className={styles.formGrid}>
                <div>
                  <label className={styles.label} htmlFor="guestName">
                    YOUR NAME *
                  </label>
                  <input
                    id="guestName"
                    className={styles.input}
                    placeholder="e.g. Aarav Verma"
                    {...register('guestName')}
                  />
                  {errors.guestName && <div className={styles.error}>{errors.guestName.message}</div>}
                </div>

                <div>
                  <label className={styles.label} htmlFor="phone">
                    MOBILE / WHATSAPP *
                  </label>
                  <input
                    id="phone"
                    className={styles.input}
                    placeholder="+91 98XXX XXXXX"
                    {...register('phone')}
                  />
                  {errors.phone && <div className={styles.error}>{errors.phone.message}</div>}
                </div>

                <div>
                  <label className={styles.label} htmlFor="date">
                    DATE *
                  </label>
                  <input id="date" type="date" min={todayStr} className={styles.input} {...register('date')} />
                  {errors.date && <div className={styles.error}>{errors.date.message}</div>}
                </div>

                <div>
                  <label className={styles.label} htmlFor="timeSlot">
                    TIME SLOT (11AM – 11PM) *
                  </label>
                  <select id="timeSlot" className={styles.select} {...register('timeSlot')}>
                    <option value="11:30 AM">11:30 AM (Morning Espresso)</option>
                    <option value="1:30 PM">1:30 PM (Lunch &amp; Garlic Breads)</option>
                    <option value="4:30 PM">4:30 PM (Chai &amp; Malgudi Hours)</option>
                    <option value="7:30 PM">7:30 PM (Live Acoustic / Dinner)</option>
                    <option value="9:00 PM">9:00 PM (Late Night Track-Light)</option>
                  </select>
                </div>

                <div>
                  <label className={styles.label} htmlFor="guests">
                    NUMBER OF GUESTS *
                  </label>
                  <input
                    id="guests"
                    type="number"
                    min={1}
                    max={25}
                    className={styles.input}
                    {...register('guests')}
                  />
                  {errors.guests && <div className={styles.error}>{errors.guests.message}</div>}
                </div>

                <div>
                  <label className={styles.label} htmlFor="seating">
                    SEATING ZONE *
                  </label>
                  <select id="seating" className={styles.select} {...register('seating')}>
                    <option value="Malgudi Leather Booth">Malgudi Leather Booth</option>
                    <option value="Vinyl Wall Walnut Bench">Vinyl Wall Walnut Bench</option>
                    <option value="Acoustic Stage Front">Acoustic Stage Front (Green Guitar)</option>
                    <option value="Wheelchair Accessible Table">Wheelchair Accessible Table</option>
                  </select>
                </div>

                <div className={styles.fieldFull}>
                  <label className={styles.label} htmlFor="occasion">
                    OCCASION *
                  </label>
                  <select id="occasion" className={styles.select} {...register('occasion')}>
                    <option value="Casual Coffee & Vinyl">Casual Coffee &amp; Vinyl</option>
                    <option value="Birthday / Group Celebration">Birthday / Group Celebration</option>
                    <option value="Live Acoustic / Open Mic">Live Acoustic / Open Mic</option>
                    <option value="Sports Screening Table">Sports Screening Table</option>
                    <option value="100% Vegan Tasting">100% Vegan Tasting</option>
                  </select>
                </div>

                <div className={styles.fieldFull}>
                  <label className={styles.label} htmlFor="notes">
                    SONG REQUEST OR DIETARY NOTE (OPTIONAL)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    className={styles.textarea}
                    placeholder="e.g. Play Lucky Ali on the vinyl wall / Vegan cake pre-order..."
                    {...register('notes')}
                  />
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>
                CONFIRM &amp; OPEN WHATSAPP BOOKING ↗
              </button>
            </form>

            {confirmedUrl && summary && (
              <div className={styles.ticketPass} role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                  <CheckCircle2 size={18} color="#1E5641" />
                  <span>RESERVATION TICKET PREPARED FOR {summary.guestName.toUpperCase()}</span>
                </div>
                <p style={{ fontSize: '0.84rem', marginTop: '0.45rem' }}>
                  {summary.guests} guests on {summary.date} at {summary.timeSlot} ({summary.seating}).
                  If WhatsApp did not open automatically, click below:
                </p>
                <a
                  href={confirmedUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.waBtn}
                >
                  SEND TO {CAFE_INFO.phone} ON WHATSAPP <ExternalLink size={14} />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
