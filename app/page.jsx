'use client';

import { useMemo, useState } from 'react';

const navItems = [
  { id: 'inicio', label: 'Início' },
  { id: 'lotes', label: 'Lotes' },
  { id: 'simular', label: 'Simular' },
  { id: 'obra', label: 'Obra' },
  { id: 'marketplace', label: 'Market' },
  { id: 'gestao', label: 'Gestão' }
];

const lots = [
  { id: 'A01', quadra: 'A', area: 312, price: 286000, status: 'disponível', x: 8, y: 16, view: 'Praça linear', slope: 'leve aclive' },
  { id: 'A02', quadra: 'A', area: 330, price: 308000, status: 'reservado', x: 23, y: 16, view: 'Alameda principal', slope: 'plano' },
  { id: 'A03', quadra: 'A', area: 360, price: 327600, status: 'disponível', x: 38, y: 16, view: 'Clube e lago', slope: 'plano' },
  { id: 'A04', quadra: 'A', area: 350, price: 321000, status: 'vendido', x: 53, y: 16, view: 'Rua calma', slope: 'leve declive' },
  { id: 'B09', quadra: 'B', area: 384, price: 349000, status: 'disponível', x: 15, y: 42, view: 'Esquina verde', slope: 'plano' },
  { id: 'B10', quadra: 'B', area: 402, price: 374000, status: 'disponível', x: 31, y: 42, view: 'Lago', slope: 'leve aclive' },
  { id: 'B11', quadra: 'B', area: 376, price: 352000, status: 'reservado', x: 47, y: 42, view: 'Praça', slope: 'plano' },
  { id: 'C14', quadra: 'C', area: 420, price: 412000, status: 'disponível', x: 64, y: 50, view: 'Clube', slope: 'plano' },
  { id: 'C15', quadra: 'C', area: 390, price: 389000, status: 'vendido', x: 75, y: 36, view: 'Portaria', slope: 'leve aclive' }
];

const houses = [
  { id: 'essencial', name: 'Casa Essencial', area: '95 m²', build: 352000, tag: 'compacta e eficiente', bedrooms: 2 },
  { id: 'jardim', name: 'Casa Jardim', area: '125 m²', build: 512000, tag: 'integração com quintal', bedrooms: 3 },
  { id: 'resort', name: 'Casa Resort', area: '160 m²', build: 736000, tag: 'varanda, piscina e lazer', bedrooms: 3 },
  { id: 'horizonte', name: 'Casa Horizonte', area: '210 m²', build: 1130000, tag: 'sobrado premium', bedrooms: 4 }
];

const milestones = [
  { title: 'Projeto aprovado', status: 'concluído', date: '10 mai' },
  { title: 'Fundação', status: 'concluído', date: '28 mai' },
  { title: 'Alvenaria', status: 'em andamento', date: '12 jun' },
  { title: 'Instalações', status: 'próximo', date: '05 jul' },
  { title: 'Acabamento', status: 'próximo', date: '20 ago' }
];

const services = [
  { title: 'Arquitetura', body: 'Projeto completo, compatibilização e memorial.', badge: 'Curadoria FC' },
  { title: 'Interiores', body: 'Ambientes, móveis e especificação de acabamentos.', badge: 'Design' },
  { title: 'Paisagismo', body: 'Jardim, lazer, irrigação e manutenção inicial.', badge: 'Bem-estar' },
  { title: 'Energia solar', body: 'Simulação, instalação e monitoramento.', badge: 'Eficiência' },
  { title: 'Manutenção', body: 'Assistência, garantias e chamados pós-entrega.', badge: 'Pós-obra' },
  { title: 'Automação', body: 'Iluminação, segurança e casa conectada.', badge: 'Tecnologia' }
];

const issueTypes = ['Iluminação', 'Via', 'Paisagismo', 'Água', 'Segurança'];

function money(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
}

function FuturaLogo({ compact = false }) {
  return (
    <div className={`logo ${compact ? 'logoCompact' : ''}`} aria-label="Futura Casa">
      <span>Futura</span>
      <strong>Cas<span>a</span></strong>
      {!compact && <small>Onde tudo começa</small>}
    </div>
  );
}

