'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Coins, FileCheck2, Lock, ShieldCheck, Sprout } from 'lucide-react';
import { formatCurrency } from '@/lib/format';

type Network = 'stellar' | 'hedera';
type EscrowStatus = 'PENDING_FUNDING' | 'FUNDED_IN_ESCROW' | 'EUDR_VERIFIED' | 'SETTLED_RELEASED';

interface CattleLot {
  id: string;
  origin: string;
  heads: number;
  weightKg: number;
  eudrPolygonHash: string;
  amountUsdc: number;
  status: EscrowStatus;
  txHash: string;
}

const INITIAL_LOTS: CattleLot[] = [
  {
    id: 'LOT-NEA-2026-01',
    origin: 'Estancia San Pedro · Corrientes, AR',
    heads: 48,
    weightKg: 21840,
    eudrPolygonHash: 'sha256:9f84a2c...e104',
    amountUsdc: 64200,
    status: 'FUNDED_IN_ESCROW',
    txHash: 'GCFX...89QA',
  },
  {
    id: 'LOT-NEA-2026-02',
    origin: 'Cabaña El Quebracho · Chaco, AR',
    heads: 32,
    weightKg: 14720,
    eudrPolygonHash: 'sha256:4b21d9e...a78c',
    amountUsdc: 43850,
    status: 'PENDING_FUNDING',
    txHash: '—',
  },
  {
    id: 'LOT-NEA-2026-03',
    origin: 'Cooperativa Norte Verde · Formosa, AR',
    heads: 60,
    weightKg: 27900,
    eudrPolygonHash: 'sha256:7c55f11...33bd',
    amountUsdc: 82500,
    status: 'SETTLED_RELEASED',
    txHash: '0.0.482190@17661',
  },
];

const NEXT_STATUS: Record<EscrowStatus, EscrowStatus> = {
  PENDING_FUNDING: 'FUNDED_IN_ESCROW',
  FUNDED_IN_ESCROW: 'EUDR_VERIFIED',
  EUDR_VERIFIED: 'SETTLED_RELEASED',
  SETTLED_RELEASED: 'SETTLED_RELEASED',
};

const ACTION_LABELS: Record<EscrowStatus, string> = {
  PENDING_FUNDING: '1. Fondear Escrow USDC',
  FUNDED_IN_ESCROW: '2. Emitir Sello EUDR On-Chain',
  EUDR_VERIFIED: '3. Liberar Liquidación al Productor',
  SETTLED_RELEASED: 'Liquidado en Blockchain',
};

