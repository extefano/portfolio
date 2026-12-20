'use client';

import { useState } from 'react';
import { CheckCircle2, MessageCircle, Package } from 'lucide-react';
import { formatCurrency } from '@/lib/format';
import type { Locale } from '@/data/types';

interface OrderItem {
  id: string;
  client: string;
  product: string;
  totalArs: number;
  costArs: number;
  paid: boolean;
  dueDate: string;
}

const INITIAL_ORDERS: OrderItem[] = [
  { id: 'ORD-104', client: 'Mariana G.', product: 'Set TimeWise 3D Completo', totalArs: 89500, costArs: 53700, paid: true, dueDate: '12/12' },
  { id: 'ORD-105', client: 'Lucía R.', product: 'Base TimeWise Matte 3D + Primer', totalArs: 52400, costArs: 31440, paid: false, dueDate: '21/12' },
  { id: 'ORD-106', client: 'Camila P.', product: 'Sérum Vitamina C+E + Contorno', totalArs: 74200, costArs: 44520, paid: false, dueDate: '23/12' },
  { id: 'ORD-107', client: 'Sofía M.', product: 'Desmaquillante Bifásico x2', totalArs: 38600, costArs: 23160, paid: true, dueDate: '15/12' },
];

export function ConsultoraProSimulator({ locale }: { locale: Locale }) {
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
  const [selectedId, setSelectedId] = useState<string>('ORD-105');

  const togglePaid = (id: string) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, paid: !o.paid } : o)));
  };

  const collected = orders.filter((o) => o.paid).reduce((acc, o) => acc + o.totalArs, 0);
  const pending = orders.filter((o) => !o.paid).reduce((acc, o) => acc + o.totalArs, 0);
  const netProfit = orders.reduce((acc, o) => acc + (o.totalArs - o.costArs), 0);

  const selected = orders.find((o) => o.id === selectedId) ?? orders[0];
  const whatsappDraft = selected
    ? `Hola ${selected.client} 👋 ¡Espero que estés muy bien! Te recuerdo con cariño tu pedido ${selected.id} (${selected.product}) por ${formatCurrency(selected.totalArs, 'ARS')} con vencimiento ${selected.dueDate}. Si querés te paso el alias para transferirlo hoy.`
    : '';

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10 }}>
        <div className="metric-box">
          <div className="metric-label">{locale === 'es' ? 'Cobrado en Caja' : 'Cash Collected'}</div>
          <div className="metric-value" style={{ color: 'var(--accent-emerald-ink)' }}>
            {formatCurrency(collected, 'ARS')}
          </div>
        </div>
        <div className="metric-box">
          <div className="metric-label">{locale === 'es' ? 'Pendiente de Cobro' : 'Receivables'}</div>
          <div className="metric-value" style={{ color: 'var(--accent-amber-ink)' }}>
            {formatCurrency(pending, 'ARS')}
          </div>
        </div>
        <div className="metric-box">
          <div className="metric-label">{locale === 'es' ? 'Ganancia Neta Est.' : 'Est. Net Profit'}</div>
          <div className="metric-value">{formatCurrency(netProfit, 'ARS')}</div>
        </div>
      </div>

      <div className="sim-grid">
        <div className="sim-panel">
          <div className="eyebrow" style={{ marginBottom: 10 }}>
            <Package size={13} style={{ display: 'inline', marginRight: 6 }} />
            {locale === 'es' ? 'Pedidos Activos (clic para marcar cobro)' : 'Active Orders (click to toggle paid)'}
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {orders.map((order) => (
              <div
                key={order.id}
                onClick={() => setSelectedId(order.id)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${order.id === selectedId ? 'var(--accent-emerald)' : 'var(--border-subtle)'}`,
                  background: 'var(--bg-surface-elevated)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                    {order.client} · <span className="mono">{order.id}</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{order.product}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="mono tabular" style={{ fontWeight: 700, fontSize: '0.84rem' }}>
                    {formatCurrency(order.totalArs, 'ARS')}
                  </span>
                  <button
                    type="button"
                    className={`btn btn-sm ${order.paid ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePaid(order.id);
                    }}
                  >
                    <CheckCircle2 size={13} />
                    {order.paid ? (locale === 'es' ? 'Cobrado' : 'Paid') : locale === 'es' ? 'Cobrar' : 'Mark Paid'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="sim-panel" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="eyebrow" style={{ marginBottom: 0 }}>
            <MessageCircle size={13} style={{ display: 'inline', marginRight: 6 }} />
            {locale === 'es' ? 'Generador de Cobranza WhatsApp' : 'WhatsApp Collection Generator'}
          </div>
          <div className="code-block" style={{ whiteSpace: 'pre-wrap', flex: 1 }}>
            {whatsappDraft}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            {locale === 'es'
              ? 'Alerta de Stock: Base TimeWise Matte 3D (quedan 2 unidades — sugerido reponer antes del cierre de campaña).'
              : 'Stock Alert: TimeWise Matte 3D Foundation (2 units left — restock suggested before campaign close).'}
          </div>
        </div>
      </div>
    </div>
  );
}
