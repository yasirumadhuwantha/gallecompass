import React, { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Clock,
  Cloud,
  CloudRain,
  CloudSun,
  Droplets,
  PhoneCall,
  Shirt,
  Sun,
  Wallet,
  Wind,
  Car,
} from 'lucide-react';
import { Reveal } from './Reveal';

type CurrencyCode = 'USD' | 'LKR' | 'EUR';

// Approximate reference rates for quick visitor budgeting
const RATES_TO_LKR: Record<CurrencyCode, number> = {
  LKR: 1,
  USD: 300,
  EUR: 325,
};

interface WeatherState {
  temp: number;
  humidity: number;
  wind: number;
  code: number;
  isLive: boolean;
}

function getWeatherInfo(code: number): { label: string; icon: React.ReactNode } {
  if (code === 0) {
    return {
      label: 'Clear & Sunny',
      icon: <Sun className="w-7 h-7 text-accent" aria-hidden="true" />,
    };
  }
  if (code <= 2) {
    return {
      label: 'Partly Cloudy',
      icon: <CloudSun className="w-7 h-7 text-accent" aria-hidden="true" />,
    };
  }
  if (code === 3) {
    return {
      label: 'Overcast',
      icon: <Cloud className="w-7 h-7 text-primary" aria-hidden="true" />,
    };
  }
  if (code >= 51) {
    return {
      label: 'Tropical Showers',
      icon: <CloudRain className="w-7 h-7 text-primary" aria-hidden="true" />,
    };
  }
  return {
    label: 'Coastal Breeze',
    icon: <CloudSun className="w-7 h-7 text-accent" aria-hidden="true" />,
  };
}

function formatGalleTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Colombo',
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export const VisitorEssentials: React.FC = () => {
  const [weather, setWeather] = useState<WeatherState>({
    temp: 29,
    humidity: 76,
    wind: 14,
    code: 1,
    isLive: false,
  });
  const [localTime, setLocalTime] = useState<string>(() => formatGalleTime());
  const [amount, setAmount] = useState<string>('1500');
  const [currency, setCurrency] = useState<CurrencyCode>('LKR');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(formatGalleTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=6.0329&longitude=80.2168&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Asia%2FColombo',
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('weather failed'))))
      .then((data) => {
        if (cancelled || !data?.current) return;
        setWeather({
          temp: Math.round(data.current.temperature_2m),
          humidity: Math.round(data.current.relative_humidity_2m),
          wind: Math.round(data.current.wind_speed_10m),
          code: Number(data.current.weather_code ?? 1),
          isLive: true,
        });
      })
      .catch(() => {
        // Silently keep realistic Galle coastal baseline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const numericAmount = Math.max(0, parseFloat(amount) || 0);
  const amountInLkr = numericAmount * RATES_TO_LKR[currency];
  const convertedUsd = amountInLkr / RATES_TO_LKR.USD;
  const convertedEur = amountInLkr / RATES_TO_LKR.EUR;

  const weatherMeta = getWeatherInfo(weather.code);

  const presets: { label: string; value: string; code: CurrencyCode }[] = [
    { label: 'Museum', value: '1500', code: 'LKR' },
    { label: 'Dinner', value: '5000', code: 'LKR' },
    { label: 'Boutique Stay', value: '150', code: 'USD' },
  ];

  return (
    <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-section">
      <Reveal variant="fade-up">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-md">
          <div>
            <span className="font-label text-[11px] uppercase tracking-[0.18em] text-primary block mb-1">
              Plan Smarter
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Local Essentials &amp; Live Conditions
            </h2>
          </div>
          <span className="font-label text-label-sm text-on-surface-variant">
            Weather, currency budgeting &amp; practical tips for Galle
          </span>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Live Weather + Best Time to Visit */}
        <Reveal variant="fade-up" delay={80} className="lg:col-span-6 h-full">
          <div className="h-full rounded-xl bg-surface-card border border-outline-variant p-gutter-lg flex flex-col justify-between gap-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-container border border-primary/25">
                  {weatherMeta.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-headline font-semibold text-[32px] leading-none text-on-surface tabular-nums">
                      {weather.temp}°C
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-[10.5px] font-medium">
                      {weather.isLive ? 'Live' : 'Typical'}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant mt-1">
                    {weatherMeta.label} · Galle, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant font-label text-[12px] text-on-surface-variant tabular-nums">
                <Clock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>{localTime} IST</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant flex items-center gap-2.5">
                <Droplets className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <div>
                  <span className="font-label text-[11px] text-on-surface-variant block">
                    Humidity
                  </span>
                  <span className="font-label text-[14px] font-semibold text-on-surface tabular-nums">
                    {weather.humidity}%
                  </span>
                </div>
              </div>
              <div className="px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant flex items-center gap-2.5">
                <Wind className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <div>
                  <span className="font-label text-[11px] text-on-surface-variant block">
                    Sea Breeze
                  </span>
                  <span className="font-label text-[14px] font-semibold text-on-surface tabular-nums">
                    {weather.wind} km/h
                  </span>
                </div>
              </div>
            </div>

            {/* Best Time to Visit */}
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-label text-[11px] uppercase tracking-[0.12em] text-on-surface-variant block mb-2.5">
                Best Time to Visit
              </span>
              <div className="grid grid-cols-3 gap-2">
                <div className="p-2.5 rounded-lg bg-primary-container border border-primary/30">
                  <span className="font-label text-[12px] font-semibold text-on-primary-container block">
                    Dec – Apr
                  </span>
                  <span className="font-body text-[11px] text-on-primary-container/85">
                    Peak · Sunny seas
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant">
                  <span className="font-label text-[12px] font-semibold text-on-surface block">
                    May – Aug
                  </span>
                  <span className="font-body text-[11px] text-on-surface-variant">
                    Warm · Fewer crowds
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant">
                  <span className="font-label text-[12px] font-semibold text-on-surface block">
                    Sep – Nov
                  </span>
                  <span className="font-body text-[11px] text-on-surface-variant">
                    Lush · Short rains
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Quick Currency Converter */}
        <Reveal variant="fade-up" delay={180} className="lg:col-span-6 h-full">
          <div className="h-full rounded-xl bg-surface-card border border-outline-variant p-gutter-lg flex flex-col justify-between gap-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-headline font-semibold text-[20px] text-on-surface flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-primary" aria-hidden="true" />
                  <span>Quick Currency Helper</span>
                </h3>
                <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
                  Estimate Fort tickets, meals, and stays in your currency.
                </p>
              </div>
              <ArrowLeftRight className="w-4 h-4 text-on-surface-variant shrink-0 mt-1" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-7">
                <label
                  htmlFor="currency-amount"
                  className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant block mb-1"
                >
                  Amount
                </label>
                <input
                  id="currency-amount"
                  type="number"
                  min="0"
                  step="any"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-lg bg-surface text-on-surface border border-outline-variant font-label text-[15px] font-medium tabular-nums focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
                />
              </div>
              <div className="col-span-5">
                <label
                  htmlFor="currency-code"
                  className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant block mb-1"
                >
                  Currency
                </label>
                <select
                  id="currency-code"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="w-full min-h-[44px] px-3 rounded-lg bg-surface text-on-surface border border-outline-variant font-label text-[14px] font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
                >
                  <option value="LKR">LKR (Rs)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                </select>
              </div>
            </div>

            {/* Converted Totals */}
            <div className="grid grid-cols-3 gap-2">
              <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant">
                <span className="font-label text-[11px] text-on-surface-variant block">
                  Sri Lankan Rupee
                </span>
                <span className="font-label text-[15px] font-semibold text-on-surface tabular-nums">
                  Rs {Math.round(amountInLkr).toLocaleString()}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant">
                <span className="font-label text-[11px] text-on-surface-variant block">
                  US Dollar
                </span>
                <span className="font-label text-[15px] font-semibold text-primary tabular-nums">
                  ${convertedUsd.toFixed(2)}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant">
                <span className="font-label text-[11px] text-on-surface-variant block">
                  Euro
                </span>
                <span className="font-label text-[15px] font-semibold text-on-surface tabular-nums">
                  €{convertedEur.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {presets.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setAmount(p.value);
                      setCurrency(p.code);
                    }}
                    className="btn-smooth px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant hover:border-primary/45 hover:text-primary font-label text-[11.5px] text-on-surface-variant cursor-pointer"
                  >
                    {p.label} ({p.code === 'USD' ? `$${p.value}` : `Rs ${p.value}`})
                  </button>
                ))}
              </div>
              <span className="font-body text-[10.5px] text-on-surface-variant">
                Approx. guide rates
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Compact Practical Tips Row */}
      <Reveal variant="fade-up" delay={240}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md mt-gutter-md">
          <div className="p-4 rounded-lg bg-surface-card border border-outline-variant flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary-container text-primary shrink-0">
              <Car className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-label text-[13.5px] font-semibold text-on-surface">
                Tuk-Tuk &amp; Getting Around
              </h3>
              <p className="font-body text-[12.5px] text-on-surface-variant mt-0.5">
                Galle Fort is best explored on foot. For Unawatuna or Dalawella, agree tuk-tuk fares beforehand (~Rs 800–1,500) or use PickMe.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-surface-card border border-outline-variant flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary-container text-primary shrink-0">
              <Shirt className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-label text-[13.5px] font-semibold text-on-surface">
                Dress &amp; Sun Tips
              </h3>
              <p className="font-body text-[12.5px] text-on-surface-variant mt-0.5">
                Bring breathable cotton, hats, and water for the ramparts. Cover shoulders and knees inside temples and the Peace Pagoda.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-surface-card border border-outline-variant flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-accent-container text-accent shrink-0">
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-label text-[13.5px] font-semibold text-on-surface">
                Helpful Numbers
              </h3>
              <p className="font-body text-[12.5px] text-on-surface-variant mt-0.5 tabular-nums">
                Police <strong>119</strong> · Ambulance <strong>1990</strong> · Tourist Police <strong>+94 11 242 1052</strong>.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
