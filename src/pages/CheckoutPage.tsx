import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Info, Lock, ShieldCheck } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD_INR, useStore } from '../context/StoreContext';
import { formatInr } from '../data/products';
import { OrderRecord } from '../types';

const INDIAN_STATES = [
  'Karnataka',
  'Maharashtra',
  'Delhi',
  'Tamil Nadu',
  'Telangana',
  'Kerala',
  'Gujarat',
  'West Bengal',
  'Rajasthan',
  'Uttar Pradesh',
  'Goa',
  'Haryana',
  'Punjab',
  'Odisha',
  'Assam',
];

type DeliveryMethod = 'standard' | 'express' | 'pickup';
type SimulatedPaymentMethod = 'sim-upi' | 'sim-card' | 'sim-cod';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotalInr,
    giftNote,
    profile,
    placeOrder,
  } = useStore();

  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [line1, setLine1] = useState(profile.address.line1);
  const [line2, setLine2] = useState(profile.address.line2);
  const [city, setCity] = useState(profile.address.city);
  const [stateName, setStateName] = useState(profile.address.state || 'Karnataka');
  const [pinCode, setPinCode] = useState(profile.address.pinCode);

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');
  const [paymentSimMethod, setPaymentSimMethod] =
    useState<SimulatedPaymentMethod>('sim-upi');
  const [simUpiHandle, setSimUpiHandle] = useState('guest@simulated-upi');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const standardShippingCost =
    cartSubtotalInr >= FREE_SHIPPING_THRESHOLD_INR ? 0 : 150;
  const shippingInr =
    deliveryMethod === 'pickup'
      ? 0
      : deliveryMethod === 'express'
        ? 350
        : standardShippingCost;

  const discountInr =
    appliedPromo === 'SABLE10' ? Math.round(cartSubtotalInr * 0.1) : 0;
  const finalTotalInr = Math.max(0, cartSubtotalInr - discountInr + shippingInr);
  const taxIncludedInr = Math.round(
    (cartSubtotalInr - discountInr) - (cartSubtotalInr - discountInr) / 1.05
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'SABLE10') {
      setAppliedPromo('SABLE10');
      setPromoFeedback('Privilege code SABLE10 applied (10% off offerings).');
    } else {
      setAppliedPromo(null);
      setPromoFeedback('Code not recognized. Try SABLE10 for a 10% welcome privilege.');
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Valid email address is required.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit Indian phone number.';
    }
    if (deliveryMethod !== 'pickup') {
      if (!line1.trim()) nextErrors.line1 = 'Street address is required.';
      if (!city.trim()) nextErrors.city = 'City is required.';
      if (!/^\d{6}$/.test(pinCode.trim())) {
        nextErrors.pinCode = 'Enter a valid 6-digit PIN code.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceSimulatedOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || cart.length === 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const deliveryLabel =
        deliveryMethod === 'pickup'
          ? 'Indiranagar Tasting Room Pickup (Bengaluru)'
          : deliveryMethod === 'express'
            ? 'Express Air Courier (1–2 Business Days)'
            : 'Standard Insured Courier (3–5 Business Days)';

      const paymentLabel =
        paymentSimMethod === 'sim-upi'
          ? `Simulated UPI Preview (${simUpiHandle || 'demo@upi'}) — No Real Charge`
          : paymentSimMethod === 'sim-card'
            ? 'Simulated Card Authorization Preview — No Real Charge'
            : 'Cash on Delivery Preview — Simulated Order';

      const orderRecord: OrderRecord = {
        orderNumber: `SBL-2026-${randomNum}`,
        placedAt: new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        status: 'Roasting Scheduled (Simulated)',
        items: [...cart],
        subtotalInr: cartSubtotalInr,
        discountInr,
        discountCode: appliedPromo ?? undefined,
        shippingInr,
        taxIncludedInr,
        totalInr: finalTotalInr,
        deliveryMethodLabel: deliveryLabel,
        paymentSimulationMethod: paymentLabel,
        giftNote: giftNote.trim() || undefined,
        shippingDetails: {
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          line1:
            deliveryMethod === 'pickup'
              ? 'No. 42, 12th Main Road, Indiranagar (Tasting Room Pickup)'
              : line1.trim(),
          line2: deliveryMethod === 'pickup' ? undefined : line2.trim() || undefined,
          city: deliveryMethod === 'pickup' ? 'Bengaluru' : city.trim(),
          state: deliveryMethod === 'pickup' ? 'Karnataka' : stateName,
          pinCode: deliveryMethod === 'pickup' ? '560038' : pinCode.trim(),
        },
      };

      placeOrder(orderRecord);
      setConfirmedOrder(orderRecord);
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 650);
  };

  // ORDER CONFIRMATION RECEIPT VIEW
  if (confirmedOrder) {
    return (
      <div className="min-h-screen bg-[#171513] pb-28 pt-32 text-[#E8DFD1] sm:pt-40">
        <div className="mx-auto max-w-3xl px-6 sm:px-10">
          <div className="border border-[#C0A27E]/30 bg-[#1B1815] p-8 sm:p-12">
            <div className="flex items-center gap-3 text-[#C0A27E]">
              <Check className="h-5 w-5" strokeWidth={1.5} />
              <span className="label-kicker text-[10px]">
                Simulated Order Confirmed
              </span>
            </div>

            <h1 className="font-editorial mt-5 text-4xl font-light text-[#E8DFD1] sm:text-5xl">
              Thank you, {confirmedOrder.shippingDetails.fullName.split(' ')[0]}.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#E8DFD1]/68">
              Your simulated order{' '}
              <strong className="font-normal text-[#C0A27E] tabular-nums">
                {confirmedOrder.orderNumber}
              </strong>{' '}
              has been recorded locally in your Account Archive. No real payment
              was processed or charged.
            </p>

            {/* Clear Simulation Banner */}
            <div className="mt-6 flex items-start gap-3 border border-[#C0A27E]/25 bg-[#171513] p-4 text-xs leading-relaxed text-[#E8DFD1]/65">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C0A27E]" strokeWidth={1.4} />
              <span>
                Frontend checkout preview only. Payment status:{' '}
                <strong className="font-normal text-[#E8DFD1]">
                  {confirmedOrder.paymentSimulationMethod}
                </strong>
                .
              </span>
            </div>

            {/* Summary Breakdown */}
            <div className="mt-9 border-t border-[#E8DFD1]/10 pt-7">
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Dispatch Dossier
              </p>
              <div className="mt-4 grid gap-6 text-xs sm:grid-cols-2">
                <div>
                  <p className="text-[#E8DFD1]/45">Recipient &amp; Address</p>
                  <p className="mt-1.5 leading-relaxed text-[#E8DFD1]/85">
                    {confirmedOrder.shippingDetails.fullName}
                    <br />
                    {confirmedOrder.shippingDetails.line1}
                    {confirmedOrder.shippingDetails.line2 && (
                      <>
                        <br />
                        {confirmedOrder.shippingDetails.line2}
                      </>
                    )}
                    <br />
                    {confirmedOrder.shippingDetails.city},{' '}
                    {confirmedOrder.shippingDetails.state}{' '}
                    {confirmedOrder.shippingDetails.pinCode}
                  </p>
                </div>
                <div>
                  <p className="text-[#E8DFD1]/45">Courier &amp; Timestamp</p>
                  <p className="mt-1.5 leading-relaxed text-[#E8DFD1]/85">
                    {confirmedOrder.deliveryMethodLabel}
                    <br />
                    Placed: {confirmedOrder.placedAt}
                    <br />
                    Contact: {confirmedOrder.shippingDetails.email}
                  </p>
                </div>
              </div>

              {confirmedOrder.giftNote && (
                <div className="mt-5 border-l border-[#C0A27E]/45 pl-4 text-xs italic text-[#E8DFD1]/70">
                  Enclosure note: “{confirmedOrder.giftNote}”
                </div>
              )}
            </div>

            {/* Line Items */}
            <div className="mt-8 divide-y divide-[#E8DFD1]/10 border-y border-[#E8DFD1]/10">
              {confirmedOrder.items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 py-4 text-xs"
                >
                  <div>
                    <p className="font-editorial text-lg text-[#E8DFD1]">
                      {item.name} × {item.quantity}
                    </p>
                    <p className="text-[#E8DFD1]/50">
                      {item.sizeLabel} · {item.grind}
                    </p>
                  </div>
                  <p className="tabular-nums text-[#E8DFD1]">
                    {formatInr(item.unitPriceInr * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-2 text-xs">
              <div className="flex justify-between text-[#E8DFD1]/60">
                <span>Subtotal</span>
                <span className="tabular-nums">
                  {formatInr(confirmedOrder.subtotalInr)}
                </span>
              </div>
              {confirmedOrder.discountInr > 0 && (
                <div className="flex justify-between text-[#C0A27E]">
                  <span>Privilege ({confirmedOrder.discountCode})</span>
                  <span className="tabular-nums">
                    -{formatInr(confirmedOrder.discountInr)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#E8DFD1]/60">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {confirmedOrder.shippingInr === 0
                    ? 'Complimentary'
                    : formatInr(confirmedOrder.shippingInr)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E8DFD1]/10 pt-4 text-base text-[#E8DFD1]">
                <span className="font-editorial text-xl">Total (Simulated)</span>
                <span className="font-editorial text-2xl tabular-nums">
                  {formatInr(confirmedOrder.totalInr)}
                </span>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/account"
                className="bg-[#E8DFD1] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
              >
                View Order Archive
              </Link>
              <Link
                to="/shop"
                className="border border-[#E8DFD1]/20 px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1] transition-colors hover:border-[#C0A27E] hover:text-[#C0A27E]"
              >
                Continue Exploring
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EMPTY CART GUARD
  if (cart.length === 0) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-[#171513] px-6 pt-28 text-center text-[#E8DFD1]">
        <p className="label-kicker text-[10px] text-[#C0A27E]">Checkout</p>
        <h1 className="font-editorial mt-4 text-4xl font-light sm:text-5xl">
          Your shopping bag is empty.
        </h1>
        <p className="mt-3 max-w-sm text-sm text-[#E8DFD1]/55">
          Select a single-origin harvest or vessel before proceeding to
          checkout.
        </p>
        <Link
          to="/shop"
          className="mt-8 bg-[#E8DFD1] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
        >
          Return to Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#171513] pb-28 pt-28 text-[#E8DFD1] sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1]/55 transition-colors hover:text-[#C0A27E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.3} />
          Return to Shopping Bag
        </Link>

        <div className="mt-8 border-b border-[#E8DFD1]/10 pb-8">
          <p className="label-kicker text-[10px] text-[#C0A27E]">
            SABLE Roastery Dispatch
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-light sm:text-6xl">
            Checkout
          </h1>
        </div>

        <form
          onSubmit={handlePlaceSimulatedOrder}
          noValidate
          className="mt-12 grid gap-14 lg:grid-cols-12"
        >
          {/* Left Form Columns */}
          <div className="space-y-12 lg:col-span-7">
            {/* 1. Contact */}
            <section>
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                01 · Contact Information
              </p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs text-[#E8DFD1]/65"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Rao"
                    className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2.5 text-sm text-[#E8DFD1] placeholder:text-[#E8DFD1]/25 focus:border-[#C0A27E] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#C0A27E]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs text-[#E8DFD1]/65"
                  >
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@example.in"
                    className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2.5 text-sm text-[#E8DFD1] placeholder:text-[#E8DFD1]/25 focus:border-[#C0A27E] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#C0A27E]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs text-[#E8DFD1]/65"
                  >
                    Mobile Number (India)
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98450 00000"
                    className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2.5 text-sm text-[#E8DFD1] placeholder:text-[#E8DFD1]/25 focus:border-[#C0A27E] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#C0A27E]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* 2. Delivery Method */}
            <section className="border-t border-[#E8DFD1]/10 pt-10">
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                02 · Dispatch &amp; Delivery
              </p>
              <div className="mt-6 space-y-3">
                {[
                  {
                    id: 'standard' as const,
                    title: 'Standard Insured Courier',
                    desc: '3–5 business days across India · Aroma-sealed dispatch',
                    priceLabel:
                      standardShippingCost === 0
                        ? 'Complimentary'
                        : formatInr(standardShippingCost),
                  },
                  {
                    id: 'express' as const,
                    title: 'Express Air Dispatch',
                    desc: '1–2 business days to major Indian metros',
                    priceLabel: formatInr(350),
                  },
                  {
                    id: 'pickup' as const,
                    title: 'Indiranagar Tasting Room Pickup',
                    desc: 'Collect at No. 42, 12th Main Road, Bengaluru · Ready within 24 hours',
                    priceLabel: 'Complimentary',
                  },
                ].map((opt) => {
                  const active = deliveryMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-center justify-between gap-4 border p-4 transition-colors ${
                        active
                          ? 'border-[#C0A27E] bg-[#C0A27E]/10'
                          : 'border-[#E8DFD1]/12 hover:border-[#E8DFD1]/30'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          checked={active}
                          onChange={() => setDeliveryMethod(opt.id)}
                          className="mt-1 accent-[#C0A27E]"
                        />
                        <div>
                          <p className="text-sm text-[#E8DFD1]">{opt.title}</p>
                          <p className="mt-0.5 text-xs text-[#E8DFD1]/50">
                            {opt.desc}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-xs tabular-nums text-[#C0A27E]">
                        {opt.priceLabel}
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Shipping Address Fields (when not pickup) */}
              {deliveryMethod !== 'pickup' && (
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-line1"
                      className="block text-xs text-[#E8DFD1]/65"
                    >
                      Street Address &amp; House / Flat Number
                    </label>
                    <input
                      id="checkout-line1"
                      type="text"
                      value={line1}
                      onChange={(e) => setLine1(e.target.value)}
                      placeholder="14, Palm Grove Lane, Defence Colony"
                      className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2.5 text-sm text-[#E8DFD1] placeholder:text-[#E8DFD1]/25 focus:border-[#C0A27E] focus:outline-none"
                    />
                    {errors.line1 && (
                      <p className="mt-1.5 text-xs text-[#C0A27E]">
                        {errors.line1}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-line2"
                      className="block text-xs text-[#E8DFD1]/65"
                    >
                      Apartment, Floor, or Landmark (Optional)
                    </label>
                    <input
                      id="checkout-line2"
                      type="text"
                      value={line2}
                      onChange={(e) => setLine2(e.target.value)}
                      placeholder="Near 100 Feet Road"
                      className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2.5 text-sm text-[#E8DFD1] placeholder:text-[#E8DFD1]/25 focus:border-[#C0A27E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-xs text-[#E8DFD1]/65"
                    >
                      City
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Bengaluru"
                      className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2.5 text-sm text-[#E8DFD1] placeholder:text-[#E8DFD1]/25 focus:border-[#C0A27E] focus:outline-none"
                    />
                    {errors.city && (
                      <p className="mt-1.5 text-xs text-[#C0A27E]">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-state"
                      className="block text-xs text-[#E8DFD1]/65"
                    >
                      State
                    </label>
                    <select
                      id="checkout-state"
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-[#171513] py-2.5 text-sm text-[#E8DFD1] focus:border-[#C0A27E] focus:outline-none"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-pin"
                      className="block text-xs text-[#E8DFD1]/65"
                    >
                      6-Digit PIN Code
                    </label>
                    <input
                      id="checkout-pin"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="560038"
                      className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2.5 text-sm tabular-nums text-[#E8DFD1] placeholder:text-[#E8DFD1]/25 focus:border-[#C0A27E] focus:outline-none"
                    />
                    {errors.pinCode && (
                      <p className="mt-1.5 text-xs text-[#C0A27E]">
                        {errors.pinCode}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* 3. SIMULATED PAYMENT SECTION (EXPLICITLY SEPARATED FROM REAL PAYMENT) */}
            <section className="border-t border-[#E8DFD1]/10 pt-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="label-kicker text-[10px] text-[#C0A27E]">
                  03 · Payment Preview (Simulated)
                </p>
                <span className="border border-[#C0A27E]/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-[#C0A27E]">
                  Demo Mode · No Real Charge
                </span>
              </div>

              <div className="mt-5 flex items-start gap-3.5 border border-[#C0A27E]/25 bg-[#1D1915] p-4 text-xs leading-relaxed text-[#E8DFD1]/70">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C0A27E]"
                  strokeWidth={1.4}
                />
                <p>
                  <strong className="font-medium text-[#E8DFD1]">
                    Simulated Payment Environment:
                  </strong>{' '}
                  This storefront is a complete frontend demonstration with no
                  live payment gateway attached. Do not enter real credit card
                  or banking credentials. Completing checkout generates a local
                  simulated order receipt stored in your browser.
                </p>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    id: 'sim-upi' as const,
                    title: 'Simulated UPI Payment',
                    desc: 'Preview instant UPI confirmation without connecting to a bank.',
                  },
                  {
                    id: 'sim-card' as const,
                    title: 'Simulated Card Authorization',
                    desc: 'Uses a pre-filled synthetic test token (•••• 4242) — no real card input required.',
                  },
                  {
                    id: 'sim-cod' as const,
                    title: 'Pay on Delivery (Preview)',
                    desc: 'Simulate settling in cash or UPI upon courier handover.',
                  },
                ].map((method) => {
                  const active = paymentSimMethod === method.id;
                  return (
                    <div
                      key={method.id}
                      className={`border p-4 transition-colors ${
                        active
                          ? 'border-[#C0A27E] bg-[#C0A27E]/10'
                          : 'border-[#E8DFD1]/12'
                      }`}
                    >
                      <label className="flex cursor-pointer items-start gap-3.5">
                        <input
                          type="radio"
                          name="paymentSimMethod"
                          checked={active}
                          onChange={() => setPaymentSimMethod(method.id)}
                          className="mt-1 accent-[#C0A27E]"
                        />
                        <div>
                          <p className="text-sm text-[#E8DFD1]">
                            {method.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#E8DFD1]/50">
                            {method.desc}
                          </p>
                        </div>
                      </label>

                      {active && method.id === 'sim-upi' && (
                        <div className="mt-4 pl-7">
                          <label
                            htmlFor="sim-upi-id"
                            className="block text-[11px] text-[#E8DFD1]/55"
                          >
                            Test UPI Handle (Simulated)
                          </label>
                          <input
                            id="sim-upi-id"
                            type="text"
                            value={simUpiHandle}
                            onChange={(e) => setSimUpiHandle(e.target.value)}
                            className="mt-1.5 w-full max-w-xs border-b border-[#E8DFD1]/20 bg-transparent py-1.5 text-xs text-[#E8DFD1] focus:border-[#C0A27E] focus:outline-none"
                          />
                        </div>
                      )}

                      {active && method.id === 'sim-card' && (
                        <div className="mt-3 pl-7 text-[11px] text-[#C0A27E]">
                          Synthetic Test Token Ready: VISA TEST •••• 4242 · Exp 12/29
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right: Sticky Order Summary */}
          <aside className="lg:col-span-5">
            <div className="border border-[#E8DFD1]/10 bg-[#1B1815] p-8 lg:sticky lg:top-28">
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Order Summary
              </p>

              <div className="mt-6 max-h-80 space-y-4 overflow-y-auto border-b border-[#E8DFD1]/10 pb-6 pr-1">
                {cart.map((item) => (
                  <div key={item.key} className="flex items-center gap-4">
                    <div className="sable-media-frame h-16 w-14 shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-editorial truncate text-lg text-[#E8DFD1]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#E8DFD1]/50">
                        {item.sizeLabel} · {item.grind} × {item.quantity}
                      </p>
                    </div>
                    <p className="text-xs tabular-nums text-[#E8DFD1]">
                      {formatInr(item.unitPriceInr * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Privilege Code */}
              <div className="border-b border-[#E8DFD1]/10 py-5">
                <div className="flex items-center gap-3">
                  <label htmlFor="promo-code" className="sr-only">
                    Privilege or discount code
                  </label>
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleApplyPromo(e);
                      }
                    }}
                    placeholder="Privilege code (try SABLE10)"
                    className="flex-1 border-b border-[#E8DFD1]/20 bg-transparent py-2 text-xs uppercase tracking-[0.14em] text-[#E8DFD1] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#E8DFD1]/35 focus:border-[#C0A27E] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="border border-[#E8DFD1]/20 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#E8DFD1] transition-colors hover:border-[#C0A27E] hover:text-[#C0A27E]"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p className="mt-2 text-[11px] text-[#C0A27E]">
                    {promoFeedback}
                  </p>
                )}
              </div>

              {/* Totals */}
              <dl className="mt-5 space-y-3 border-b border-[#E8DFD1]/10 pb-5 text-xs">
                <div className="flex justify-between text-[#E8DFD1]/70">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">{formatInr(cartSubtotalInr)}</dd>
                </div>
                {discountInr > 0 && (
                  <div className="flex justify-between text-[#C0A27E]">
                    <dt>Privilege ({appliedPromo})</dt>
                    <dd className="tabular-nums">-{formatInr(discountInr)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-[#E8DFD1]/70">
                  <dt>Dispatch</dt>
                  <dd className="tabular-nums">
                    {shippingInr === 0 ? 'Complimentary' : formatInr(shippingInr)}
                  </dd>
                </div>
                <div className="flex justify-between text-[#E8DFD1]/45">
                  <dt>Included GST (5%)</dt>
                  <dd className="tabular-nums">{formatInr(taxIncludedInr)}</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="label-kicker text-[10px] text-[#E8DFD1]/65">
                  Total (INR)
                </span>
                <span className="font-editorial text-3xl tabular-nums text-[#E8DFD1]">
                  {formatInr(finalTotalInr)}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-7 flex w-full items-center justify-center gap-2.5 bg-[#E8DFD1] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#171513] transition-colors hover:bg-[#C0A27E] disabled:opacity-60"
              >
                <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
                {submitting
                  ? 'Recording Simulated Order...'
                  : `Place Simulated Order — ${formatInr(finalTotalInr)}`}
              </button>
              <p className="mt-3 text-center text-[11px] text-[#E8DFD1]/40">
                No real financial transaction occurs. Order saved locally.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
};