export default function MuunarDemoPage() {
  const [network, setNetwork] = useState<Network>('stellar');
  const [lots, setLots] = useState<CattleLot[]>(INITIAL_LOTS);
  const [selectedId, setSelectedId] = useState<string>('LOT-NEA-2026-01');
  const [auditLog, setAuditLog] = useState<string[]>([
    '[RLS:PASS] Sesión autenticada · Política producer_or_buyer_select activa en Supabase',
    '[ESCROW] Contrato Muunar conectado en Testnet · Precisión USDC en centavos enteros',
  ]);

  const selected = lots.find((l) => l.id === selectedId) ?? lots[0];

  const advanceLot = (lot: CattleLot) => {
    if (lot.status === 'SETTLED_RELEASED') return;
    const next = NEXT_STATUS[lot.status];
    const hash =
      network === 'stellar'
        ? `SOROBAN-${Math.random().toString(16).slice(2, 10).toUpperCase()}`
        : `0.0.${Math.floor(400000 + Math.random() * 90000)}@HCS`;

    setLots((prev) =>
      prev.map((item) => (item.id === lot.id ? { ...item, status: next, txHash: hash } : item)),
    );
    setAuditLog((prev) => [
      `[${network.toUpperCase()}] ${lot.id} → ${next} · Amount: ${formatCurrency(lot.amountUsdc, 'USDC')} · Tx: ${hash}`,
      ...prev.slice(0, 6),
    ]);
  };

  const totalEscrow = lots
    .filter((l) => l.status === 'FUNDED_IN_ESCROW' || l.status === 'EUDR_VERIFIED')
    .reduce((acc, l) => acc + l.amountUsdc, 0);
  const totalSettled = lots
    .filter((l) => l.status === 'SETTLED_RELEASED')
    .reduce((acc, l) => acc + l.amountUsdc, 0);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}>
      <header className="site-header">
        <div className="container header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Link href="/?focus=fintech" className="btn btn-ghost btn-sm">
              <ArrowLeft size={14} />
              Volver al Portafolio
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  background: 'var(--accent-emerald)',
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Sprout size={16} />
              </span>
              <strong>Muunar · EUDR &amp; USDC Escrow</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className={`lens-pill ${network === 'stellar' ? 'active' : ''}`}
              onClick={() => setNetwork('stellar')}
            >
              Stellar (Soroban)
            </button>
            <button
              type="button"
              className={`lens-pill ${network === 'hedera' ? 'active' : ''}`}
              onClick={() => setNetwork('hedera')}
            >
              Hedera Agent Kit
            </button>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 28, paddingBottom: 56, display: 'grid', gap: 22 }}>
        <div>
          <p className="eyebrow">Demo Interactiva Autónoma · Next.js + TypeScript + Escrow USDC</p>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.6rem, 3vw, 2.35rem)', letterSpacing: '-0.03em' }}>
            Trazabilidad Ganadera EUDR y Liquidación Segura en Escrow USDC
          </h1>
          <p style={{ margin: '8px 0 0', color: 'var(--ink-secondary)', maxWidth: '68ch' }}>
            Simulador funcional del flujo real de <strong>Ideathon-neatech (Muunar)</strong> y su migración a{' '}
            <strong>Hedera</strong>: seleccioná un lote, alterná entre red Stellar Soroban y Hedera y ejecutá la máquina
            de estados del contrato Escrow.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
          <div className="metric-box">
            <div className="metric-label">Bloqueado en Escrow</div>
            <div className="metric-value" style={{ color: 'var(--accent-amber-ink)' }}>
              {formatCurrency(totalEscrow, 'USDC')}
            </div>
          </div>
          <div className="metric-box">
            <div className="metric-label">Liquidado a Productores</div>
            <div className="metric-value" style={{ color: 'var(--accent-emerald-ink)' }}>
              {formatCurrency(totalSettled, 'USDC')}
            </div>
          </div>
          <div className="metric-box">
            <div className="metric-label">Red Activa</div>
            <div className="metric-value" style={{ fontSize: '1.08rem' }}>
              {network === 'stellar' ? 'Stellar Soroban' : 'Hedera HCS + HTS'}
            </div>
          </div>
          <div className="metric-box">
            <div className="metric-label">Integridad DB</div>
            <div className="metric-value" style={{ fontSize: '1.08rem' }}>
              Supabase 100% RLS
            </div>
          </div>
        </div>

        <div className="sim-grid">
          <div className="sim-panel" style={{ display: 'grid', gap: 10 }}>
            <div className="eyebrow" style={{ marginBottom: 4 }}>Lotes Exportables EUDR</div>
            {lots.map((lot) => (
              <button
                key={lot.id}
                type="button"
                onClick={() => setSelectedId(lot.id)}
                style={{
                  textAlign: 'left',
                  padding: '14px',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${lot.id === selectedId ? 'var(--accent-emerald)' : 'var(--border-subtle)'}`,
                  background: 'var(--bg-surface-elevated)',
                  display: 'grid',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong className="mono">{lot.id}</strong>
                  <span
                    className={`tag ${
                      lot.status === 'SETTLED_RELEASED'
                        ? 'tag-emerald'
                        : lot.status === 'PENDING_FUNDING'
                          ? ''
                          : 'tag-amber'
                    }`}
                  >
                    {lot.status}
                  </span>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{lot.origin}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <span style={{ color: 'var(--ink-muted)' }}>
                    {lot.heads} cabezas · {lot.weightKg.toLocaleString('es-AR')} kg
                  </span>
                  <strong className="mono tabular" style={{ color: 'var(--accent-emerald-ink)' }}>
                    {formatCurrency(lot.amountUsdc, 'USDC')}
                  </strong>
                </div>
              </button>
            ))}
          </div>

          {selected && (
            <div className="sim-panel" style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
              <div className="eyebrow" style={{ marginBottom: 0 }}>
                <Coins size={13} style={{ display: 'inline', marginRight: 6 }} />
                Máquina de Estados del Contrato Escrow
              </div>

              <div style={{ display: 'grid', gap: 6, fontSize: '0.85rem' }}>
                <div><strong>Lote:</strong> <span className="mono">{selected.id}</span></div>
                <div><strong>Origen:</strong> {selected.origin}</div>
                <div><strong>Sello Geopolígono EUDR:</strong> <span className="mono">{selected.eudrPolygonHash}</span></div>
                <div><strong>Monto Escrow:</strong> <span className="mono tabular">{formatCurrency(selected.amountUsdc, 'USDC')}</span></div>
                <div><strong>Comisión Protocolo (0.5%):</strong> <span className="mono tabular">{formatCurrency(Math.round(selected.amountUsdc * 0.005), 'USDC')}</span></div>
                <div><strong>Último Tx Hash:</strong> <span className="mono">{selected.txHash}</span></div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                disabled={selected.status === 'SETTLED_RELEASED'}
                onClick={() => advanceLot(selected)}
              >
                {selected.status === 'SETTLED_RELEASED' ? (
                  <CheckCircle2 size={16} />
                ) : selected.status === 'FUNDED_IN_ESCROW' ? (
                  <FileCheck2 size={16} />
                ) : (
                  <Lock size={16} />
                )}
                {ACTION_LABELS[selected.status]}
              </button>

              <div>
                <div className="eyebrow" style={{ marginBottom: 6 }}>
                  <ShieldCheck size={13} style={{ display: 'inline', marginRight: 6 }} />
                  Log de Auditoría On-Chain &amp; RLS
                </div>
                <pre className="code-block" style={{ whiteSpace: 'pre-wrap', minHeight: 110 }}>
                  {auditLog.join('\n')}
                </pre>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
