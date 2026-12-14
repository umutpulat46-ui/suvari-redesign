'use client';

import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Phone, Scissors } from 'lucide-react';
import type { AppointmentConfirmation, StoreLocation } from '@/types/store';

export function StoresClient({ stores }: { stores: StoreLocation[] }) {
  const cities = useMemo(
    () => ['Tümü', ...Array.from(new Set(stores.map((s) => s.city)))],
    [stores]
  );

  const [activeCity, setActiveCity] = useState('Tümü');
  const [storeId, setStoreId] = useState(stores[0]?.id || '');
  const [service, setService] = useState('Damatlık & Smokin Özel Prova');
  const [date, setDate] = useState('2026-12-19');
  const [time, setTime] = useState('14:30');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<AppointmentConfirmation | null>(null);

  const visibleStores = useMemo(() => {
    if (activeCity === 'Tümü') return stores;
    return stores.filter((s) => s.city === activeCity);
  }, [activeCity, stores]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          storeId,
          service,
          date,
          time,
          fullName,
          phone,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Randevu oluşturulamadı.');
      } else {
        setConfirmation(data);
      }
    } catch {
      setError('Bağlantı hatası oluştu, lütfen tekrar deneyiniz.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-16">
      {/* City Filter + Store Grid */}
      <div>
        <div className="flex flex-wrap gap-2">
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setActiveCity(city)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors ${
                activeCity === city
                  ? 'bg-[#141311] text-[#F7F5F0]'
                  : 'border border-[#D8D3C7] bg-white text-[#4A4741] hover:border-[#141311]'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleStores.map((st) => (
            <article
              key={st.id}
              className="flex flex-col justify-between border border-[#E4E0D6] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#8C6239]">
                  <span>
                    {st.city} · {st.district}
                  </span>
                  {st.isFlagship && (
                    <span className="border border-[#8C6239]/40 px-2 py-0.5">
                      Flagship
                    </span>
                  )}
                </div>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#141311]">
                  {st.name}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4741]">
                  {st.address}
                </p>

                <div className="mt-4 space-y-1.5 text-xs text-[#4A4741]">
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#7A756D]" />
                    <span>{st.hours}</span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Phone className="h-3.5 w-3.5 text-[#7A756D]" />
                    <span>{st.phone}</span>
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {st.services.map((srv) => (
                    <span
                      key={srv}
                      className="bg-[#EFECE4] px-2 py-1 text-[10px] text-[#4A4741]"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStoreId(st.id);
                  document.getElementById('randevu')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-6 w-full border border-[#141311] py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#141311] hover:bg-[#141311] hover:text-[#F7F5F0] transition-colors"
              >
                Bu Mağazadan Randevu Al
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Appointment Booking Section */}
      <section
        id="randevu"
        className="grid grid-cols-1 border border-[#E4E0D6] bg-white lg:grid-cols-12"
      >
        <div className="bg-[#141311] p-8 text-[#F7F5F0] sm:p-12 lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#C7B8A1]">
              <Scissors className="h-4 w-4" />
              <span>Ücretsiz Mağaza Hizmeti</span>
            </div>
            <h2 className="font-serif text-3xl font-medium sm:text-4xl">
              Özel Terzi &amp; Damatlık Prova Randevusu
            </h2>
            <p className="text-sm leading-relaxed text-[#A9A297]">
              Düğün öncesi damatlık seçimi, Drop 6 / Drop 4 kalıp denemesi veya online
              aldığınız ürünlerin ücretsiz paça ve bel tadilatı için mağaza stil
              danışmanınızla birebir randevu oluşturun.
            </p>
          </div>

          <div className="mt-8 space-y-3 border-t border-[#2A2824] pt-6 text-xs text-[#C7B8A1]">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Türkiye genelinde 180+ mağaza ağı</span>
            </p>
            <p className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Aynı gün hızlı tadilat imkanı (Seçili Flagship mağazalarda)</span>
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-12 lg:col-span-7">
          {confirmation ? (
            <div className="space-y-5 border border-[#2B5B44]/40 bg-[#2B5B44]/5 p-6">
              <div className="flex items-center gap-3 text-[#2B5B44]">
                <CheckCircle2 className="h-6 w-6" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em]">
                    Randevunuz Onaylandı
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#141311]">
                    Rezervasyon Kodu: {confirmation.reservationCode}
                  </h3>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 border-t border-[#E4E0D6] pt-4 text-xs sm:grid-cols-2">
                <div>
                  <span className="text-[#7A756D]">Mağaza</span>
                  <p className="font-medium text-[#141311]">{confirmation.storeName}</p>
                </div>
                <div>
                  <span className="text-[#7A756D]">Hizmet</span>
                  <p className="font-medium text-[#141311]">{confirmation.service}</p>
                </div>
                <div>
                  <span className="text-[#7A756D]">Tarih &amp; Saat</span>
                  <p className="font-medium text-[#141311] tabular-nums">
                    {confirmation.date} · {confirmation.time}
                  </p>
                </div>
                <div>
                  <span className="text-[#7A756D]">Danışan</span>
                  <p className="font-medium text-[#141311]">{confirmation.fullName}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="border border-[#141311] px-5 py-2.5 text-xs uppercase tracking-[0.16em] hover:bg-[#141311] hover:text-white transition-colors"
              >
                Yeni Randevu Oluştur
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5 text-xs">
                  <span className="uppercase tracking-[0.14em] text-[#7A756D]">
                    Mağaza Seçimi
                  </span>
                  <select
                    value={storeId}
                    onChange={(e) => setStoreId(e.target.value)}
                    className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                  >
                    {stores.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.city} — {s.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5 text-xs">
                  <span className="uppercase tracking-[0.14em] text-[#7A756D]">
                    Hizmet Türü
                  </span>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                  >
                    <option>Damatlık &amp; Smokin Özel Prova</option>
                    <option>Ücretsiz Paça &amp; Bel Tadilatı</option>
                    <option>Yönetici Gardırop Stil Danışmanlığı</option>
                    <option>Mağazadan Teslim &amp; Kalıp Kontrolü</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5 text-xs">
                  <span className="uppercase tracking-[0.14em] text-[#7A756D]">Tarih</span>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5 text-xs">
                  <span className="uppercase tracking-[0.14em] text-[#7A756D]">Saat</span>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                  >
                    <option>11:00</option>
                    <option>13:00</option>
                    <option>14:30</option>
                    <option>16:30</option>
                    <option>18:30</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5 text-xs">
                  <span className="uppercase tracking-[0.14em] text-[#7A756D]">
                    Ad Soyad
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Örn. Emre Karahan"
                    className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5 text-xs">
                  <span className="uppercase tracking-[0.14em] text-[#7A756D]">
                    Telefon
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1.5 text-xs">
                <span className="uppercase tracking-[0.14em] text-[#7A756D]">
                  Terzi Notu (Opsiyonel)
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Düğün tarihi, ilgilendiğiniz takım veya beden bilgisi..."
                  className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                />
              </label>

              {error && <p className="text-xs text-[#9E342B]">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#141311] py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F7F5F0] hover:bg-[#162133] transition-colors disabled:opacity-60"
              >
                {submitting ? 'Randevu Oluşturuluyor...' : 'Ücretsiz Randevu Onayla'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
