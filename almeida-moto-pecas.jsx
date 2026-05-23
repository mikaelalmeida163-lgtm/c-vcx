import { useState, useEffect, useRef } from "react";

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 20, className = "" }) => (
  <i className={`ti ti-${name} ${className}`} style={{ fontSize: size }} aria-hidden="true" />
);

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const MOCK_CLIENTS = [
  { id: 1, name: "Carlos Eduardo Silva", phone: "(11) 99234-5678", cpf: "123.456.789-00", address: "Rua das Flores, 142 - SP", obs: "Cliente VIP", motos: [1, 2], since: "2022-03-15" },
  { id: 2, name: "Ana Paula Rodrigues", phone: "(11) 98765-4321", cpf: "987.654.321-00", address: "Av. Paulista, 1000 - SP", obs: "", motos: [3], since: "2023-01-08" },
  { id: 3, name: "Ricardo Mendes", phone: "(11) 91234-5678", cpf: "456.789.123-00", address: "Rua Consolação, 55 - SP", obs: "Mecânico amador", motos: [4], since: "2021-06-20" },
  { id: 4, name: "Fernanda Lima", phone: "(11) 97654-3210", cpf: "654.321.987-00", address: "Rua Oscar Freire, 200 - SP", obs: "", motos: [5], since: "2024-02-11" },
  { id: 5, name: "Marcos Oliveira", phone: "(11) 93456-7890", cpf: "321.654.987-00", address: "Av. Brasil, 500 - SP", obs: "Prefere ligar antes", motos: [6], since: "2023-09-30" },
];

const MOCK_MOTOS = [
  { id: 1, clientId: 1, brand: "Honda", model: "CB 500F", year: 2020, plate: "ABC-1D23", km: 34500, color: "Vermelho", obs: "" },
  { id: 2, clientId: 1, brand: "Yamaha", model: "MT-07", year: 2022, plate: "XYZ-4E56", km: 12300, color: "Preto", obs: "" },
  { id: 3, clientId: 2, brand: "Kawasaki", model: "Ninja 400", year: 2021, plate: "DEF-7F89", km: 28000, color: "Verde", obs: "Customizada" },
  { id: 4, clientId: 3, brand: "Suzuki", model: "GSX-S750", year: 2019, plate: "GHI-0G12", km: 52000, color: "Azul", obs: "" },
  { id: 5, clientId: 4, brand: "Honda", model: "Biz 125", year: 2023, plate: "JKL-3H45", km: 8900, color: "Branco", obs: "" },
  { id: 6, clientId: 5, brand: "Yamaha", model: "Factor 150", year: 2021, plate: "MNO-6I78", km: 41200, color: "Prata", obs: "" },
];

const OS_STATUSES = {
  analise: { label: "Em Análise", color: "#F59E0B", bg: "rgba(245,158,11,0.15)" },
  aguardando: { label: "Aguard. Peça", color: "#6366F1", bg: "rgba(99,102,241,0.15)" },
  manutencao: { label: "Em Manutenção", color: "#3B82F6", bg: "rgba(59,130,246,0.15)" },
  finalizada: { label: "Finalizada", color: "#10B981", bg: "rgba(16,185,129,0.15)" },
  entregue: { label: "Entregue", color: "#6B7280", bg: "rgba(107,114,128,0.15)" },
};

const MOCK_OS = [
  { id: 1, num: "OS-0001", clientId: 1, motoId: 1, problem: "Revisão geral + troca de óleo", diagnosis: "Filtros desgastados, corrente folgada", parts: [{ name: "Óleo 10W40 (1L)", qty: 3, price: 32 }, { name: "Filtro de óleo", qty: 1, price: 45 }], labor: 120, status: "entregue", created: "2025-05-01", updated: "2025-05-03" },
  { id: 2, num: "OS-0002", clientId: 2, motoId: 3, problem: "Freio dianteiro com ruído", diagnosis: "Pastilhas desgastadas", parts: [{ name: "Pastilha de freio dianteira", qty: 1, price: 89 }], labor: 80, status: "finalizada", created: "2025-05-10", updated: "2025-05-12" },
  { id: 3, num: "OS-0003", clientId: 3, motoId: 4, problem: "Motor falhando em baixa rotação", diagnosis: "Vela + bico injetor entupido", parts: [{ name: "Vela NGK", qty: 2, price: 38 }, { name: "Limpeza injetor", qty: 1, price: 70 }], labor: 200, status: "manutencao", created: "2025-05-18", updated: "2025-05-20" },
  { id: 4, num: "OS-0004", clientId: 4, motoId: 5, problem: "Troca de correia dentada", diagnosis: "Correia com desgaste excessivo", parts: [{ name: "Correia dentada", qty: 1, price: 155 }], labor: 150, status: "aguardando", created: "2025-05-20", updated: "2025-05-20" },
  { id: 5, num: "OS-0005", clientId: 5, motoId: 6, problem: "Suspensão traseira barulhenta", diagnosis: "Amortecedor com vazamento", parts: [{ name: "Amortecedor traseiro", qty: 1, price: 320 }], labor: 180, status: "analise", created: "2025-05-22", updated: "2025-05-22" },
];

const MOCK_STOCK = [
  { id: 1, name: "Óleo Motor 10W40", sku: "OLE-001", qty: 24, minQty: 10, price: 32, supplier: "Motul BR", category: "Lubrificantes" },
  { id: 2, name: "Filtro de Óleo Honda", sku: "FIL-002", qty: 8, minQty: 5, price: 45, supplier: "Honda Peças", category: "Filtros" },
  { id: 3, name: "Pastilha Freio Dianteira", sku: "PAS-003", qty: 3, minQty: 5, price: 89, supplier: "Brembo SP", category: "Freios" },
  { id: 4, name: "Vela NGK CR8E", sku: "VEL-004", qty: 15, minQty: 8, price: 38, supplier: "NGK Brasil", category: "Elétrica" },
  { id: 5, name: "Correia Dentada", sku: "COR-005", qty: 2, minQty: 3, price: 155, supplier: "Gates BR", category: "Motor" },
  { id: 6, name: "Amortecedor Traseiro", sku: "AMO-006", qty: 1, minQty: 2, price: 320, supplier: "Showa SP", category: "Suspensão" },
  { id: 7, name: "Cabo de Acelerador", sku: "CAB-007", qty: 12, minQty: 4, price: 28, supplier: "Parts Moto", category: "Cabos" },
  { id: 8, name: "Pneu Dianteiro 110/70", sku: "PNE-008", qty: 5, minQty: 3, price: 280, supplier: "Pirelli BR", category: "Pneus" },
];

const MOCK_FINANCIAL = [
  { id: 1, type: "in", desc: "OS-0001 - Carlos Eduardo", value: 321, date: "2025-05-03", category: "Serviço" },
  { id: 2, type: "in", desc: "OS-0002 - Ana Paula", value: 249, date: "2025-05-12", category: "Serviço" },
  { id: 3, type: "out", desc: "Compra estoque óleo", value: 480, date: "2025-05-05", category: "Estoque" },
  { id: 4, type: "out", desc: "Aluguel oficina", value: 3200, date: "2025-05-10", category: "Fixo" },
  { id: 5, type: "in", desc: "OS-0003 parcial - Ricardo", value: 150, date: "2025-05-20", category: "Serviço" },
  { id: 6, type: "out", desc: "Energia elétrica", value: 380, date: "2025-05-15", category: "Fixo" },
  { id: 7, type: "in", desc: "Venda peça avulsa", value: 89, date: "2025-05-21", category: "Peça" },
  { id: 8, type: "out", desc: "Compra ferramentas", value: 650, date: "2025-05-18", category: "Equipamento" },
];

