import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  buildReservationWhatsAppUrl,
  getLocalTodayISO,
  isWeekendDate,
} from '../utils/formatters';
import { EditorialMedia } from '../components/EditorialMedia';
import { FooterContact } from '../components/FooterContact';

const WEEKDAY_SLOTS = [
  '09:00',
  '11:00',
  '12:30',
  '14:00',
  '16:00',
  '17:30',
  '19:00',
  '20:00',
];

const WEEKEND_SLOTS = [...WEEKDAY_SLOTS, '21:00'];

export function ReservationPage() {
  const todayISO = useMemo(() => getLocalTodayISO(), []);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayISO);
  const [timeSlot, setTimeSlot] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  const [errors, setErrors] = useState({});

  const availableSlots = useMemo(
    () => (isWeekendDate(date) ? WEEKEND_SLOTS : WEEKDAY_SLOTS),
    [date]
  );

  const handleDateChange = (nextDate) => {
    setDate(nextDate);
    if (errors.date) {
      setErrors((prev) => ({ ...prev, date: '' }));
    }
    const nextSlots = isWeekendDate(nextDate) ? WEEKEND_SLOTS : WEEKDAY_SLOTS;
    if (!nextSlots.includes(timeSlot)) {
      setTimeSlot(nextSlots[nextSlots.length - 1]);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9) {
      nextErrors.phone = 'Please enter a valid WhatsApp or phone number (min. 9 digits).';
    }
    if (!date) {
      nextErrors.date = 'Please pick a reservation date.';
    } else if (date < todayISO) {
      nextErrors.date = 'Please choose today or a future date.';
    }
    if (!timeSlot) {
      nextErrors.timeSlot = 'Please select an arrival time slot.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const url = buildReservationWhatsAppUrl({
      fullName,
      phone,
      date,
      timeSlot,
      guests,
      specialRequests,
    });

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen flex flex-col"
    >
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column — Editorial Intro, Visual, Opening Hours, Instant Confirmation */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
                Table Booking
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
                Reserve Your <span className="italic text-maroon">Table</span>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Whether it is a Sunday family lunch, an intimate birthday dinner, or a relaxed
                evening with live acoustic music, let us prepare your table ahead of time.
              </p>
            </div>

            <div className="relative">
              <div
                className="pointer-events-none absolute -top-3 -left-3 right-5 bottom-5 rounded-3xl border border-gold/55"
                aria-hidden="true"
              />
              <EditorialMedia
                src={siteConfig.media.reservationHero.src}
                alt="Reserved dining table setting at Rumah Santai Mama"
                label={siteConfig.media.reservationHero.label}
                category={siteConfig.media.reservationHero.category}
                aspectRatio="4/3"
                className="relative rounded-3xl border border-espresso/10 shadow-lg"
              />
            </div>

            <div className="space-y-4 rounded-3xl border border-espresso/10 bg-surface p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
                <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
                Dining Hours
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between border-b border-espresso/8 pb-2">
                  <span className="text-muted">
                    {siteConfig.hours.weekday.label} ({siteConfig.hours.weekday.days})
                  </span>
                  <span className="font-semibold tabular-nums text-espresso">
                    {siteConfig.hours.weekday.time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">
                    {siteConfig.hours.weekend.label} ({siteConfig.hours.weekend.days})
                  </span>
                  <span className="font-semibold tabular-nums text-espresso">
                    {siteConfig.hours.weekend.time}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl bg-[#F4EDE2] p-3.5 text-xs leading-relaxed text-espresso">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <p>
                  <strong>Instant WhatsApp Confirmation:</strong> Submitting this form opens a
                  pre-filled message directly to our host desk—no deposit or account required.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — High-Craft Reservation Form (NO seating area/zone picker) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-espresso/10 bg-surface p-6 shadow-sm sm:p-10"
            >
              <div className="border-b border-espresso/10 pb-5">
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  Guest Details
                </h2>
                <p className="mt-1 text-xs text-muted">
                  All fields marked with * are required to confirm your reservation.
                </p>
              </div>

              <div className="mt-6 space-y-6">
                {/* Full Name + Phone */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="resv-full-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
                    >
                      Full Name *
                    </label>
                    <div className="relative mt-2">
                      <User
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                        aria-hidden="true"
                      />
                      <input
                        id="resv-full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                        }}
                        placeholder="e.g. Nadia Kusuma"
                        className={`w-full rounded-xl border bg-cream/60 py-3 pr-4 pl-10 text-sm text-espresso placeholder:text-muted/60 focus:bg-surface focus:outline-none ${
                          errors.fullName
                            ? 'border-maroon ring-1 ring-maroon/30'
                            : 'border-espresso/15 focus:border-maroon'
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-maroon">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="resv-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
                    >
                      Phone / WhatsApp *
                    </label>
                    <div className="relative mt-2">
                      <Phone
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                        aria-hidden="true"
                      />
                      <input
                        id="resv-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                        }}
                        placeholder="e.g. 081234567890"
                        className={`w-full rounded-xl border bg-cream/60 py-3 pr-4 pl-10 text-sm text-espresso placeholder:text-muted/60 focus:bg-surface focus:outline-none ${
                          errors.phone
                            ? 'border-maroon ring-1 ring-maroon/30'
                            : 'border-espresso/15 focus:border-maroon'
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-maroon">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Date + Guest Count Stepper */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="resv-date"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
                    >
                      Date *
                    </label>
                    <div className="relative mt-2">
                      <Calendar
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                        aria-hidden="true"
                      />
                      <input
                        id="resv-date"
                        type="date"
                        min={todayISO}
                        value={date}
                        onChange={(e) => handleDateChange(e.target.value)}
                        className={`w-full rounded-xl border bg-cream/60 py-3 pr-4 pl-10 text-sm text-espresso focus:bg-surface focus:outline-none ${
                          errors.date
                            ? 'border-maroon ring-1 ring-maroon/30'
                            : 'border-espresso/15 focus:border-maroon'
                        }`}
                      />
                    </div>
                    {errors.date && (
                      <p className="mt-1.5 text-xs font-medium text-maroon">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso">
                      Guest Count *
                    </span>
                    <div className="mt-2 flex h-[46px] items-center justify-between rounded-xl border border-espresso/15 bg-cream/60 px-3">
                      <span className="inline-flex items-center gap-2 text-sm text-muted">
                        <Users className="h-4 w-4" aria-hidden="true" />
                        <span>Guests</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          disabled={guests <= 1}
                          aria-label="Decrease guest count"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-espresso/15 bg-surface text-espresso transition-colors hover:border-maroon hover:text-maroon disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-8 text-center font-serif text-lg font-semibold tabular-nums text-espresso">
                          {guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(20, g + 1))}
                          disabled={guests >= 20}
                          aria-label="Increase guest count"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-espresso/15 bg-surface text-espresso transition-colors hover:border-maroon hover:text-maroon disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Time Slot Pills */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso">
                      Preferred Time Slot (WIB) *
                    </span>
                    <span className="text-[11px] text-muted">
                      {isWeekendDate(date) ? 'Weekend schedule' : 'Weekday schedule'}
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-5">
                    {availableSlots.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setTimeSlot(slot);
                            if (errors.timeSlot) {
                              setErrors((p) => ({ ...p, timeSlot: '' }));
                            }
                          }}
                          className={`rounded-xl border py-2.5 text-xs font-semibold tabular-nums transition-all cursor-pointer ${
                            active
                              ? 'border-maroon bg-maroon text-surface shadow-xs'
                              : 'border-espresso/12 bg-cream/60 text-espresso hover:border-maroon/40'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p className="mt-1.5 text-xs font-medium text-maroon">
                      {errors.timeSlot}
                    </p>
                  )}
                </div>

                {/* Special Requests */}
                <div>
                  <label
                    htmlFor="resv-requests"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="resv-requests"
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Birthday arrangement, baby high-chair, dietary notes..."
                    className="mt-2 w-full resize-none rounded-xl border border-espresso/15 bg-cream/60 px-4 py-3 text-sm text-espresso placeholder:text-muted/60 focus:border-maroon focus:bg-surface focus:outline-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.99 }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-6 py-4 text-sm font-semibold text-surface shadow-sm transition-colors hover:bg-maroon-dark cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Confirm Reservation via WhatsApp
                </motion.button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <FooterContact compact />
    </motion.div>
  );
}
