import { Clock, Coins, Mail, Train } from 'lucide-react';
import { useState } from 'react';
import { ARRIVAL_MODES } from '../data/galleData';

export function MobileGuideTab() {
  const [lkrAmount, setLkrAmount] = useState('5000');
  const numericLkr = parseFloat(lkrAmount) || 0;
  const usd = (numericLkr / 298).toFixed(2);
  const eur = (numericLkr / 322).toFixed(2);

  const istTime = new Date().toLocaleTimeString('en-LK', {
    timeZone: 'Asia/Colombo',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="space-y-5 px-5 pb-8 pt-4">
      <div>
        <h1 className="text-xl font-bold text-on-surface">Visitor Guide &amp; Essentials</h1>
        <p className="text-xs text-on-surface-variant">
          Quick currency, transport, and local info for exploring Galle.
        </p>
      </div>

      {/* Local Time & Season Card */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-outline-variant bg-surface-card p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Clock className="h-4 w-4" />
            Galle Local Time
          </div>
          <div className="mt-1.5 text-xl font-bold text-on-surface">{istTime}</div>
          <div className="text-[11px] text-on-surface-variant">Sri Lanka (IST)</div>
        </div>

        <div className="rounded-2xl border border-outline-variant bg-surface-card p-3.5">
          <div className="text-xs font-semibold text-primary">Best Coastal Season</div>
          <div className="mt-1.5 text-base font-bold text-on-surface">Dec – Apr</div>
          <div className="text-[11px] text-on-surface-variant">Calm reef &amp; sunny sunsets</div>
        </div>
      </div>

      {/* Quick Currency Converter */}
      <div className="rounded-2xl border border-outline-variant bg-surface-card p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-on-surface">
          <Coins className="h-4 w-4 text-primary" />
          Quick LKR Currency Converter
        </div>
        <input
          type="number"
          value={lkrAmount}
          onChange={(e) => setLkrAmount(e.target.value)}
          placeholder="Amount in LKR"
          className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-sm font-semibold text-on-surface focus:border-primary focus:outline-none"
        />
        <div className="grid grid-cols-2 gap-2.5 text-center">
          <div className="rounded-xl bg-surface-container-low p-2.5">
            <div className="text-[11px] text-on-surface-variant">USD (approx.)</div>
            <div className="text-base font-bold text-on-surface">${usd}</div>
          </div>
          <div className="rounded-xl bg-surface-container-low p-2.5">
            <div className="text-[11px] text-on-surface-variant">EUR (approx.)</div>
            <div className="text-base font-bold text-on-surface">€{eur}</div>
          </div>
        </div>
      </div>

      {/* Getting to Galle */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-bold text-on-surface">
          <Train className="h-4 w-4 text-primary" />
          Getting to Galle Fort
        </div>
        {ARRIVAL_MODES.map((mode) => (
          <div
            key={mode.id}
            className="rounded-2xl border border-outline-variant bg-surface-card p-3.5"
          >
            <div className="text-xs font-bold text-primary">{mode.label}</div>
            <div className="mt-1 text-xs leading-relaxed text-on-surface-variant">
              {mode.description}
            </div>
          </div>
        ))}
      </div>

      {/* Visitor Desk Contact */}
      <a
        href="mailto:gallcompass@gmail.com?subject=Galle%20Compass%20Visitor%20Enquiry"
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/15 py-3.5 text-sm font-bold text-primary"
      >
        <Mail className="h-4 w-4" />
        Email Galle Visitor Desk
      </a>
    </div>
  );
}