function TopBar({ active, setActive }) {
  return (
    <header className="topbar">
      <div className="topbarInner">
        <button className="brandButton" onClick={() => setActive('inicio')} aria-label="Voltar ao início">
          <FuturaLogo compact />
        </button>
        <nav className="desktopNav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={active === item.id ? 'active' : ''}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button className="consultorButton" onClick={() => setActive('simular')}>Enviar para consultor</button>
      </div>
    </header>
  );
}

function Hero({ setActive }) {
  return (
    <section className="heroPanel">
      <div className="heroCopy">
        <p className="eyebrow">Futura Casa · Solaris Residencial</p>
        <h1>O jeito mais simples de transformar um lote na sua futura casa.</h1>
        <p>
          Uma plataforma visual, assistida e objetiva para escolher o lote, imaginar a casa,
          simular a proposta e acompanhar tudo até a pós-obra.
        </p>
        <div className="heroActions">
          <button onClick={() => setActive('lotes')} className="primaryAction">Escolher lote</button>
          <button onClick={() => setActive('simular')} className="secondaryAction">Montar lote + casa</button>
        </div>
      </div>
      <div className="phoneShell" aria-label="Prévia do aplicativo">
        <div className="phoneTop"><span>9:41</span><span className="pill" /></div>
        <div className="phoneHeader">
          <FuturaLogo compact />
          <span className="notificationDot" />
        </div>
        <div className="phoneHeroCard">
          <span className="miniLabel">OLÁ, MARINA</span>
          <h2>Sua casa, <em>em movimento.</em></h2>
          <div className="progressLine"><span style={{ width: '68%' }} /></div>
          <p>EM OBRA · 68%</p>
        </div>
        <div className="statusCard darkGradient">
          <span>SOLARIS RESIDENCIAL</span>
          <strong>Casa 18, Quadra C</strong>
          <small>Entrega prevista · 30 de julho, 2026</small>
        </div>
        <div className="quickGrid">
          <button>Projeto</button><button>Obra</button><button>Market</button><button>R$</button>
        </div>
      </div>
    </section>
  );
}

function StartCards({ setActive }) {
  const cards = [
    ['01', 'Quero lote', 'Veja localização, área, status e potencial de implantação.', 'lotes'],
    ['02', 'Quero casa', 'Compare modelos, metragens, estilo de vida e padrão.', 'simular'],
    ['03', 'Lote + casa', 'Monte uma proposta guiada para validar com consultor.', 'simular']
  ];
  return (
    <section className="startCards">
      {cards.map(([num, title, body, target]) => (
        <button key={title} className="startCard" onClick={() => setActive(target)}>
          <span>{num}</span>
          <strong>{title}</strong>
          <small>{body}</small>
        </button>
      ))}
    </section>
  );
}

function LotMap({ selectedLot, setSelectedLot }) {
  return (
    <div className="mapCard">
      <div className="mapHeader">
        <div>
          <p className="eyebrow">Mapa inteligente</p>
          <h2>Escolha o lote com a casa em mente.</h2>
        </div>
        <div className="legend">
          <span><i className="available" />Disponível</span>
          <span><i className="reserved" />Reservado</span>
          <span><i className="sold" />Vendido</span>
        </div>
      </div>
      <div className="mapCanvas" role="img" aria-label="Mapa de lotes do empreendimento">
        <div className="road roadMain">Alameda do Lago</div>
        <div className="road roadTop">Rua das Acácias</div>
        <div className="road roadSide">Rua das Palmeiras</div>
        <div className="lake" aria-hidden="true" />
        <div className="park">Praça</div>
        <div className="club">Clube</div>
        <div className="gate">Portaria</div>
        {lots.map((lot) => (
          <button
            key={lot.id}
            type="button"
            className={`lotPin ${lot.status} ${selectedLot.id === lot.id ? 'selected' : ''}`}
            style={{ left: `${lot.x}%`, top: `${lot.y}%` }}
            onClick={() => setSelectedLot(lot)}
            aria-label={`Selecionar lote ${lot.id}`}
          >
            {lot.id.replace(/[A-Z]/g, '')}
          </button>
        ))}
      </div>
      <div className="selectedLotCard">
        <div>
          <span className={`statusBadge ${selectedLot.status}`}>{selectedLot.status}</span>
          <h3>Lote {selectedLot.id} · Quadra {selectedLot.quadra}</h3>
          <p>{selectedLot.area} m² · {selectedLot.view} · {selectedLot.slope}</p>
        </div>
        <strong>{money(selectedLot.price)}</strong>
      </div>
    </div>
  );
}