const MOCK_AGENDA = [
  { id: 1, clientId: 1, motoId: 1, service: "Revisão 30.000km", date: "2025-05-26", time: "09:00", status: "confirmed", mechanic: "João" },
  { id: 2, clientId: 2, motoId: 3, service: "Troca de pneu dianteiro", date: "2025-05-26", time: "11:00", status: "confirmed", mechanic: "Pedro" },
  { id: 3, clientId: 4, motoId: 5, service: "Diagnóstico elétrico", date: "2025-05-27", time: "10:00", status: "pending", mechanic: "João" },
  { id: 4, clientId: 5, motoId: 6, service: "Revisão completa", date: "2025-05-28", time: "14:00", status: "confirmed", mechanic: "Pedro" },
  { id: 5, clientId: 3, motoId: 4, service: "Retirar moto - OS-0003", date: "2025-05-29", time: "16:00", status: "pending", mechanic: "Atendente" },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const fmt = (v) => `R$ ${Number(v).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`;
const today = () => new Date().toLocaleDateString("pt-BR");
const calcOS = (os) => {
  const parts = os.parts.reduce((s, p) => s + p.qty * p.price, 0);
  return parts + os.labor;
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Inter:wght@300;400;500;600&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --red:#DC2626;--red2:#EF4444;--red3:#FCA5A5;--red-dim:rgba(220,38,38,0.12);
      --black:#0A0A0A;--bg:#111111;--bg2:#1A1A1A;--bg3:#222222;--bg4:#2A2A2A;
      --white:#F8F8F8;--white2:#E5E5E5;--white3:#A3A3A3;
      --border:rgba(255,255,255,0.08);--border2:rgba(255,255,255,0.14);
      --font-head:'Rajdhani',sans-serif;--font:'Inter',sans-serif;
      --radius:10px;--radius2:14px;--shadow:0 4px 24px rgba(0,0,0,0.5);
    }
    html,body,#root{height:100%;background:var(--bg);color:var(--white);font-family:var(--font);font-size:14px;line-height:1.5}
    ::-webkit-scrollbar{width:4px;height:4px}
    ::-webkit-scrollbar-track{background:transparent}
    ::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:4px}
    button{cursor:pointer;font-family:var(--font);border:none;outline:none;transition:all .2s}
    input,select,textarea{font-family:var(--font);outline:none;border:none;background:none;color:var(--white)}
    input::placeholder,textarea::placeholder{color:var(--white3)}
    table{border-collapse:collapse;width:100%}
    th{text-align:left;font-weight:500;color:var(--white3);font-size:12px;text-transform:uppercase;letter-spacing:.06em;padding:10px 14px;border-bottom:1px solid var(--border)}
    td{padding:12px 14px;border-bottom:1px solid var(--border);vertical-align:middle}
    tr:last-child td{border-bottom:none}
    tr:hover td{background:rgba(255,255,255,0.025)}
    .animate-in{animation:fadeUp .3s ease forwards}
    @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
    .pulse{animation:pulse 2s infinite}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
  `}</style>
);

// ─── UI COMPONENTS ────────────────────────────────────────────────────────────
const Card = ({ children, style = {}, className = "" }) => (
  <div className={`animate-in ${className}`} style={{
    background: "var(--bg2)", border: "1px solid var(--border)",
    borderRadius: "var(--radius2)", padding: "20px", ...style
  }}>{children}</div>
);

const Btn = ({ children, variant = "ghost", onClick, style = {}, disabled = false }) => {
  const styles = {
    primary: { background: "var(--red)", color: "#fff", padding: "9px 18px", borderRadius: "var(--radius)", fontWeight: 600, fontSize: 13 },
    ghost: { background: "var(--bg3)", color: "var(--white2)", padding: "9px 18px", borderRadius: "var(--radius)", fontWeight: 500, fontSize: 13, border: "1px solid var(--border)" },
    danger: { background: "rgba(220,38,38,0.15)", color: "var(--red2)", padding: "9px 18px", borderRadius: "var(--radius)", fontWeight: 500, fontSize: 13, border: "1px solid rgba(220,38,38,0.3)" },
    icon: { background: "var(--bg3)", color: "var(--white3)", padding: "8px", borderRadius: "var(--radius)", border: "1px solid var(--border)", display: "inline-flex", alignItems: "center", justifyContent: "center" },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...styles[variant], opacity: disabled ? 0.5 : 1, display: "inline-flex",
      alignItems: "center", gap: 6, ...style,
      ["--hover-bg"]: variant === "primary" ? "#B91C1C" : "var(--bg4)"
    }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.filter = "brightness(1.1)" }}
      onMouseLeave={e => { e.currentTarget.style.filter = "" }}
    >{children}</button>
  );
};

const Badge = ({ label, color, bg }) => (
  <span style={{
    background: bg, color, padding: "3px 10px", borderRadius: 20,
    fontSize: 11, fontWeight: 600, letterSpacing: ".03em", whiteSpace: "nowrap"
  }}>{label}</span>
);

const Input = ({ label, value, onChange, type = "text", placeholder = "", required = false, style = {} }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
    {label && <label style={{ color: "var(--white3)", fontSize: 12, fontWeight: 500, letterSpacing: ".04em", textTransform: "uppercase" }}>{label}{required && <span style={{ color: "var(--red2)" }}> *</span>}</label>}
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      style={{
        background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: "var(--radius)",
        padding: "9px 12px", color: "var(--white)", fontSize: 14, transition: "border-color .2s", ...style
      }}
      onFocus={e => e.target.style.borderColor = "var(--red)"}
      onBlur={e => e.target.style.borderColor = "var(--border2)"}
    />
  </div>
);

const Select = ({ label, value, onChange, options, style = {} }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
    {label && <label style={{ color: "var(--white3)", fontSize: 12, fontWeight: 500, letterSpacing: ".04em", textTransform: "uppercase" }}>{label}</label>}
    <select value={value} onChange={e => onChange(e.target.value)} style={{
      background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: "var(--radius)",
      padding: "9px 12px", color: "var(--white)", fontSize: 14, ...style
    }}>
      {options.map(o => <option key={o.value} value={o.value} style={{ background: "var(--bg3)" }}>{o.label}</option>)}
    </select>
  </div>
);

const Modal = ({ title, children, onClose, width = 560 }) => (
  <div style={{
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex",
    alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20
  }} onClick={e => e.target === e.currentTarget && onClose()}>
    <div className="animate-in" style={{
      background: "var(--bg2)", border: "1px solid var(--border2)", borderRadius: "var(--radius2)",
      width: "100%", maxWidth: width, maxHeight: "90vh", overflow: "auto",
      boxShadow: "0 24px 80px rgba(0,0,0,0.8)"
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 22px", borderBottom: "1px solid var(--border)" }}>
        <h3 style={{ fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 700, color: "var(--white)", letterSpacing: ".04em" }}>{title}</h3>
        <Btn variant="icon" onClick={onClose}><Icon name="x" size={16} /></Btn>
      </div>
      <div style={{ padding: 22 }}>{children}</div>
    </div>
  </div>
);

const StatCard = ({ icon, label, value, sub, color = "var(--red)", trend }) => (
  <Card style={{ position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: color, opacity: .06, borderRadius: "0 var(--radius2) 0 80px" }} />
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
      <div>
        <p style={{ color: "var(--white3)", fontSize: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 8 }}>{label}</p>
        <p style={{ fontFamily: "var(--font-head)", fontSize: 28, fontWeight: 700, color: "var(--white)", lineHeight: 1 }}>{value}</p>
        {sub && <p style={{ color: "var(--white3)", fontSize: 12, marginTop: 6 }}>{sub}</p>}
        {trend && <p style={{ color: trend > 0 ? "#10B981" : "#EF4444", fontSize: 12, marginTop: 4, fontWeight: 600 }}>
          {trend > 0 ? "▲" : "▼"} {Math.abs(trend)}% vs mês anterior
        </p>}
      </div>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: color, opacity: .15, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={icon} size={22} style={{ color }} />
      </div>
    </div>
  </Card>
);

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", icon: "layout-dashboard", label: "Dashboard" },
  { id: "os", icon: "clipboard-list", label: "Ordens de Serviço" },
  { id: "clientes", icon: "users", label: "Clientes" },
  { id: "motos", icon: "motorbike", label: "Motos" },
  { id: "estoque", icon: "package", label: "Estoque" },
  { id: "financeiro", icon: "report-money", label: "Financeiro" },
  { id: "agenda", icon: "calendar", label: "Agenda" },
];

const Sidebar = ({ active, setActive, collapsed, setCollapsed }) => (
  <aside style={{
    width: collapsed ? 64 : 230, minWidth: collapsed ? 64 : 230, height: "100vh",
    background: "var(--black)", borderRight: "1px solid var(--border)",
    display: "flex", flexDirection: "column", transition: "width .25s, min-width .25s",
    position: "sticky", top: 0, overflow: "hidden"
  }}>
    {/* Logo */}
    <div style={{ padding: collapsed ? "18px 12px" : "18px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10, minHeight: 66 }}>
      <div style={{ width: 36, height: 36, minWidth: 36, background: "var(--red)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name="motorbike" size={20} className="" style={{ color: "#fff" }} />
      </div>
      {!collapsed && (
        <div>
          <p style={{ fontFamily: "var(--font-head)", fontSize: 15, fontWeight: 700, color: "var(--white)", letterSpacing: ".04em", lineHeight: 1.1 }}>ALMEIDA</p>
          <p style={{ fontSize: 10, color: "var(--white3)", letterSpacing: ".08em", textTransform: "uppercase" }}>Moto Peças</p>
        </div>
      )}
    </div>

    {/* Nav */}
    <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
      {NAV.map(n => (
        <button key={n.id} onClick={() => setActive(n.id)} title={collapsed ? n.label : ""} style={{
          display: "flex", alignItems: "center", gap: 10, padding: collapsed ? "10px" : "10px 12px",
          borderRadius: "var(--radius)", background: active === n.id ? "var(--red-dim)" : "transparent",
          color: active === n.id ? "var(--red2)" : "var(--white3)",
          fontWeight: active === n.id ? 600 : 400, fontSize: 13,
          border: active === n.id ? "1px solid rgba(220,38,38,0.2)" : "1px solid transparent",
          transition: "all .15s", justifyContent: collapsed ? "center" : "flex-start", whiteSpace: "nowrap"
        }}
          onMouseEnter={e => { if (active !== n.id) { e.currentTarget.style.background = "var(--bg3)"; e.currentTarget.style.color = "var(--white2)"; } }}
          onMouseLeave={e => { if (active !== n.id) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--white3)"; } }}
        >
          <Icon name={n.icon} size={18} />
          {!collapsed && n.label}
        </button>
      ))}
    </nav>

    {/* Collapse toggle */}
    <div style={{ padding: 8, borderTop: "1px solid var(--border)" }}>
      <button onClick={() => setCollapsed(!collapsed)} style={{
        width: "100%", padding: "8px", borderRadius: "var(--radius)", background: "transparent",
        color: "var(--white3)", display: "flex", alignItems: "center", justifyContent: "center", border: "none"
      }}
        onMouseEnter={e => e.currentTarget.style.background = "var(--bg3)"}
        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
      >
        <Icon name={collapsed ? "chevron-right" : "chevron-left"} size={16} />
      </button>
    </div>
  </aside>
);

// ─── TOPBAR ───────────────────────────────────────────────────────────────────
const Topbar = ({ title, user }) => (
  <header style={{
    height: 60, background: "var(--black)", borderBottom: "1px solid var(--border)",
    display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px",
    position: "sticky", top: 0, zIndex: 100
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ color: "var(--white3)", fontSize: 13 }}>Sistema</span>
      <Icon name="chevron-right" size={14} style={{ color: "var(--white3)" }} />
      <span style={{ fontFamily: "var(--font-head)", fontSize: 15, fontWeight: 700, color: "var(--white)", letterSpacing: ".03em" }}>{title}</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ position: "relative" }}>
        <Btn variant="icon"><Icon name="bell" size={16} /></Btn>
        <span style={{ position: "absolute", top: 4, right: 4, width: 7, height: 7, background: "var(--red)", borderRadius: "50%", border: "1.5px solid var(--black)" }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", padding: "5px 10px", borderRadius: "var(--radius)", border: "1px solid var(--border)" }}
        onMouseEnter={e => e.currentTarget.style.background = "var(--bg3)"}
        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
      >
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--red)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12 }}>
          {user.name.charAt(0)}
        </div>
        <div>
          <p style={{ fontSize: 12, fontWeight: 600, color: "var(--white)", lineHeight: 1.2 }}>{user.name}</p>
          <p style={{ fontSize: 10, color: "var(--white3)", lineHeight: 1.2 }}>{user.role}</p>
        </div>
      </div>
    </div>
  </header>
);

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
const SimpleBarChart = ({ data, height = 100 }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height, paddingBottom: 20, position: "relative" }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, height: "100%" }}>
          <div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>
            <div style={{
              width: "100%", background: d.highlight ? "var(--red)" : "var(--bg4)",
              borderRadius: "4px 4px 0 0", height: `${(d.value / max) * 100}%`,
              minHeight: 4, transition: "height .5s", border: d.highlight ? "none" : "1px solid var(--border)"
            }} />
          </div>
          <span style={{ fontSize: 10, color: "var(--white3)", position: "absolute", bottom: 0 }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
};

const Dashboard = ({ clients, motos, orders, financial, stock }) => {
  const pendingOS = orders.filter(o => ["analise", "aguardando", "manutencao"].includes(o.status));
  const doneOS = orders.filter(o => o.status === "entregue");
  const todayRevenue = financial.filter(f => f.type === "in" && f.date === "2025-05-22").reduce((s, f) => s + f.value, 0);
  const totalIn = financial.filter(f => f.type === "in").reduce((s, f) => s + f.value, 0);
  const totalOut = financial.filter(f => f.type === "out").reduce((s, f) => s + f.value, 0);
  const lowStock = stock.filter(s => s.qty <= s.minQty);
  const chartData = [
    { label: "Jan", value: 4200 }, { label: "Fev", value: 3800 }, { label: "Mar", value: 5100 },
    { label: "Abr", value: 4700 }, { label: "Mai", value: totalIn, highlight: true },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
        <StatCard icon="motorbike" label="Motos em Serviço" value={pendingOS.length} sub="Ordens abertas" trend={12} />
        <StatCard icon="check" label="Serviços Finalizados" value={doneOS.length} sub="Este mês" color="#10B981" trend={8} />
        <StatCard icon="currency-dollar" label="Faturamento Hoje" value={fmt(todayRevenue)} sub={today()} color="#F59E0B" />
        <StatCard icon="users" label="Clientes Ativos" value={clients.length} sub="Cadastrados" color="#6366F1" trend={5} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>
        {/* Revenue chart */}
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontFamily: "var(--font-head)", fontSize: 16, fontWeight: 700, letterSpacing: ".04em" }}>Receita Mensal</h3>
            <Badge label="2025" color="var(--red2)" bg="var(--red-dim)" />
          </div>
          <SimpleBarChart data={chartData} height={120} />
          <div style={{ display: "flex", gap: 24, marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
            <div><p style={{ fontSize: 11, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em" }}>Entradas</p><p style={{ fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 700, color: "#10B981" }}>{fmt(totalIn)}</p></div>
            <div><p style={{ fontSize: 11, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em" }}>Saídas</p><p style={{ fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 700, color: "var(--red2)" }}>{fmt(totalOut)}</p></div>
            <div><p style={{ fontSize: 11, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em" }}>Saldo</p><p style={{ fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 700, color: totalIn - totalOut > 0 ? "#10B981" : "var(--red2)" }}>{fmt(totalIn - totalOut)}</p></div>
          </div>
        </Card>

        {/* Alerts */}
        <Card>
          <h3 style={{ fontFamily: "var(--font-head)", fontSize: 16, fontWeight: 700, letterSpacing: ".04em", marginBottom: 14 }}>Alertas</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {lowStock.length > 0 && (
              <div style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "var(--radius)", padding: "10px 12px" }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: "#F59E0B" }}>⚠ Estoque Baixo</p>
                <p style={{ fontSize: 12, color: "var(--white3)", marginTop: 3 }}>{lowStock.length} produto(s) abaixo do mínimo</p>
                {lowStock.slice(0, 2).map(s => <p key={s.id} style={{ fontSize: 11, color: "var(--white3)", marginTop: 2 }}>• {s.name}: {s.qty} un.</p>)}
              </div>
            )}
            {pendingOS.filter(o => o.status === "aguardando").map(o => (
              <div key={o.id} style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: "var(--radius)", padding: "10px 12px" }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: "#818CF8" }}>🔧 {o.num}</p>
                <p style={{ fontSize: 11, color: "var(--white3)", marginTop: 2 }}>{o.problem.slice(0, 40)}...</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {/* Recent OS */}
        <Card>
          <h3 style={{ fontFamily: "var(--font-head)", fontSize: 16, fontWeight: 700, letterSpacing: ".04em", marginBottom: 14 }}>Ordens Recentes</h3>
          {orders.slice(0, 4).map(o => {
            const client = clients.find(c => c.id === o.clientId);
            const st = OS_STATUSES[o.status];
            return (
              <div key={o.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "var(--white)" }}>{o.num}</p>
                  <p style={{ fontSize: 12, color: "var(--white3)" }}>{client?.name}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <Badge label={st.label} color={st.color} bg={st.bg} />
                  <p style={{ fontSize: 11, color: "var(--white3)", marginTop: 4 }}>{fmt(calcOS(o))}</p>
                </div>
              </div>
            );
          })}
        </Card>

        {/* Status breakdown */}
        <Card>
          <h3 style={{ fontFamily: "var(--font-head)", fontSize: 16, fontWeight: 700, letterSpacing: ".04em", marginBottom: 14 }}>Status das OS</h3>
          {Object.entries(OS_STATUSES).map(([key, st]) => {
            const count = orders.filter(o => o.status === key).length;
            const pct = orders.length ? Math.round((count / orders.length) * 100) : 0;
            return (
              <div key={key} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: "var(--white2)" }}>{st.label}</span>
                  <span style={{ fontSize: 12, color: "var(--white3)" }}>{count} ({pct}%)</span>
                </div>
                <div style={{ height: 5, background: "var(--bg4)", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: st.color, borderRadius: 3, transition: "width .8s" }} />
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
};

// ─── ORDENS DE SERVIÇO ────────────────────────────────────────────────────────
const OSPage = ({ orders, setOrders, clients, motos, stock }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modal, setModal] = useState(null);
  const [editOS, setEditOS] = useState(null);

  const filtered = orders.filter(o => {
    const cl = clients.find(c => c.id === o.clientId);
    const matchSearch = o.num.toLowerCase().includes(search.toLowerCase()) ||
      o.problem.toLowerCase().includes(search.toLowerCase()) ||
      (cl?.name.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === "all" || o.status === filter;
    return matchSearch && matchFilter;
  });

  const OSForm = ({ os, onSave }) => {
    const [form, setForm] = useState(os || {
      clientId: clients[0]?.id || 1, motoId: motos[0]?.id || 1,
      problem: "", diagnosis: "", parts: [], labor: 0, status: "analise"
    });
    const [newPart, setNewPart] = useState({ name: "", qty: 1, price: 0 });
    const clientMotos = motos.filter(m => m.clientId === form.clientId);
    const total = form.parts.reduce((s, p) => s + p.qty * p.price, 0) + Number(form.labor);

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Select label="Cliente" value={form.clientId} onChange={v => setForm({ ...form, clientId: Number(v), motoId: motos.find(m => m.clientId === Number(v))?.id })}
            options={clients.map(c => ({ value: c.id, label: c.name }))} />
          <Select label="Moto" value={form.motoId} onChange={v => setForm({ ...form, motoId: Number(v) })}
            options={clientMotos.map(m => ({ value: m.id, label: `${m.brand} ${m.model} (${m.plate})` }))} />
        </div>
        <Input label="Problema Relatado" value={form.problem} onChange={v => setForm({ ...form, problem: v })} placeholder="Descreva o problema" required />
        <Input label="Diagnóstico" value={form.diagnosis} onChange={v => setForm({ ...form, diagnosis: v })} placeholder="Diagnóstico técnico" />
        <Select label="Status" value={form.status} onChange={v => setForm({ ...form, status: v })}
          options={Object.entries(OS_STATUSES).map(([k, v]) => ({ value: k, label: v.label }))} />

        {/* Parts */}
        <div>
          <p style={{ fontSize: 12, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 8, fontWeight: 500 }}>Peças Utilizadas</p>
          {form.parts.map((p, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, background: "var(--bg3)", padding: "8px 10px", borderRadius: "var(--radius)", border: "1px solid var(--border)" }}>
              <span style={{ flex: 1, fontSize: 13 }}>{p.name}</span>
              <span style={{ color: "var(--white3)", fontSize: 12 }}>x{p.qty}</span>
              <span style={{ color: "#10B981", fontSize: 13, fontWeight: 600 }}>{fmt(p.qty * p.price)}</span>
              <Btn variant="icon" onClick={() => setForm({ ...form, parts: form.parts.filter((_, j) => j !== i) })}><Icon name="trash" size={13} /></Btn>
            </div>
          ))}
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            <Input value={newPart.name} onChange={v => setNewPart({ ...newPart, name: v })} placeholder="Nome da peça" style={{ flex: 2 }} />
            <Input value={newPart.qty} onChange={v => setNewPart({ ...newPart, qty: Number(v) })} type="number" placeholder="Qtd" style={{ width: 60 }} />
            <Input value={newPart.price} onChange={v => setNewPart({ ...newPart, price: Number(v) })} type="number" placeholder="Preço" style={{ width: 80 }} />
            <Btn variant="ghost" onClick={() => { if (newPart.name) { setForm({ ...form, parts: [...form.parts, { ...newPart }] }); setNewPart({ name: "", qty: 1, price: 0 }); } }}>
              <Icon name="plus" size={14} />
            </Btn>
          </div>
        </div>

        <Input label="Mão de Obra (R$)" value={form.labor} onChange={v => setForm({ ...form, labor: Number(v) })} type="number" />

        <div style={{ background: "var(--bg3)", borderRadius: "var(--radius)", padding: "12px 16px", border: "1px solid var(--border)", display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 600 }}>Total da OS</span>
          <span style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 700, color: "#10B981" }}>{fmt(total)}</span>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <Btn variant="ghost" onClick={() => setModal(null)}>Cancelar</Btn>
          <Btn variant="primary" onClick={() => onSave(form)}>
            <Icon name="check" size={14} /> Salvar OS
          </Btn>
        </div>
      </div>
    );
  };

  const saveOS = (form) => {
    if (editOS) {
      setOrders(orders.map(o => o.id === editOS.id ? { ...editOS, ...form, updated: new Date().toISOString().split("T")[0] } : o));
    } else {
      const num = `OS-${String(orders.length + 1).padStart(4, "0")}`;
      setOrders([...orders, { ...form, id: Date.now(), num, created: new Date().toISOString().split("T")[0], updated: new Date().toISOString().split("T")[0] }]);
    }
    setModal(null); setEditOS(null);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
          <Icon name="search" size={15} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--white3)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar OS, cliente, problema..."
            style={{ width: "100%", background: "var(--bg2)", border: "1px solid var(--border2)", borderRadius: "var(--radius)", padding: "9px 12px 9px 32px", color: "var(--white)", fontSize: 14 }} />
        </div>
        <select value={filter} onChange={e => setFilter(e.target.value)} style={{ background: "var(--bg2)", border: "1px solid var(--border2)", borderRadius: "var(--radius)", padding: "9px 12px", color: "var(--white)", fontSize: 13 }}>
          <option value="all">Todos os Status</option>
          {Object.entries(OS_STATUSES).map(([k, v]) => <option key={k} value={k} style={{ background: "var(--bg2)" }}>{v.label}</option>)}
        </select>
        <Btn variant="primary" onClick={() => { setEditOS(null); setModal("os"); }}>
          <Icon name="plus" size={15} /> Nova OS
        </Btn>
      </div>

      <Card style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead>
            <tr>
              <th>Nº OS</th><th>Cliente</th><th>Moto</th><th>Problema</th><th>Status</th><th>Total</th><th>Data</th><th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => {
              const cl = clients.find(c => c.id === o.clientId);
              const mt = motos.find(m => m.id === o.motoId);
              const st = OS_STATUSES[o.status];
              return (
                <tr key={o.id}>
                  <td><span style={{ fontFamily: "var(--font-head)", fontWeight: 700, color: "var(--red2)", fontSize: 14 }}>{o.num}</span></td>
                  <td><span style={{ fontWeight: 500 }}>{cl?.name}</span></td>
                  <td><span style={{ color: "var(--white3)" }}>{mt?.brand} {mt?.model}</span></td>
                  <td><span style={{ color: "var(--white2)", fontSize: 13 }}>{o.problem.slice(0, 40)}{o.problem.length > 40 ? "..." : ""}</span></td>
                  <td><Badge label={st.label} color={st.color} bg={st.bg} /></td>
                  <td><span style={{ fontWeight: 600, color: "#10B981" }}>{fmt(calcOS(o))}</span></td>
                  <td><span style={{ color: "var(--white3)", fontSize: 12 }}>{o.updated}</span></td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Btn variant="icon" onClick={() => { setEditOS(o); setModal("os"); }}><Icon name="edit" size={13} /></Btn>
                      <Btn variant="icon" onClick={() => setModal({ type: "view", os: o })}><Icon name="eye" size={13} /></Btn>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: "center", color: "var(--white3)" }}>
            <Icon name="clipboard-x" size={40} />
            <p style={{ marginTop: 10 }}>Nenhuma OS encontrada</p>
          </div>
        )}
      </Card>

      {modal === "os" && (
        <Modal title={editOS ? `Editar ${editOS.num}` : "Nova Ordem de Serviço"} onClose={() => { setModal(null); setEditOS(null); }} width={640}>
          <OSForm os={editOS} onSave={saveOS} />
        </Modal>
      )}

      {modal?.type === "view" && (
        <Modal title={`Detalhes — ${modal.os.num}`} onClose={() => setModal(null)} width={580}>
          {(() => {
            const o = modal.os;
            const cl = clients.find(c => c.id === o.clientId);
            const mt = motos.find(m => m.id === o.motoId);
            const st = OS_STATUSES[o.status];
            return (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ background: "var(--bg3)", borderRadius: "var(--radius)", padding: "12px 14px" }}>
                    <p style={{ fontSize: 11, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em" }}>Cliente</p>
                    <p style={{ fontSize: 14, fontWeight: 600, marginTop: 3 }}>{cl?.name}</p>
                    <p style={{ fontSize: 12, color: "var(--white3)" }}>{cl?.phone}</p>
                  </div>
                  <div style={{ background: "var(--bg3)", borderRadius: "var(--radius)", padding: "12px 14px" }}>
                    <p style={{ fontSize: 11, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em" }}>Moto</p>
                    <p style={{ fontSize: 14, fontWeight: 600, marginTop: 3 }}>{mt?.brand} {mt?.model}</p>
                    <p style={{ fontSize: 12, color: "var(--white3)" }}>{mt?.plate} — {mt?.year}</p>
                  </div>
                </div>
                <div style={{ background: "var(--bg3)", borderRadius: "var(--radius)", padding: "12px 14px" }}>
                  <p style={{ fontSize: 11, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 5 }}>Problema</p>
                  <p style={{ fontSize: 14 }}>{o.problem}</p>
                </div>
                {o.diagnosis && <div style={{ background: "var(--bg3)", borderRadius: "var(--radius)", padding: "12px 14px" }}>
                  <p style={{ fontSize: 11, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 5 }}>Diagnóstico</p>
                  <p style={{ fontSize: 14 }}>{o.diagnosis}</p>
                </div>}
                {o.parts.length > 0 && (
                  <div>
                    <p style={{ fontSize: 12, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 8, fontWeight: 500 }}>Peças</p>
                    {o.parts.map((p, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                        <span style={{ fontSize: 13 }}>{p.name} x{p.qty}</span>
                        <span style={{ fontSize: 13, fontWeight: 600 }}>{fmt(p.qty * p.price)}</span>
                      </div>
                    ))}
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                      <span style={{ fontSize: 13 }}>Mão de obra</span>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{fmt(o.labor)}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0" }}>
                      <span style={{ fontWeight: 700, fontSize: 15 }}>Total</span>
                      <span style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 700, color: "#10B981" }}>{fmt(calcOS(o))}</span>
                    </div>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Badge label={st.label} color={st.color} bg={st.bg} />
                  <Btn variant="ghost" onClick={() => {
                    const text = `OS: ${o.num}\nCliente: ${cl?.name}\nMoto: ${mt?.brand} ${mt?.model}\nProblema: ${o.problem}\nTotal: ${fmt(calcOS(o))}\nStatus: ${st.label}`;
                    navigator.clipboard?.writeText(text);
                    alert("Resumo copiado para área de transferência!");
                  }}>
                    <Icon name="copy" size={14} /> Copiar Resumo
                  </Btn>
                </div>
              </div>
            );
          })()}
        </Modal>
      )}
    </div>
  );
};

// ─── CLIENTES ─────────────────────────────────────────────────────────────────
const ClientesPage = ({ clients, setClients, motos, orders }) => {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [editClient, setEditClient] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", cpf: "", address: "", obs: "" });

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) || c.cpf.includes(search)
  );

  const openEdit = (c) => { setEditClient(c); setForm({ ...c }); setModal("form"); };
  const openNew = () => { setEditClient(null); setForm({ name: "", phone: "", cpf: "", address: "", obs: "" }); setModal("form"); };

  const save = () => {
    if (!form.name) return;
    if (editClient) {
      setClients(clients.map(c => c.id === editClient.id ? { ...editClient, ...form } : c));
    } else {
      setClients([...clients, { ...form, id: Date.now(), motos: [], since: new Date().toISOString().split("T")[0] }]);
    }
    setModal(null);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ flex: 1, position: "relative" }}>
          <Icon name="search" size={15} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--white3)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nome, telefone ou CPF..."
            style={{ width: "100%", background: "var(--bg2)", border: "1px solid var(--border2)", borderRadius: "var(--radius)", padding: "9px 12px 9px 32px", color: "var(--white)", fontSize: 14 }} />
        </div>
        <Btn variant="primary" onClick={openNew}><Icon name="user-plus" size={15} /> Novo Cliente</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
        {filtered.map(c => {
          const clientMotos = motos.filter(m => m.clientId === c.id);
          const clientOS = orders.filter(o => o.clientId === c.id);
          const totalSpent = clientOS.reduce((s, o) => s + calcOS(o), 0);
          return (
            <Card key={c.id} style={{ cursor: "pointer" }}
              onClick={() => setModal({ type: "view", client: c })}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--red)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 700, color: "#fff", flexShrink: 0 }}>
                  {c.name.charAt(0)}{c.name.split(" ")[1]?.charAt(0) || ""}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 600, fontSize: 14, color: "var(--white)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</p>
                  <p style={{ fontSize: 12, color: "var(--white3)" }}>{c.phone}</p>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {[
                  { label: "Motos", value: clientMotos.length },
                  { label: "OS Total", value: clientOS.length },
                  { label: "Gasto", value: fmt(totalSpent).replace("R$ ", "") },
                ].map(s => (
                  <div key={s.label} style={{ background: "var(--bg3)", borderRadius: 8, padding: "8px 10px", textAlign: "center" }}>
                    <p style={{ fontFamily: "var(--font-head)", fontSize: 16, fontWeight: 700, color: "var(--white)" }}>{s.value}</p>
                    <p style={{ fontSize: 10, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".04em" }}>{s.label}</p>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 6, marginTop: 12 }}>
                <Btn variant="icon" onClick={e => { e.stopPropagation(); openEdit(c); }}><Icon name="edit" size={13} /></Btn>
                <Btn variant="icon" onClick={e => { e.stopPropagation(); window.open(`https://wa.me/55${c.phone.replace(/\D/g, "")}`); }}>
                  <Icon name="brand-whatsapp" size={13} style={{ color: "#25D366" }} />
                </Btn>
              </div>
            </Card>
          );
        })}
      </div>

      {modal === "form" && (
        <Modal title={editClient ? "Editar Cliente" : "Novo Cliente"} onClose={() => setModal(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Input label="Nome Completo" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="João da Silva" required />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Input label="Telefone / WhatsApp" value={form.phone} onChange={v => setForm({ ...form, phone: v })} placeholder="(11) 99999-9999" />
              <Input label="CPF" value={form.cpf} onChange={v => setForm({ ...form, cpf: v })} placeholder="000.000.000-00" />
            </div>
            <Input label="Endereço" value={form.address} onChange={v => setForm({ ...form, address: v })} placeholder="Rua, número, bairro, cidade" />
            <div>
              <label style={{ fontSize: 12, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".04em", fontWeight: 500, display: "block", marginBottom: 5 }}>Observações</label>
              <textarea value={form.obs} onChange={e => setForm({ ...form, obs: e.target.value })} rows={3} placeholder="Informações adicionais..."
                style={{ width: "100%", background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: "var(--radius)", padding: "9px 12px", color: "var(--white)", fontSize: 14, resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <Btn variant="ghost" onClick={() => setModal(null)}>Cancelar</Btn>
              <Btn variant="primary" onClick={save}><Icon name="check" size={14} /> Salvar</Btn>
            </div>
          </div>
        </Modal>
      )}

      {modal?.type === "view" && (
        <Modal title="Ficha do Cliente" onClose={() => setModal(null)}>
          {(() => {
            const c = modal.client;
            const clientMotos = motos.filter(m => m.clientId === c.id);
            const clientOS = orders.filter(o => o.clientId === c.id);
            return (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--red)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-head)", fontSize: 22, fontWeight: 700, color: "#fff" }}>
                    {c.name.charAt(0)}{c.name.split(" ")[1]?.charAt(0) || ""}
                  </div>
                  <div>
                    <p style={{ fontSize: 18, fontWeight: 700, fontFamily: "var(--font-head)", letterSpacing: ".04em" }}>{c.name}</p>
                    <p style={{ fontSize: 12, color: "var(--white3)" }}>Cliente desde {c.since}</p>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {[["Telefone", c.phone], ["CPF", c.cpf], ["Endereço", c.address], ["Obs", c.obs || "—"]].map(([l, v]) => (
                    <div key={l} style={{ background: "var(--bg3)", borderRadius: "var(--radius)", padding: "10px 12px" }}>
                      <p style={{ fontSize: 10, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em" }}>{l}</p>
                      <p style={{ fontSize: 13, marginTop: 3 }}>{v}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <p style={{ fontSize: 12, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 8, fontWeight: 500 }}>Motos Cadastradas</p>
                  {clientMotos.map(m => (
                    <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                      <Icon name="motorbike" size={16} style={{ color: "var(--white3)" }} />
                      <span style={{ flex: 1, fontSize: 13 }}>{m.brand} {m.model} {m.year}</span>
                      <span style={{ fontSize: 12, color: "var(--white3)" }}>{m.plate}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn variant="ghost" onClick={() => { setModal(null); openEdit(c); }}><Icon name="edit" size={14} /> Editar</Btn>
                  <Btn variant="ghost" onClick={() => window.open(`https://wa.me/55${c.phone.replace(/\D/g, "")}`)} style={{ color: "#25D366" }}>
                    <Icon name="brand-whatsapp" size={14} /> WhatsApp
                  </Btn>
                </div>
              </div>
            );
          })()}
        </Modal>
      )}
    </div>
  );
};

// ─── MOTOS ────────────────────────────────────────────────────────────────────
const MotosPage = ({ motos, setMotos, clients, orders }) => {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [editMoto, setEditMoto] = useState(null);
  const [form, setForm] = useState({ clientId: 1, brand: "", model: "", year: 2024, plate: "", km: 0, color: "", obs: "" });

  const filtered = motos.filter(m => {
    const cl = clients.find(c => c.id === m.clientId);
    return m.brand.toLowerCase().includes(search.toLowerCase()) ||
      m.model.toLowerCase().includes(search.toLowerCase()) ||
      m.plate.toLowerCase().includes(search.toLowerCase()) ||
      cl?.name.toLowerCase().includes(search.toLowerCase());
  });

  const save = () => {
    if (!form.brand || !form.model) return;
    if (editMoto) {
      setMotos(motos.map(m => m.id === editMoto.id ? { ...editMoto, ...form } : m));
    } else {
      setMotos([...motos, { ...form, id: Date.now() }]);
    }
    setModal(null); setEditMoto(null);
  };

  const BRANDS = ["Honda", "Yamaha", "Kawasaki", "Suzuki", "BMW", "Ducati", "Harley-Davidson", "KTM", "Triumph", "Royal Enfield", "Outro"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ flex: 1, position: "relative" }}>
          <Icon name="search" size={15} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--white3)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por marca, modelo, placa ou dono..."
            style={{ width: "100%", background: "var(--bg2)", border: "1px solid var(--border2)", borderRadius: "var(--radius)", padding: "9px 12px 9px 32px", color: "var(--white)", fontSize: 14 }} />
        </div>
        <Btn variant="primary" onClick={() => { setEditMoto(null); setForm({ clientId: clients[0]?.id || 1, brand: "", model: "", year: 2024, plate: "", km: 0, color: "", obs: "" }); setModal("form"); }}>
          <Icon name="plus" size={15} /> Nova Moto
        </Btn>
      </div>

      <Card style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead><tr><th>Moto</th><th>Placa</th><th>Ano / KM</th><th>Proprietário</th><th>Cor</th><th>OS Abertas</th><th></th></tr></thead>
          <tbody>
            {filtered.map(m => {
              const cl = clients.find(c => c.id === m.clientId);
              const openOS = orders.filter(o => o.motoId === m.id && !["entregue"].includes(o.status));
              return (
                <tr key={m.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--bg4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon name="motorbike" size={18} style={{ color: "var(--red2)" }} />
                      </div>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: 13 }}>{m.brand} {m.model}</p>
                      </div>
                    </div>
                  </td>
                  <td><span style={{ fontFamily: "var(--font-head)", fontWeight: 700, letterSpacing: ".08em", color: "var(--white2)", fontSize: 14 }}>{m.plate}</span></td>
                  <td><span style={{ color: "var(--white3)", fontSize: 12 }}>{m.year} / {m.km.toLocaleString("pt-BR")} km</span></td>
                  <td><span style={{ fontSize: 13 }}>{cl?.name}</span></td>
                  <td><span style={{ fontSize: 12, color: "var(--white3)" }}>{m.color}</span></td>
                  <td>
                    {openOS.length > 0
                      ? <Badge label={`${openOS.length} aberta(s)`} color="var(--red2)" bg="var(--red-dim)" />
                      : <Badge label="Em dia" color="#10B981" bg="rgba(16,185,129,0.12)" />}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Btn variant="icon" onClick={() => { setEditMoto(m); setForm({ ...m }); setModal("form"); }}><Icon name="edit" size={13} /></Btn>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      {modal === "form" && (
        <Modal title={editMoto ? "Editar Moto" : "Nova Moto"} onClose={() => setModal(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Select label="Proprietário" value={form.clientId} onChange={v => setForm({ ...form, clientId: Number(v) })}
              options={clients.map(c => ({ value: c.id, label: c.name }))} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Select label="Marca" value={form.brand} onChange={v => setForm({ ...form, brand: v })}
                options={[{ value: "", label: "Selecione..." }, ...BRANDS.map(b => ({ value: b, label: b }))]} />
              <Input label="Modelo" value={form.model} onChange={v => setForm({ ...form, model: v })} placeholder="CB 500F" required />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              <Input label="Ano" value={form.year} onChange={v => setForm({ ...form, year: Number(v) })} type="number" />
              <Input label="Placa" value={form.plate} onChange={v => setForm({ ...form, plate: v.toUpperCase() })} placeholder="ABC-1D23" />
              <Input label="Cor" value={form.color} onChange={v => setForm({ ...form, color: v })} placeholder="Vermelho" />
            </div>
            <Input label="Quilometragem" value={form.km} onChange={v => setForm({ ...form, km: Number(v) })} type="number" />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <Btn variant="ghost" onClick={() => setModal(null)}>Cancelar</Btn>
              <Btn variant="primary" onClick={save}><Icon name="check" size={14} /> Salvar</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── ESTOQUE ──────────────────────────────────────────────────────────────────
const EstoquePage = ({ stock, setStock }) => {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ name: "", sku: "", qty: 0, minQty: 5, price: 0, supplier: "", category: "Motor" });

  const CATEGORIES = ["Lubrificantes", "Filtros", "Freios", "Elétrica", "Motor", "Suspensão", "Cabos", "Pneus", "Carroceria", "Outros"];

  const filtered = stock.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.sku.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  const save = () => {
    if (!form.name) return;
    if (editItem) {
      setStock(stock.map(s => s.id === editItem.id ? { ...editItem, ...form } : s));
    } else {
      setStock([...stock, { ...form, id: Date.now() }]);
    }
    setModal(null); setEditItem(null);
  };

  const totalValue = stock.reduce((s, i) => s + i.qty * i.price, 0);
  const lowCount = stock.filter(s => s.qty <= s.minQty).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
        <StatCard icon="package" label="Total de Itens" value={stock.length} color="var(--red)" />
        <StatCard icon="alert-triangle" label="Estoque Baixo" value={lowCount} color="#F59E0B" />
        <StatCard icon="currency-dollar" label="Valor em Estoque" value={fmt(totalValue)} color="#10B981" />
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ flex: 1, position: "relative" }}>
          <Icon name="search" size={15} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--white3)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar peça, SKU ou categoria..."
            style={{ width: "100%", background: "var(--bg2)", border: "1px solid var(--border2)", borderRadius: "var(--radius)", padding: "9px 12px 9px 32px", color: "var(--white)", fontSize: 14 }} />
        </div>
        <Btn variant="primary" onClick={() => { setEditItem(null); setForm({ name: "", sku: "", qty: 0, minQty: 5, price: 0, supplier: "", category: "Motor" }); setModal("form"); }}>
          <Icon name="plus" size={15} /> Novo Item
        </Btn>
      </div>

      <Card style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead><tr><th>SKU</th><th>Nome</th><th>Categoria</th><th>Estoque</th><th>Preço Unit.</th><th>Valor Total</th><th>Fornecedor</th><th></th></tr></thead>
          <tbody>
            {filtered.map(s => {
              const low = s.qty <= s.minQty;
              return (
                <tr key={s.id}>
                  <td><code style={{ fontSize: 11, color: "var(--white3)", background: "var(--bg4)", padding: "2px 6px", borderRadius: 4 }}>{s.sku}</code></td>
                  <td><span style={{ fontWeight: 500, fontSize: 13 }}>{s.name}</span></td>
                  <td><Badge label={s.category} color="var(--white2)" bg="var(--bg4)" /></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontWeight: 700, color: low ? "#F59E0B" : "var(--white)", fontSize: 15, fontFamily: "var(--font-head)" }}>{s.qty}</span>
                      <span style={{ fontSize: 11, color: "var(--white3)" }}>/ mín {s.minQty}</span>
                      {low && <span className="pulse" style={{ width: 6, height: 6, background: "#F59E0B", borderRadius: "50%" }} />}
                    </div>
                  </td>
                  <td><span style={{ fontSize: 13 }}>{fmt(s.price)}</span></td>
                  <td><span style={{ fontWeight: 600, color: "#10B981" }}>{fmt(s.qty * s.price)}</span></td>
                  <td><span style={{ fontSize: 12, color: "var(--white3)" }}>{s.supplier}</span></td>
                  <td>
                    <div style={{ display: "flex", gap: 5 }}>
                      <Btn variant="icon" title="Entrada" onClick={() => { const q = Number(prompt("Quantidade de entrada:")); if (q > 0) setStock(stock.map(i => i.id === s.id ? { ...i, qty: i.qty + q } : i)); }}><Icon name="plus" size={13} /></Btn>
                      <Btn variant="icon" title="Saída" onClick={() => { const q = Number(prompt("Quantidade de saída:")); if (q > 0 && q <= s.qty) setStock(stock.map(i => i.id === s.id ? { ...i, qty: i.qty - q } : i)); }}><Icon name="minus" size={13} /></Btn>
                      <Btn variant="icon" onClick={() => { setEditItem(s); setForm({ ...s }); setModal("form"); }}><Icon name="edit" size={13} /></Btn>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      {modal === "form" && (
        <Modal title={editItem ? "Editar Item" : "Novo Item de Estoque"} onClose={() => setModal(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Input label="Nome do Produto" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Óleo Motor 10W40" required />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Input label="SKU" value={form.sku} onChange={v => setForm({ ...form, sku: v })} placeholder="OLE-001" />
              <Select label="Categoria" value={form.category} onChange={v => setForm({ ...form, category: v })}
                options={CATEGORIES.map(c => ({ value: c, label: c }))} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              <Input label="Quantidade" value={form.qty} onChange={v => setForm({ ...form, qty: Number(v) })} type="number" />
              <Input label="Qtd Mínima" value={form.minQty} onChange={v => setForm({ ...form, minQty: Number(v) })} type="number" />
              <Input label="Preço Unitário" value={form.price} onChange={v => setForm({ ...form, price: Number(v) })} type="number" />
            </div>
            <Input label="Fornecedor" value={form.supplier} onChange={v => setForm({ ...form, supplier: v })} placeholder="Nome do fornecedor" />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <Btn variant="ghost" onClick={() => setModal(null)}>Cancelar</Btn>
              <Btn variant="primary" onClick={save}><Icon name="check" size={14} /> Salvar</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── FINANCEIRO ───────────────────────────────────────────────────────────────
const FinanceiroPage = ({ financial, setFinancial }) => {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ type: "in", desc: "", value: 0, date: new Date().toISOString().split("T")[0], category: "Serviço" });

  const totalIn = financial.filter(f => f.type === "in").reduce((s, f) => s + f.value, 0);
  const totalOut = financial.filter(f => f.type === "out").reduce((s, f) => s + f.value, 0);
  const balance = totalIn - totalOut;

  const categories = [...new Set(financial.map(f => f.category))];

  const save = () => {
    if (!form.desc || !form.value) return;
    setFinancial([...financial, { ...form, id: Date.now(), value: Number(form.value) }]);
    setForm({ type: "in", desc: "", value: 0, date: new Date().toISOString().split("T")[0], category: "Serviço" });
    setModal(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        <StatCard icon="trending-up" label="Total Entradas" value={fmt(totalIn)} color="#10B981" trend={15} />
        <StatCard icon="trending-down" label="Total Saídas" value={fmt(totalOut)} color="var(--red)" />
        <StatCard icon="wallet" label="Saldo" value={fmt(balance)} color={balance >= 0 ? "#10B981" : "var(--red)"} sub={balance >= 0 ? "Positivo" : "Negativo"} />
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Btn variant="primary" onClick={() => setModal(true)}><Icon name="plus" size={15} /> Lançamento</Btn>
      </div>

      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h3 style={{ fontFamily: "var(--font-head)", fontSize: 16, fontWeight: 700, letterSpacing: ".04em" }}>Extrato</h3>
        </div>
        <table>
          <thead><tr><th>Data</th><th>Descrição</th><th>Categoria</th><th>Tipo</th><th>Valor</th></tr></thead>
          <tbody>
            {[...financial].reverse().map(f => (
              <tr key={f.id}>
                <td><span style={{ fontSize: 12, color: "var(--white3)" }}>{f.date}</span></td>
                <td><span style={{ fontSize: 13 }}>{f.desc}</span></td>
                <td><Badge label={f.category} color="var(--white2)" bg="var(--bg4)" /></td>
                <td>
                  {f.type === "in"
                    ? <Badge label="Entrada" color="#10B981" bg="rgba(16,185,129,0.12)" />
                    : <Badge label="Saída" color="var(--red2)" bg="var(--red-dim)" />}
                </td>
                <td><span style={{ fontWeight: 700, fontSize: 14, color: f.type === "in" ? "#10B981" : "var(--red2)", fontFamily: "var(--font-head)" }}>
                  {f.type === "in" ? "+" : "-"}{fmt(f.value)}
                </span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {modal && (
        <Modal title="Novo Lançamento" onClose={() => setModal(false)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <button onClick={() => setForm({ ...form, type: "in" })} style={{
                padding: "10px", borderRadius: "var(--radius)", fontWeight: 600, fontSize: 13,
                background: form.type === "in" ? "rgba(16,185,129,0.2)" : "var(--bg3)",
                border: form.type === "in" ? "1px solid rgba(16,185,129,0.4)" : "1px solid var(--border)",
                color: form.type === "in" ? "#10B981" : "var(--white3)"
              }}>▲ Entrada</button>
              <button onClick={() => setForm({ ...form, type: "out" })} style={{
                padding: "10px", borderRadius: "var(--radius)", fontWeight: 600, fontSize: 13,
                background: form.type === "out" ? "var(--red-dim)" : "var(--bg3)",
                border: form.type === "out" ? "1px solid rgba(220,38,38,0.4)" : "1px solid var(--border)",
                color: form.type === "out" ? "var(--red2)" : "var(--white3)"
              }}>▼ Saída</button>
            </div>
            <Input label="Descrição" value={form.desc} onChange={v => setForm({ ...form, desc: v })} placeholder="Descrição do lançamento" required />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Input label="Valor (R$)" value={form.value} onChange={v => setForm({ ...form, value: v })} type="number" />
              <Input label="Data" value={form.date} onChange={v => setForm({ ...form, date: v })} type="date" />
            </div>
            <Select label="Categoria" value={form.category} onChange={v => setForm({ ...form, category: v })}
              options={["Serviço", "Peça", "Fixo", "Estoque", "Equipamento", "Outro"].map(c => ({ value: c, label: c }))} />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <Btn variant="ghost" onClick={() => setModal(false)}>Cancelar</Btn>
              <Btn variant="primary" onClick={save}><Icon name="check" size={14} /> Salvar</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── AGENDA ───────────────────────────────────────────────────────────────────
const AgendaPage = ({ agenda, setAgenda, clients, motos }) => {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ clientId: 1, motoId: 1, service: "", date: new Date().toISOString().split("T")[0], time: "09:00", mechanic: "João", status: "pending" });

  const days = ["2025-05-26", "2025-05-27", "2025-05-28", "2025-05-29", "2025-05-30"];
  const dayNames = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

  const save = () => {
    if (!form.service) return;
    setAgenda([...agenda, { ...form, id: Date.now(), clientId: Number(form.clientId), motoId: Number(form.motoId) }]);
    setModal(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Btn variant="icon"><Icon name="chevron-left" size={16} /></Btn>
          <span style={{ fontFamily: "var(--font-head)", fontSize: 16, fontWeight: 700, letterSpacing: ".04em" }}>Semana 26–30 Mai 2025</span>
          <Btn variant="icon"><Icon name="chevron-right" size={16} /></Btn>
        </div>
        <Btn variant="primary" onClick={() => setModal(true)}><Icon name="plus" size={15} /> Agendamento</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
        {days.map((day, di) => {
          const dayAgenda = agenda.filter(a => a.date === day);
          return (
            <Card key={day} style={{ padding: 12, minHeight: 160 }}>
              <p style={{ fontSize: 11, color: "var(--white3)", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>{dayNames[di]}</p>
              <p style={{ fontFamily: "var(--font-head)", fontSize: 22, fontWeight: 700, color: "var(--white)", marginBottom: 12 }}>{day.split("-")[2]}</p>
              {dayAgenda.map(a => {
                const cl = clients.find(c => c.id === a.clientId);
                return (
                  <div key={a.id} style={{
                    background: a.status === "confirmed" ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)",
                    border: `1px solid ${a.status === "confirmed" ? "rgba(16,185,129,0.2)" : "rgba(245,158,11,0.2)"}`,
                    borderRadius: 6, padding: "7px 9px", marginBottom: 6
                  }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: a.status === "confirmed" ? "#10B981" : "#F59E0B" }}>{a.time}</p>
                    <p style={{ fontSize: 11, color: "var(--white2)", marginTop: 2, lineHeight: 1.3 }}>{cl?.name?.split(" ")[0]}</p>
                    <p style={{ fontSize: 10, color: "var(--white3)", marginTop: 1, lineHeight: 1.3 }}>{a.service.slice(0, 25)}</p>
                  </div>
                );
              })}
              {dayAgenda.length === 0 && <p style={{ fontSize: 11, color: "var(--white3)", fontStyle: "italic" }}>Livre</p>}
            </Card>
          );
        })}
      </div>

      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border)" }}>
          <h3 style={{ fontFamily: "var(--font-head)", fontSize: 15, fontWeight: 700, letterSpacing: ".04em" }}>Todos os Agendamentos</h3>
        </div>
        <table>
          <thead><tr><th>Data / Hora</th><th>Cliente</th><th>Serviço</th><th>Mecânico</th><th>Status</th></tr></thead>
          <tbody>
            {[...agenda].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)).map(a => {
              const cl = clients.find(c => c.id === a.clientId);
              return (
                <tr key={a.id}>
                  <td><span style={{ fontWeight: 600, fontSize: 13 }}>{a.date}</span><span style={{ color: "var(--white3)", marginLeft: 8 }}>{a.time}</span></td>
                  <td>{cl?.name}</td>
                  <td>{a.service}</td>
                  <td><span style={{ fontSize: 12, color: "var(--white3)" }}>{a.mechanic}</span></td>
                  <td>
                    {a.status === "confirmed"
                      ? <Badge label="Confirmado" color="#10B981" bg="rgba(16,185,129,0.12)" />
                      : <Badge label="Pendente" color="#F59E0B" bg="rgba(245,158,11,0.12)" />}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      {modal && (
        <Modal title="Novo Agendamento" onClose={() => setModal(false)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Select label="Cliente" value={form.clientId} onChange={v => setForm({ ...form, clientId: Number(v) })}
              options={clients.map(c => ({ value: c.id, label: c.name }))} />
            <Input label="Serviço" value={form.service} onChange={v => setForm({ ...form, service: v })} placeholder="Revisão, troca de óleo..." required />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Input label="Data" value={form.date} onChange={v => setForm({ ...form, date: v })} type="date" />
              <Input label="Hora" value={form.time} onChange={v => setForm({ ...form, time: v })} type="time" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Select label="Mecânico" value={form.mechanic} onChange={v => setForm({ ...form, mechanic: v })}
                options={[{ value: "João", label: "João" }, { value: "Pedro", label: "Pedro" }, { value: "Atendente", label: "Atendente" }]} />
              <Select label="Status" value={form.status} onChange={v => setForm({ ...form, status: v })}
                options={[{ value: "pending", label: "Pendente" }, { value: "confirmed", label: "Confirmado" }]} />
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <Btn variant="ghost" onClick={() => setModal(false)}>Cancelar</Btn>
              <Btn variant="primary" onClick={save}><Icon name="check" size={14} /> Agendar</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── LOGIN ────────────────────────────────────────────────────────────────────
const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("admin@almeidamoto.com");
  const [pass, setPass] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = () => {
    setLoading(true);
    setTimeout(() => {
      if (email && pass) {
        onLogin({ name: "Carlos Almeida", role: "Administrador", email });
      } else {
        setErr("Email ou senha inválidos.");
        setLoading(false);
      }
    }, 900);
  };

  return (
    <div style={{
      minHeight: "100vh", background: "var(--black)", display: "flex", alignItems: "center", justifyContent: "center",
      backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(220,38,38,0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(220,38,38,0.03) 0%, transparent 50%)"
    }}>
      <div className="animate-in" style={{ width: "100%", maxWidth: 400, padding: 20 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: "var(--red)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <Icon name="motorbike" size={30} />
          </div>
          <h1 style={{ fontFamily: "var(--font-head)", fontSize: 28, fontWeight: 700, color: "var(--white)", letterSpacing: ".05em" }}>ALMEIDA</h1>
          <p style={{ color: "var(--white3)", fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", marginTop: 2 }}>Moto Peças</p>
        </div>

        <Card style={{ background: "var(--bg2)" }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: "var(--white)" }}>Acesso ao Sistema</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Input label="Email" value={email} onChange={setEmail} type="email" placeholder="seu@email.com" />
            <Input label="Senha" value={pass} onChange={setPass} type="password" placeholder="••••••••" />
            {err && <p style={{ color: "var(--red2)", fontSize: 12 }}>{err}</p>}
            <Btn variant="primary" onClick={submit} disabled={loading} style={{ width: "100%", justifyContent: "center", padding: 12, marginTop: 4 }}>
              {loading ? <><Icon name="loader-2" size={15} /> Entrando...</> : <><Icon name="login" size={15} /> Entrar</>}
            </Btn>
          </div>
          <p style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: "var(--white3)" }}>
            <span style={{ color: "var(--red2)", cursor: "pointer", textDecoration: "underline" }}>Esqueceu a senha?</span>
          </p>
        </Card>

        <p style={{ textAlign: "center", marginTop: 16, fontSize: 11, color: "var(--white3)" }}>
          Credenciais de demo: admin@almeidamoto.com / admin123
        </p>
      </div>
    </div>
  );
};

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [clients, setClients] = useState(MOCK_CLIENTS);
  const [motos, setMotos] = useState(MOCK_MOTOS);
  const [orders, setOrders] = useState(MOCK_OS);
  const [stock, setStock] = useState(MOCK_STOCK);
  const [financial, setFinancial] = useState(MOCK_FINANCIAL);
  const [agenda, setAgenda] = useState(MOCK_AGENDA);

  if (!user) return <><G /><LoginPage onLogin={setUser} /></>;

  const PAGE_TITLES = {
    dashboard: "Dashboard", os: "Ordens de Serviço", clientes: "Clientes",
    motos: "Motos", estoque: "Estoque", financeiro: "Financeiro", agenda: "Agenda"
  };

  const renderPage = () => {
    const props = { clients, setClients, motos, setMotos, orders, setOrders, stock, setStock, financial, setFinancial, agenda, setAgenda };
    switch (active) {
      case "dashboard": return <Dashboard {...props} />;
      case "os": return <OSPage {...props} />;
      case "clientes": return <ClientesPage {...props} />;
      case "motos": return <MotosPage {...props} />;
      case "estoque": return <EstoquePage {...props} />;
      case "financeiro": return <FinanceiroPage {...props} />;
      case "agenda": return <AgendaPage {...props} />;
      default: return <Dashboard {...props} />;
    }
  };

  return (
    <>
      <G />
      <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
        <Sidebar active={active} setActive={setActive} collapsed={collapsed} setCollapsed={setCollapsed} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <Topbar title={PAGE_TITLES[active]} user={user} />
          <main style={{ flex: 1, overflow: "auto", padding: 24 }}>
            {renderPage()}
          </main>
        </div>
      </div>
    </>
  );
}
