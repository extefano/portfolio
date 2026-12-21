'use client';

import { useEffect, useMemo, useState } from 'react';
import { Calculator, Car, CheckCircle2, Fuel, Gauge, MessageCircle, Search, X } from 'lucide-react';
import { DemoBackToPortfolioLink } from '@/components/DemoBackToPortfolioLink';
import { GASTON_VEHICLES } from '@/data/gastonVehicles';
import type { GastonVehicle } from '@/data/types';
import { calculateMonthlyInstallment, filterVehicles, formatCurrency, formatKilometers } from '@/lib/format';

export default function GastonAutomotoresDemoPage() {
  const [make, setMake] = useState<string>('ALL');
  const [currency, setCurrency] = useState<'ALL' | 'ARS' | 'USD'>('ALL');
  const [search, setSearch] = useState<string>('');
  const [selectedVehicle, setSelectedVehicle] = useState<GastonVehicle | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [downPaymentPct, setDownPaymentPct] = useState(40);
  const [months, setMonths] = useState(24);
  const [inquirySent, setInquirySent] = useState(false);

  const makes = useMemo(
    () => Array.from(new Set(GASTON_VEHICLES.map((v) => v.make))).sort(),
    [],
  );

  const filtered = useMemo(
    () => filterVehicles(GASTON_VEHICLES, { make, currency, search }),
    [make, currency, search],
  );

  const financing = useMemo(() => {
    if (!selectedVehicle) return null;
    const annualRate = selectedVehicle.currency === 'USD' ? 12 : 48;
    return calculateMonthlyInstallment(selectedVehicle.price, downPaymentPct, months, annualRate);
  }, [selectedVehicle, downPaymentPct, months]);

  useEffect(() => {
    if (!selectedVehicle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedVehicle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedVehicle]);

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}>
      <header className="site-header">
        <div className="container header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <DemoBackToPortfolioLink href="/" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  background: '#b91c1c',
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Car size={16} />
              </span>
              <strong style={{ letterSpacing: '-0.02em' }}>Gaston Automotores</strong>
            </div>
          </div>
          <span className="tag tag-emerald">Live Demo · React + TypeScript</span>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 32, paddingBottom: 56 }}>
        <div style={{ marginBottom: 26 }}>
          <p className="eyebrow" style={{ color: 'var(--accent-danger-ink)' }}>
            Concesionaria de Usados Seleccionados · Corrientes &amp; Chaco
          </p>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.7rem, 3.2vw, 2.5rem)', letterSpacing: '-0.03em' }}>
            Catálogo multi-moneda con simulador de financiación prendaria
          </h1>
          <p style={{ margin: '8px 0 0', color: 'var(--ink-secondary)', maxWidth: '64ch' }}>
            Aplicación real diseñada por Estéfano Zappa para concesionaria automotriz: inventario en ARS y USD, filtros
            instantáneos y cálculo transparente de cuotas.
          </p>
        </div>

        {/* Filters */}
        <div
          className="surface-card"
          style={{
            marginBottom: 24,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-muted)' }}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar modelo, versión, año..."
                className="search-input"
                style={{ paddingLeft: 34 }}
              />
            </div>

            <select
              value={make}
              onChange={(e) => setMake(e.target.value)}
              className="search-input"
              style={{ minWidth: 160 }}
              aria-label="Filtrar por marca"
            >
              <option value="ALL">Todas las marcas</option>
              {makes.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <div style={{ display: 'flex', gap: 6 }}>
              {(['ALL', 'USD', 'ARS'] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  className={`lens-pill ${currency === curr ? 'active' : ''}`}
                  onClick={() => setCurrency(curr)}
                >
                  {curr === 'ALL' ? 'Todas' : curr}
                </button>
              ))}
            </div>
          </div>

          <span className="mono tabular" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
            {filtered.length} de {GASTON_VEHICLES.length} unidades
          </span>
        </div>

        {/* Vehicle Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 18 }}>
          {filtered.map((vehicle) => (
            <article
              key={vehicle.id}
              className="project-card"
              style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}
              onClick={() => {
                setSelectedVehicle(vehicle);
                setActiveImageIdx(0);
                setInquirySent(false);
              }}
            >
              <div style={{ position: 'relative', height: 190, background: '#111827', overflow: 'hidden' }}>
                <img
                  src={vehicle.image}
                  alt={`${vehicle.make} ${vehicle.model} ${vehicle.version}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                {vehicle.status && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: '#dc2626',
                      color: '#fff',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                    }}
                  >
                    {vehicle.status}
                  </span>
                )}
              </div>

              <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                    {vehicle.make} · {vehicle.year}
                  </div>
                  <h2 style={{ margin: '2px 0 0', fontSize: '1.08rem', fontWeight: 750 }}>
                    {vehicle.model} {vehicle.version}
                  </h2>
                </div>

                <div className="mono tabular" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-emerald-ink)' }}>
                  {formatCurrency(vehicle.price, vehicle.currency)}
                </div>

                <div style={{ display: 'flex', gap: 12, fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Gauge size={13} />
                    {formatKilometers(vehicle.kilometers)}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Fuel size={13} />
                    {vehicle.fuel}
                  </span>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                    Ver ficha y calcular cuotas →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Vehicle Detail + Financing Calculator Modal */}
      {selectedVehicle && financing && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedVehicle.make} ${selectedVehicle.model}`}
          onClick={() => setSelectedVehicle(null)}
        >
          <div className="modal-panel" style={{ maxWidth: 960 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <strong>
                  {selectedVehicle.make} {selectedVehicle.model} {selectedVehicle.version} ({selectedVehicle.year})
                </strong>
                <div className="mono tabular" style={{ fontSize: '0.9rem', color: 'var(--accent-emerald-ink)' }}>
                  {formatCurrency(selectedVehicle.price, selectedVehicle.currency)}
                </div>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelectedVehicle(null)}>
                <X size={16} />
                Cerrar
              </button>
            </div>

            <div className="modal-body">
              <div className="sim-grid">
                <div style={{ display: 'grid', gap: 12 }}>
                  <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', background: '#111827', height: 280 }}>
                    <img
                      src={selectedVehicle.images[activeImageIdx] ?? selectedVehicle.image}
                      alt={selectedVehicle.model}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                  {selectedVehicle.images.length > 1 && (
                    <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
                      {selectedVehicle.images.map((img, idx) => (
                        <button
                          key={img}
                          type="button"
                          aria-label={`Ver foto ${idx + 1} de ${selectedVehicle.make} ${selectedVehicle.model}`}
                          aria-pressed={idx === activeImageIdx}
                          onClick={() => setActiveImageIdx(idx)}
                          style={{
                            width: 72,
                            height: 52,
                            padding: 0,
                            borderRadius: 6,
                            overflow: 'hidden',
                            border: `2px solid ${idx === activeImageIdx ? 'var(--accent-emerald)' : 'transparent'}`,
                          }}
                        >
                          <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </button>
                      ))}
                    </div>
                  )}
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    {selectedVehicle.description ??
                      'Unidad seleccionada con verificación técnica, documentación al día y entrega inmediata.'}
                  </p>
                </div>

                <div className="sim-panel" style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
                  <div className="eyebrow" style={{ marginBottom: 0 }}>
                    <Calculator size={13} style={{ display: 'inline', marginRight: 6 }} />
                    Simulador de Financiación Prendaria
                  </div>

                  <label style={{ display: 'grid', gap: 4, fontSize: '0.82rem' }}>
                    <span>Anticipo ({downPaymentPct}%): {formatCurrency(financing.downPayment, selectedVehicle.currency)}</span>
                    <input
                      type="range"
                      min={20}
                      max={70}
                      step={5}
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    />
                  </label>

                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {[12, 24, 36, 48].map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={`lens-pill ${months === m ? 'active' : ''}`}
                        onClick={() => setMonths(m)}
                      >
                        {m} cuotas
                      </button>
                    ))}
                  </div>

                  <div className="metric-box">
                    <div className="metric-label">Cuota mensual estimada ({months} meses)</div>
                    <div className="metric-value" style={{ color: 'var(--accent-emerald-ink)' }}>
                      {formatCurrency(financing.monthlyPayment, selectedVehicle.currency)}
                    </div>
                    <div className="metric-label">
                      Saldo financiado: {formatCurrency(financing.financedAmount, selectedVehicle.currency)}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setInquirySent(true)}
                  >
                    {inquirySent ? <CheckCircle2 size={16} /> : <MessageCircle size={16} />}
                    {inquirySent ? 'Consulta simulada lista' : 'Consultar por esta unidad'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