function Simulator({ selectedLot }) {
  const [houseId, setHouseId] = useState('jardim');
  const [includePool, setIncludePool] = useState(true);
  const house = houses.find((item) => item.id === houseId) ?? houses[0];
  const total = selectedLot.price + house.build + (includePool ? 58000 : 0);
  const entry = Math.round(total * 0.2);
  const financed = total - entry;
  const estimatedMonthly = Math.round(financed * 0.0112);

  return (
    <section className="sectionGrid twoCols">
      <div className="panel lightPanel">
        <p className="eyebrow">Simulação guiada</p>
        <h2>Monte sua Futura Casa.</h2>
        <p className="muted">Cenário ilustrativo para conversa comercial. Valores finais dependem de orçamento, memorial e análise.</p>
        <div className="houseChoices">
          {houses.map((item) => (
            <button
              key={item.id}
              className={houseId === item.id ? 'selected' : ''}
              onClick={() => setHouseId(item.id)}
            >
              <span>{item.area}</span>
              <strong>{item.name}</strong>
              <small>{item.tag}</small>
            </button>
          ))}
        </div>
        <label className="toggleRow">
          <input type="checkbox" checked={includePool} onChange={(event) => setIncludePool(event.target.checked)} />
          <span>Adicionar lazer externo estimado</span>
        </label>
      </div>
      <div className="panel darkPanel proposalPanel">
        <p className="eyebrow">Proposta preliminar</p>
        <h2>{selectedLot.id} + {house.name}</h2>
        <div className="proposalRows">
          <span>Lote</span><strong>{money(selectedLot.price)}</strong>
          <span>Construção</span><strong>{money(house.build)}</strong>
          <span>Adicionais</span><strong>{money(includePool ? 58000 : 0)}</strong>
        </div>
        <div className="totalBox">
          <span>Total simulado</span>
          <strong>{money(total)}</strong>
        </div>
        <div className="financeBox">
          <span>Entrada 20%</span><strong>{money(entry)}</strong>
          <span>Parcela referência</span><strong>{money(estimatedMonthly)}/mês</strong>
        </div>
        <button className="primaryAction fullWidth">Enviar intenção ao consultor</button>
      </div>
    </section>
  );
}

function Construction() {
  const [sent, setSent] = useState(false);
  const [issueType, setIssueType] = useState(issueTypes[0]);
  return (
    <section className="sectionGrid twoCols">
      <div className="panel darkPanel">
        <p className="eyebrow">Minha obra</p>
        <h2>Uma casa em construção precisa de informação viva.</h2>
        <div className="milestoneList">
          {milestones.map((item, index) => (
            <div className={`milestone ${item.status.replace(' ', '-')}`} key={item.title}>
              <span>{index + 1}</span>
              <div>
                <strong>{item.title}</strong>
                <small>{item.status} · {item.date}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="panel lightPanel">
        <p className="eyebrow">Chamados e evidências</p>
        <h2>Registrar ocorrência</h2>
        <div className="issueMap"><span>Rua das Palmeiras, 156</span><i /></div>
        <div className="chips">
          {issueTypes.map((type) => (
            <button key={type} className={issueType === type ? 'selected' : ''} onClick={() => setIssueType(type)}>{type}</button>
          ))}
        </div>
        <textarea key={issueType} defaultValue={`Solicito verificação de ${issueType.toLowerCase()} próximo ao lote.`} aria-label="Descrição da ocorrência" />
        <button className="primaryAction fullWidth" onClick={() => setSent(true)}>Enviar ocorrência</button>
        {sent && (
          <div className="successCard">
            <strong>Protocolo #2481</strong>
            <span>Ocorrência enviada para análise da equipe.</span>
          </div>
        )}
      </div>
    </section>
  );
}

function Marketplace() {
  return (
    <section className="panel lightPanel fullPanel">
      <div className="sectionTitleRow">
        <div>
          <p className="eyebrow">Marketplace com curadoria</p>
          <h2>Não é balcão de ofertas. É ecossistema para construir melhor.</h2>
        </div>
        <button className="secondaryAction darkText">Ver todos</button>
      </div>
      <div className="serviceGrid">
        {services.map((service) => (
          <article key={service.title} className="serviceCard">
            <span>{service.badge}</span>
            <h3>{service.title}</h3>
            <p>{service.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Management() {
  const rows = [
    ['Leads no mapa', '348', '+18%'],
    ['Propostas simuladas', '74', '+11%'],
    ['Chamados abertos', '24', '-8%'],
    ['SLA médio', '96%', 'meta']
  ];
  return (
    <section className="sectionGrid managementGrid">
      <div className="panel darkPanel">
        <p className="eyebrow">Painel da loteadora</p>
        <h2>Inteligência de vendas, obra e pós-venda em um só lugar.</h2>
        <div className="metricGrid">
          {rows.map(([label, value, delta]) => (
            <div className="metricCard" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
              <small>{delta}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="panel lightPanel">
        <p className="eyebrow">Mapa de calor</p>
        <h2>Interesses por região</h2>
        <div className="heatmap">
          <span className="hot one" /><span className="hot two" /><span className="hot three" /><span className="hot four" />
          <div>Quadra C</div><div>Praça</div><div>Lago</div>
        </div>
        <div className="tableCard">
          <span>Lote C14 consultado 42 vezes</span>
          <span>3 reservas pendentes</span>
          <span>9 ocorrências resolvidas na semana</span>
        </div>
      </div>
    </section>
  );
}

function BottomNav({ active, setActive }) {
  return (
    <nav className="bottomNav" aria-label="Navegação móvel">
      {navItems.slice(0, 5).map((item) => (
        <button key={item.id} onClick={() => setActive(item.id)} className={active === item.id ? 'active' : ''}>
          <span>{item.id === 'inicio' ? '⌂' : item.id === 'lotes' ? '□' : item.id === 'simular' ? '+' : item.id === 'obra' ? '✓' : '◌'}</span>
          {item.label}
        </button>
      ))}
    </nav>
  );
}

export default function Home() {
  const [active, setActive] = useState('inicio');
  const [selectedLot, setSelectedLot] = useState(lots[2]);

  const content = useMemo(() => {
    switch (active) {
      case 'lotes':
        return <LotMap selectedLot={selectedLot} setSelectedLot={setSelectedLot} />;
      case 'simular':
        return <Simulator selectedLot={selectedLot} />;
      case 'obra':
        return <Construction />;
      case 'marketplace':
        return <Marketplace />;
      case 'gestao':
        return <Management />;
      default:
        return (
          <>
            <Hero setActive={setActive} />
            <StartCards setActive={setActive} />
            <section className="sectionGrid threeCols compactSections">
              <div className="panel lightPanel"><p className="eyebrow">Próximo passo</p><h3>Escolha o lote</h3><p>Compare localização, status e potencial de implantação.</p></div>
              <div className="panel lightPanel"><p className="eyebrow">Decisão assistida</p><h3>Simule a casa</h3><p>Veja modelo, custo estimado, entrada e parcela referência.</p></div>
              <div className="panel lightPanel"><p className="eyebrow">Pós-venda</p><h3>Acompanhe a obra</h3><p>Fotos, marcos, documentos, chamados e pós-entrega.</p></div>
            </section>
          </>
        );
    }
  }, [active, selectedLot]);

  return (
    <main className="appRoot">
      <TopBar active={active} setActive={setActive} />
      <div className="ambientShape shapeOne" />
      <div className="ambientShape shapeTwo" />
      <section className="appContainer">
        {content}
      </section>
      <BottomNav active={active} setActive={setActive} />
    </main>
  );
}
