/* ═══════════════════════════════════════════════════════════════
   ECOLOOP — Plataforma ESG Corporativa
   app.js — JavaScript ES6+ Completo
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ═══════════════════════ STORAGE MANAGER ═════════════════════════
class StorageManager {
  static get(key) {
    try { return JSON.parse(localStorage.getItem('ecoloop_' + key)) || []; }
    catch { return []; }
  }
  static set(key, data) {
    try { localStorage.setItem('ecoloop_' + key, JSON.stringify(data)); }
    catch (e) { console.error('Storage error:', e); }
  }
  static push(key, item) {
    const arr = this.get(key);
    arr.push({ ...item, id: Date.now() + Math.random() });
    this.set(key, arr);
  }
  static delete(key, id) {
    const arr = this.get(key).filter(i => i.id != id);
    this.set(key, arr);
  }
  static update(key, id, data) {
    const arr = this.get(key).map(i => i.id == id ? { ...i, ...data } : i);
    this.set(key, arr);
  }
  static clear(key) { localStorage.removeItem('ecoloop_' + key); }
}

// ═══════════════════════ INITIAL DATA ════════════════════════════
class DataSeeder {
  static seed() {
    // Seed only if not already done
    if (StorageManager.get('seeded').length) return;

    // ── Escolas
    const escolas = [
      { nome: 'E.M. José Antônio Pereira', tipo: 'Municipal', resp: 'Profa. Ana Souza', email: 'escola1@edu.ms.br', telefone: '(67)3312-1000', cidade: 'Campo Grande', estado: 'MS', alunos: 850, meta: '500kg/mês', material: 1250, co2: 2300, usuarios: 320 },
      { nome: 'E.E. Frederico Soares', tipo: 'Estadual', resp: 'Prof. Carlos Melo', email: 'escola2@edu.ms.br', telefone: '(67)3312-2000', cidade: 'Campo Grande', estado: 'MS', alunos: 720, meta: '400kg/mês', material: 900, co2: 1800, usuarios: 280 },
      { nome: 'E.M. Dom Bosco', tipo: 'Municipal', resp: 'Profa. Marta Lima', email: 'escola3@edu.ms.br', telefone: '(67)3312-3000', cidade: 'Campo Grande', estado: 'MS', alunos: 640, meta: '350kg/mês', material: 860, co2: 1720, usuarios: 210 },
      { nome: 'Colégio Adventista', tipo: 'Particular', resp: 'Dir. Paulo Ferreira', email: 'escola4@adv.br', telefone: '(67)3312-4000', cidade: 'Campo Grande', estado: 'MS', alunos: 430, meta: '300kg/mês', material: 420, co2: 840, usuarios: 140 },
      { nome: 'E.M. Senai', tipo: 'Municipal', resp: 'Prof. Ricardo Alves', email: 'escola5@edu.ms.br', telefone: '(67)3312-5000', cidade: 'Dourados', estado: 'MS', alunos: 380, meta: '200kg/mês', material: 310, co2: 620, usuarios: 95 },
      { nome: 'E.E. Amando de Oliveira', tipo: 'Estadual', resp: 'Profa. Lucia Dias', email: 'escola6@edu.ms.br', telefone: '(67)3312-6000', cidade: 'Campo Grande', estado: 'MS', alunos: 560, meta: '280kg/mês', material: 540, co2: 1080, usuarios: 175 },
      { nome: 'E.M. Bernarda Luiza', tipo: 'Municipal', resp: 'Prof. Marcos Nunes', email: 'escola7@edu.ms.br', telefone: '(67)3312-7000', cidade: 'Corumbá', estado: 'MS', alunos: 310, meta: '180kg/mês', material: 280, co2: 560, usuarios: 85 },
      { nome: 'Colégio São Lucas', tipo: 'Particular', resp: 'Coord. Sandra Cruz', email: 'escola8@saolucas.br', telefone: '(67)3312-8000', cidade: 'Campo Grande', estado: 'MS', alunos: 920, meta: '600kg/mês', material: 1100, co2: 2200, usuarios: 310 },
      { nome: 'E.E. Padre João Crippa', tipo: 'Estadual', resp: 'Prof. Fábio Santos', email: 'escola9@edu.ms.br', telefone: '(67)3312-9000', cidade: 'Campo Grande', estado: 'MS', alunos: 490, meta: '250kg/mês', material: 460, co2: 920, usuarios: 145 },
      { nome: 'E.M. Virgílio Alves', tipo: 'Municipal', resp: 'Profa. Renata Leal', email: 'escola10@edu.ms.br', telefone: '(67)3312-1010', cidade: 'Três Lagoas', estado: 'MS', alunos: 270, meta: '150kg/mês', material: 230, co2: 460, usuarios: 72 },
      { nome: 'Escola SESI Campo Grande', tipo: 'Particular', resp: 'Dir. Hélio Carvalho', email: 'escola11@sesi.br', telefone: '(67)3312-1011', cidade: 'Campo Grande', estado: 'MS', alunos: 680, meta: '450kg/mês', material: 780, co2: 1560, usuarios: 240 },
      { nome: 'E.E. Coronel Antonino', tipo: 'Estadual', resp: 'Profa. Célia Morais', email: 'escola12@edu.ms.br', telefone: '(67)3312-1012', cidade: 'Campo Grande', estado: 'MS', alunos: 820, meta: '500kg/mês', material: 960, co2: 1920, usuarios: 290 },
    ];

    // ── Empresas
    const empresas = [
      { razao: 'Energisa Sul-Sudeste S.A.', fantasia: 'Energisa', cnpj: '13.522.639/0001-01', resp: 'Renato Campos', email: 'esg@energisa.com.br', tel: '(67)3311-1000', cidade: 'Campo Grande', estado: 'MS', setor: 'Energia', meta: 'Reduzir 30% resíduos 2024' },
      { razao: 'Bradesco S.A.', fantasia: 'Banco Bradesco', cnpj: '60.746.948/0001-12', resp: 'Mariana Figueiredo', email: 'esg@bradesco.com.br', tel: '(67)3311-2000', cidade: 'Campo Grande', estado: 'MS', setor: 'Financeiro', meta: 'Neutralidade carbono 2025' },
      { razao: 'MS Gás Comércio S.A.', fantasia: 'MS Gás', cnpj: '12.345.678/0001-99', resp: 'Jorge Albuquerque', email: 'esg@msgas.com.br', tel: '(67)3311-3000', cidade: 'Campo Grande', estado: 'MS', setor: 'Energia', meta: '500kg/mês coletados' },
      { razao: 'Unimed Campo Grande', fantasia: 'Unimed CG', cnpj: '03.564.440/0001-00', resp: 'Dra. Patrícia Vieira', email: 'esg@unimedcg.com.br', tel: '(67)3311-4000', cidade: 'Campo Grande', estado: 'MS', setor: 'Saúde', meta: 'Descarte correto resíduos hospitalares' },
      { razao: 'Sanesul S.A.', fantasia: 'Sanesul', cnpj: '15.775.018/0001-66', resp: 'Eng. André Martins', email: 'esg@sanesul.ms.gov.br', tel: '(67)3311-5000', cidade: 'Campo Grande', estado: 'MS', setor: 'Saneamento', meta: 'Educação ambiental 10.000 alunos' },
      { razao: 'Aoba Distribuição Ltda.', fantasia: 'Aoba', cnpj: '22.433.610/0001-55', resp: 'Takashi Yamamoto', email: 'esg@aoba.com.br', tel: '(67)3311-6000', cidade: 'Campo Grande', estado: 'MS', setor: 'Comércio', meta: '300 toneladas desviadas aterro' },
      { razao: 'Construmix Engenharia', fantasia: 'Construmix', cnpj: '33.211.800/0001-44', resp: 'Eng. Roberto Neves', email: 'esg@construmix.com.br', tel: '(67)3311-7000', cidade: 'Campo Grande', estado: 'MS', setor: 'Construção', meta: 'Reciclar 90% entulho 2024' },
      { razao: 'Supermercados Comper S.A.', fantasia: 'Comper', cnpj: '44.123.900/0001-33', resp: 'Adriana Comper', email: 'esg@comper.com.br', tel: '(67)3311-8000', cidade: 'Campo Grande', estado: 'MS', setor: 'Varejo', meta: 'Zero plástico de uso único 2025' },
    ];

    // ── Cooperativas
    const cooperativas = [
      { nome: 'CooperVida', resp: 'Maria das Graças', email: 'coopervida@coop.br', tel: '(67)9999-1111', cidade: 'Campo Grande', estado: 'MS', cooperados: 24, capacidade: 600 },
      { nome: 'ReciclaSul', resp: 'José Aparecido', email: 'reciclasul@coop.br', tel: '(67)9999-2222', cidade: 'Campo Grande', estado: 'MS', cooperados: 18, capacidade: 450 },
      { nome: 'Coop Verde MS', resp: 'Antônio Souza', email: 'coopverde@coop.br', tel: '(67)9999-3333', cidade: 'Dourados', estado: 'MS', cooperados: 31, capacidade: 800 },
      { nome: 'EcoTrabalhadores', resp: 'Cleonice Ribeiro', email: 'ecotrab@coop.br', tel: '(67)9999-4444', cidade: 'Três Lagoas', estado: 'MS', cooperados: 12, capacidade: 300 },
      { nome: 'Recicla Pantanal', resp: 'Gilberto Mendes', email: 'reciclapantanal@coop.br', tel: '(67)9999-5555', cidade: 'Corumbá', estado: 'MS', cooperados: 8, capacidade: 200 },
    ];

    // ── Usuários
    const nomes = ['Ana Clara','João Pedro','Maria Eduardo','Carlos Lima','Fernanda Silva','Thiago Oliveira','Juliana Costa','Rafael Alves','Beatriz Mendes','Lucas Santos','Mariana Faria','Diego Rocha','Amanda Pereira','Gustavo Neto','Camila Lopes','Fernando Dias','Isabela Martins','Pedro Carvalho','Letícia Moura','Bruno Ribeiro'];
    const usuarios = nomes.map((nome, i) => ({
      nome,
      cpf: `${String(i+1).padStart(3,'0')}.456.789-0${i}`,
      email: `${nome.split(' ')[0].toLowerCase()}@email.com`,
      telefone: `(67)9${String(i+10001).slice(1)}-${String(i+9000)}`,
      cidade: ['Campo Grande','Dourados','Corumbá','Três Lagoas'][i % 4],
      estado: 'MS',
      ecocoins: Math.floor(Math.random() * 1500) + 100,
      nivel: ['Bronze','Prata','Ouro','Platinum'][Math.floor(Math.random() * 4)]
    }));

    // ── Materiais
    const materiais = [
      { tipo: 'PET', quantidade: 780, co2: 1560, escola: 'E.M. José Antônio Pereira', data: '2024-06-01' },
      { tipo: 'Papel', quantidade: 520, co2: 520, escola: 'E.E. Frederico Soares', data: '2024-06-02' },
      { tipo: 'Alumínio', quantidade: 210, co2: 840, escola: 'Colégio São Lucas', data: '2024-06-03' },
      { tipo: 'Vidro', quantidade: 340, co2: 204, escola: 'E.M. Dom Bosco', data: '2024-06-04' },
      { tipo: 'Metal', quantidade: 180, co2: 360, escola: 'E.E. Amando de Oliveira', data: '2024-06-05' },
      { tipo: 'Orgânico', quantidade: 550, co2: 275, escola: 'Escola SESI Campo Grande', data: '2024-06-06' },
    ];

    // ── EcoCoins
    const ecocoins = [
      { usuario: 'Ana Clara', acao: 'Descarte PET', pontos: 50, tipo: 'credito', data: '2024-06-10' },
      { usuario: 'João Pedro', acao: 'Descarte Papel', pontos: 30, tipo: 'credito', data: '2024-06-10' },
      { usuario: 'Maria Eduardo', acao: 'Vale Desconto', pontos: 100, tipo: 'debito', data: '2024-06-09' },
      { usuario: 'Carlos Lima', acao: 'Artesanato Sustentável', pontos: 20, tipo: 'credito', data: '2024-06-08' },
      { usuario: 'Fernanda Silva', acao: 'Descarte Alumínio', pontos: 80, tipo: 'credito', data: '2024-06-07' },
    ];

    escolas.forEach(e => StorageManager.push('escolas', e));
    empresas.forEach(e => StorageManager.push('empresas', e));
    cooperativas.forEach(c => StorageManager.push('cooperativas', c));
    usuarios.forEach(u => StorageManager.push('usuarios', u));
    materiais.forEach(m => StorageManager.push('materiais', m));
    ecocoins.forEach(ec => StorageManager.push('ecocoins', ec));
    StorageManager.set('seeded', [true]);
  }
}

// ═══════════════════════ UI MANAGER ══════════════════════════════
class UIManager {
  static showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.className = `toast ${type} show`;
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  static scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  static animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString('pt-BR');
      if (current >= target) clearInterval(timer);
    }, 16);
  }

  static initCounters() {
    const counters = document.querySelectorAll('.counter, .stat-mini-val');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !e.target.dataset.animated) {
          e.target.dataset.animated = '1';
          UIManager.animateCounter(e.target);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(c => obs.observe(c));
  }

  static initNavScroll() {
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  static initNavActiveLinks() {
    const sections = document.querySelectorAll('.section[id]');
    const links = document.querySelectorAll('.nav-link');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const link = document.querySelector(`.nav-link[data-section="${e.target.id}"]`);
          if (link) link.classList.add('active');
        }
      });
    }, { threshold: 0.4, rootMargin: '-60px 0px -40% 0px' });
    sections.forEach(s => obs.observe(s));
  }

  static initSmoothLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        const id = a.getAttribute('href').slice(1);
        UIManager.scrollToSection(id);
        // close mobile nav
        document.getElementById('navLinks').classList.remove('open');
      });
    });
  }

  static initHamburger() {
    const btn = document.getElementById('hamburger');
    const links = document.getElementById('navLinks');
    btn.addEventListener('click', () => links.classList.toggle('open'));
  }
}

// ═══════════════════════ DASHBOARD MANAGER ═══════════════════════
class DashboardManager {
  static init() {
    this.drawLine();
    this.drawBar();
    this.drawPie();
    this.drawGrowth();
    this.updateKPIs();
  }

  static updateKPIs() {
    const materiais = StorageManager.get('materiais');
    const total = materiais.reduce((s, m) => s + m.quantidade, 0);
    const co2 = materiais.reduce((s, m) => s + m.co2, 0);
    const el = id => document.getElementById(id);
    if (el('dkMaterial')) el('dkMaterial').textContent = (total || 2580).toLocaleString('pt-BR') + ' kg';
    if (el('dkCo2')) el('dkCo2').textContent = (co2 || 5400).toLocaleString('pt-BR') + ' kg';
    if (el('dkUsers')) el('dkUsers').textContent = StorageManager.get('usuarios').length || 3200;
    if (el('dkSchools')) el('dkSchools').textContent = StorageManager.get('escolas').length || 12;
  }

  static drawLine() {
    const canvas = document.getElementById('chartLine');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.offsetWidth || 600; const h = 180;
    canvas.width = w; canvas.height = h;

    const labels = ['Jan','Fev','Mar','Abr','Mai','Jun'];
    const data = [320, 480, 410, 670, 590, 820];
    const data2 = [200, 310, 280, 450, 390, 580];
    const maxVal = Math.max(...data) * 1.15;

    const padL = 40, padR = 20, padT = 20, padB = 30;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;

    ctx.clearRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = '#13263F'; ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (chartH / 4) * i;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    }

    // Draw line fn
    const drawPolyline = (vals, color, fill) => {
      const pts = vals.map((v, i) => [padL + (chartW / (vals.length - 1)) * i, padT + chartH - (v / maxVal) * chartH]);
      if (fill) {
        const grad = ctx.createLinearGradient(0, padT, 0, h);
        grad.addColorStop(0, color + '30'); grad.addColorStop(1, color + '00');
        ctx.beginPath();
        ctx.moveTo(pts[0][0], padT + chartH);
        pts.forEach(p => ctx.lineTo(p[0], p[1]));
        ctx.lineTo(pts[pts.length-1][0], padT + chartH);
        ctx.closePath(); ctx.fillStyle = grad; ctx.fill();
      }
      ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = 2.5;
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
      ctx.stroke();
      pts.forEach(p => {
        ctx.beginPath(); ctx.fillStyle = color; ctx.arc(p[0], p[1], 4, 0, Math.PI*2); ctx.fill();
      });
    };

    drawPolyline(data, '#39FF88', true);
    drawPolyline(data2, '#36A2FF', false);

    // Labels
    ctx.fillStyle = '#94A3B8'; ctx.font = '11px Space Mono';
    ctx.textAlign = 'center';
    labels.forEach((l, i) => {
      const x = padL + (chartW / (labels.length - 1)) * i;
      ctx.fillText(l, x, h - 6);
    });
  }

  static drawBar() {
    const canvas = document.getElementById('chartBar');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.offsetWidth || 300; const h = 200;
    canvas.width = w; canvas.height = h;

    const escolas = StorageManager.get('escolas').slice(0,5);
    const labels = escolas.map(e => e.nome.split(' ').slice(0,3).join(' '));
    const data = escolas.map(e => e.material || Math.floor(Math.random()*800+200));
    const maxVal = Math.max(...data) * 1.15;

    const padL = 10, padR = 10, padT = 15, padB = 60;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;

    ctx.clearRect(0, 0, w, h);

    const barW = (chartW / data.length) * 0.55;
    const gap = (chartW / data.length) * 0.45;

    data.forEach((val, i) => {
      const barH = (val / maxVal) * chartH;
      const x = padL + (chartW / data.length) * i + gap / 2;
      const y = padT + chartH - barH;

      const grad = ctx.createLinearGradient(x, y, x, padT + chartH);
      grad.addColorStop(0, '#39FF88'); grad.addColorStop(1, '#1a7a44');

      ctx.beginPath();
      ctx.fillStyle = grad;
      ctx.roundRect ? ctx.roundRect(x, y, barW, barH, 4) : ctx.rect(x, y, barW, barH);
      ctx.fill();

      // Value on top
      ctx.fillStyle = '#39FF88'; ctx.font = '10px Space Mono';
      ctx.textAlign = 'center';
      ctx.fillText(val.toLocaleString('pt-BR'), x + barW/2, y - 4);

      // Label
      ctx.fillStyle = '#94A3B8'; ctx.font = '9px DM Sans';
      ctx.save(); ctx.translate(x + barW/2, padT + chartH + 8); ctx.rotate(-0.6);
      ctx.fillText(labels[i], 0, 0);
      ctx.restore();
    });
  }

  static drawPie() {
    const canvas = document.getElementById('chartPie');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.offsetWidth || 250; const h = 200;
    canvas.width = w; canvas.height = h;

    const cx = w / 2 - 20, cy = h / 2, r = Math.min(cx, cy) - 20;
    const slices = [
      { label: 'Ativos', val: 71, color: '#39FF88' },
      { label: 'Novos', val: 20, color: '#36A2FF' },
      { label: 'Inativos', val: 9, color: '#13263F' },
    ];

    let start = -Math.PI / 2;
    slices.forEach(s => {
      const angle = (s.val / 100) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + angle);
      ctx.closePath();
      ctx.fillStyle = s.color; ctx.fill();
      ctx.strokeStyle = '#050B14'; ctx.lineWidth = 2; ctx.stroke();
      start += angle;
    });

    // Center text
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 18px Space Mono';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('3.200', cx, cy - 6);
    ctx.fillStyle = '#94A3B8'; ctx.font = '10px DM Sans';
    ctx.fillText('usuários', cx, cy + 12);

    // Legend
    const lx = w - 80;
    slices.forEach((s, i) => {
      ctx.fillStyle = s.color;
      ctx.fillRect(lx, 30 + i * 36, 10, 10);
      ctx.fillStyle = '#94A3B8'; ctx.font = '10px DM Sans';
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(s.label, lx + 14, 39 + i * 36);
      ctx.fillStyle = s.color; ctx.font = 'bold 12px Space Mono';
      ctx.fillText(s.val + '%', lx + 14, 52 + i * 36);
    });
  }

  static drawGrowth() {
    const canvas = document.getElementById('chartGrowth');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.offsetWidth || 600; const h = 180;
    canvas.width = w; canvas.height = h;

    const labels = ['Jan','Fev','Mar','Abr','Mai','Jun'];
    const datasets = [
      { data: [3, 5, 8, 12, 15, 18], color: '#36A2FF', label: 'Empresas' },
      { data: [1, 2, 3, 4, 5, 5], color: '#FFD436', label: 'Cooperativas' },
      { data: [4, 6, 8, 10, 11, 12], color: '#39FF88', label: 'Escolas' },
    ];
    const allVals = datasets.flatMap(d => d.data);
    const maxVal = Math.max(...allVals) * 1.2;

    const padL = 36, padR = 20, padT = 20, padB = 30;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;

    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = '#13263F'; ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (chartH / 4) * i;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    }

    datasets.forEach(ds => {
      const pts = ds.data.map((v, i) => [padL + (chartW / (ds.data.length - 1)) * i, padT + chartH - (v / maxVal) * chartH]);
      ctx.beginPath(); ctx.strokeStyle = ds.color; ctx.lineWidth = 2; ctx.lineJoin = 'round';
      pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
      ctx.stroke();
      pts.forEach(p => {
        ctx.beginPath(); ctx.fillStyle = ds.color; ctx.arc(p[0], p[1], 3.5, 0, Math.PI*2); ctx.fill();
      });
    });

    ctx.fillStyle = '#94A3B8'; ctx.font = '11px Space Mono'; ctx.textAlign = 'center';
    labels.forEach((l, i) => {
      ctx.fillText(l, padL + (chartW / (labels.length - 1)) * i, h - 6);
    });

    // Legend
    const lx = padL;
    datasets.forEach((ds, i) => {
      ctx.fillStyle = ds.color;
      ctx.fillRect(lx + i * 110, padT, 10, 3);
      ctx.fillStyle = '#94A3B8'; ctx.font = '10px DM Sans'; ctx.textAlign = 'left';
      ctx.fillText(ds.label, lx + i * 110 + 14, padT + 8);
    });
  }
}

// ═══════════════════════ MAP MANAGER ═════════════════════════════
class MapManager {
  static nodes = [
    { id: 1, type: 'escola', name: 'E.M. José Antônio Pereira', x: 160, y: 180, resp: 'Profa. Ana Souza', addr: 'Rua A, 100 — Campo Grande', mat: '1.250 kg', co2: '2.300 kg', users: 320, esg: 'A+', update: 'Hoje, 08:45' },
    { id: 2, type: 'escola', name: 'E.E. Frederico Soares', x: 350, y: 130, resp: 'Prof. Carlos Melo', addr: 'Av. B, 250 — Campo Grande', mat: '900 kg', co2: '1.800 kg', users: 280, esg: 'A', update: 'Hoje, 09:12' },
    { id: 3, type: 'escola', name: 'E.M. Dom Bosco', x: 490, y: 210, resp: 'Profa. Marta Lima', addr: 'Rua C, 300 — Campo Grande', mat: '860 kg', co2: '1.720 kg', users: 210, esg: 'B+', update: 'Ontem, 17:30' },
    { id: 4, type: 'escola', name: 'Colégio Adventista', x: 600, y: 290, resp: 'Dir. Paulo Ferreira', addr: 'Av. D, 400 — Campo Grande', mat: '420 kg', co2: '840 kg', users: 140, esg: 'B', update: 'Ontem, 16:00' },
    { id: 5, type: 'coletor', name: 'EcoPonto Central', x: 280, y: 280, resp: 'Sistema Automático', addr: 'Praça Central — Campo Grande', mat: '540 kg', co2: '1.080 kg', users: 175, esg: 'A+', update: 'Hoje, 10:00' },
    { id: 6, type: 'coletor', name: 'Coletor Shopping Norte', x: 430, y: 360, resp: 'Sistema Automático', addr: 'Shopping Norte — Campo Grande', mat: '320 kg', co2: '640 kg', users: 98, esg: 'A', update: 'Hoje, 09:45' },
    { id: 7, type: 'coletor', name: 'EcoPonto Parque', x: 120, y: 360, resp: 'Sistema Automático', addr: 'Parque Ecológico — CG', mat: '180 kg', co2: '360 kg', users: 65, esg: 'B+', update: 'Hoje, 08:00' },
    { id: 8, type: 'cooperativa', name: 'CooperVida', x: 220, y: 410, resp: 'Maria das Graças', addr: 'Rua E, 50 — Campo Grande', mat: '2.100 kg', co2: '4.200 kg', users: 24, esg: 'A', update: 'Hoje, 07:30' },
    { id: 9, type: 'cooperativa', name: 'ReciclaSul', x: 560, y: 400, resp: 'José Aparecido', addr: 'Rua F, 80 — Campo Grande', mat: '1.800 kg', co2: '3.600 kg', users: 18, esg: 'B+', update: 'Ontem, 18:00' },
    { id: 10, type: 'empresa', name: 'Energisa', x: 680, y: 160, resp: 'Renato Campos', addr: 'Av. Energisa, 1000 — CG', mat: '3.000 kg', co2: '6.000 kg', users: 0, esg: 'A+', update: 'Hoje, 11:00' },
    { id: 11, type: 'empresa', name: 'Unimed CG', x: 720, y: 370, resp: 'Dra. Patrícia Vieira', addr: 'Av. Unimed, 200 — CG', mat: '1.200 kg', co2: '2.400 kg', users: 0, esg: 'A', update: 'Ontem, 14:00' },
    { id: 12, type: 'empresa', name: 'Comper', x: 390, y: 440, resp: 'Adriana Comper', addr: 'Av. Brasil, 500 — CG', mat: '800 kg', co2: '1.600 kg', users: 0, esg: 'B+', update: 'Hoje, 09:00' },
  ];

  static colorMap = {
    escola: '#39FF88',
    coletor: '#36A2FF',
    cooperativa: '#FFD436',
    empresa: '#FF5CA8',
  };

  static typeLabel = {
    escola: 'ESCOLA',
    coletor: 'COLETOR INTELIGENTE',
    cooperativa: 'COOPERATIVA',
    empresa: 'EMPRESA PARCEIRA',
  };

  static init() {
    this.renderNodes();
    this.renderLines();
    this.initFilters();
    this.initPanelClose();
  }

  static renderNodes() {
    const svg = document.getElementById('mapNodes');
    if (!svg) return;
    svg.innerHTML = '';
    this.nodes.forEach(node => {
      const color = this.colorMap[node.type];
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', `map-node`);
      g.setAttribute('data-type', node.type);
      g.setAttribute('data-id', node.id);

      // Outer glow ring
      const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ring.setAttribute('cx', node.x); ring.setAttribute('cy', node.y); ring.setAttribute('r', 14);
      ring.setAttribute('fill', color); ring.setAttribute('opacity', '0.08');

      // Main circle
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', node.x); circle.setAttribute('cy', node.y); circle.setAttribute('r', 8);
      circle.setAttribute('fill', color); circle.setAttribute('filter', 'url(#nodeGlow)');

      // Inner circle
      const inner = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      inner.setAttribute('cx', node.x); inner.setAttribute('cy', node.y); inner.setAttribute('r', 4);
      inner.setAttribute('fill', '#050B14');

      g.appendChild(ring); g.appendChild(circle); g.appendChild(inner);
      g.addEventListener('click', () => MapManager.showPanel(node));
      svg.appendChild(g);
    });
  }

  static renderLines() {
    const svg = document.getElementById('mapLines');
    if (!svg) return;
    svg.innerHTML = '';

    // Connect coletores to cooperativas and escolas
    const connections = [
      [5, 1], [5, 2], [5, 8], [6, 3], [6, 4], [6, 9],
      [7, 1], [7, 8], [10, 2], [10, 3], [11, 4], [12, 9],
    ];

    connections.forEach(([a, b]) => {
      const na = this.nodes.find(n => n.id === a);
      const nb = this.nodes.find(n => n.id === b);
      if (!na || !nb) return;

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', na.x); line.setAttribute('y1', na.y);
      line.setAttribute('x2', nb.x); line.setAttribute('y2', nb.y);
      line.setAttribute('stroke', '#39FF88'); line.setAttribute('stroke-width', '1');
      line.setAttribute('stroke-dasharray', '4,3'); line.setAttribute('opacity', '0.25');
      svg.appendChild(line);
    });
  }

  static showPanel(node) {
    const panel = document.getElementById('mapInfoPanel');
    document.getElementById('panelType').textContent = this.typeLabel[node.type];
    document.getElementById('panelName').textContent = node.name;
    document.getElementById('panelResp').textContent = node.resp;
    document.getElementById('panelAddr').textContent = node.addr;
    document.getElementById('panelMat').textContent = node.mat;
    document.getElementById('panelCo2').textContent = node.co2;
    document.getElementById('panelUsers').textContent = node.users;
    document.getElementById('panelEsg').textContent = node.esg;
    document.getElementById('panelUpdate').textContent = node.update;
    panel.classList.add('visible');
  }

  static initFilters() {
    document.querySelectorAll('.map-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.map-filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        document.querySelectorAll('.map-node').forEach(node => {
          const show = filter === 'all' || node.dataset.type === filter;
          node.style.opacity = show ? '1' : '0.1';
        });
      });
    });
  }

  static initPanelClose() {
    const btn = document.getElementById('mapPanelClose');
    if (btn) btn.addEventListener('click', () => document.getElementById('mapInfoPanel').classList.remove('visible'));
  }
}

// ═══════════════════════ USER MANAGER / MODAL ════════════════════
class UserManager {
  static openModal() {
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  static closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  static openLogin() {
    document.getElementById('loginOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  static closeLogin() {
    document.getElementById('loginOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  static doLogin() {
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPassword').value;

    if (!email || !pass) { UIManager.showToast('Preencha e-mail e senha.', 'error'); return; }

    const usuarios = StorageManager.get('usuarios');
    const user = usuarios.find(u => u.email === email);

    if (user) {
      UIManager.showToast(`Bem-vindo, ${user.nome}! 🎉`, 'success');
      this.closeLogin();
    } else if (email === 'admin@ecoloop.com.br' && pass === 'admin123') {
      UIManager.showToast('Acesso administrativo autorizado.', 'success');
      this.closeLogin();
      setTimeout(() => AdminManager.open(), 300);
    } else {
      UIManager.showToast('Credenciais inválidas.', 'error');
    }
  }

  static initTabs() {
    document.querySelectorAll('.modal-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.modal-form').forEach(f => f.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`form-${tab.dataset.type}`).classList.add('active');
      });
    });
  }

  static cadastrar(type) {
    const getVal = id => (document.getElementById(id) || {}).value?.trim();

    if (type === 'usuario') {
      const nome = getVal('u_nome'), cpf = getVal('u_cpf'), email = getVal('u_email');
      const senha = getVal('u_senha'), senha2 = getVal('u_senha2');
      if (!nome || !cpf || !email) { UIManager.showToast('Preencha todos os campos obrigatórios.', 'error'); return; }
      if (senha !== senha2) { UIManager.showToast('As senhas não conferem.', 'error'); return; }
      StorageManager.push('usuarios', { nome, cpf, email, telefone: getVal('u_telefone'), cidade: getVal('u_cidade'), estado: getVal('u_estado'), ecocoins: 0, nivel: 'Bronze' });
      UIManager.showToast(`Conta criada com sucesso! Bem-vindo, ${nome}!`, 'success');
    } else if (type === 'escola') {
      const nome = getVal('e_nome');
      if (!nome) { UIManager.showToast('Informe o nome da escola.', 'error'); return; }
      StorageManager.push('escolas', { nome, tipo: getVal('e_tipo'), resp: getVal('e_resp'), email: getVal('e_email'), telefone: getVal('e_tel'), cidade: getVal('e_cidade'), estado: getVal('e_estado'), alunos: getVal('e_alunos'), meta: getVal('e_meta'), material: 0, co2: 0, usuarios: 0 });
      UIManager.showToast(`Escola "${nome}" cadastrada com sucesso!`, 'success');
    } else if (type === 'empresa') {
      const razao = getVal('emp_razao');
      if (!razao) { UIManager.showToast('Informe a Razão Social.', 'error'); return; }
      StorageManager.push('empresas', { razao, fantasia: getVal('emp_fantasia'), cnpj: getVal('emp_cnpj'), resp: getVal('emp_resp'), email: getVal('emp_email'), tel: getVal('emp_tel'), cidade: getVal('emp_cidade'), estado: 'MS', setor: getVal('emp_setor'), meta: getVal('emp_meta') });
      UIManager.showToast(`Empresa "${razao}" cadastrada!`, 'success');
    } else if (type === 'cooperativa') {
      const nome = getVal('coop_nome');
      if (!nome) { UIManager.showToast('Informe o nome da cooperativa.', 'error'); return; }
      StorageManager.push('cooperativas', { nome, resp: getVal('coop_resp'), email: getVal('coop_email'), tel: getVal('coop_tel'), cidade: getVal('coop_cidade'), estado: getVal('coop_estado'), cooperados: getVal('coop_cooperados'), capacidade: getVal('coop_capacidade') });
      UIManager.showToast(`Cooperativa "${nome}" cadastrada!`, 'success');
    }

    this.closeModal();
    updateDynamicLists();
    DashboardManager.updateKPIs();
  }

  static initClose() {
    document.getElementById('modalClose')?.addEventListener('click', () => this.closeModal());
    document.getElementById('modalOverlay')?.addEventListener('click', e => { if (e.target === e.currentTarget) this.closeModal(); });
    document.getElementById('loginOverlay')?.addEventListener('click', e => { if (e.target === e.currentTarget) this.closeLogin(); });
  }
}

// ═══════════════════════ ADMIN MANAGER ═══════════════════════════
class AdminManager {
  static currentSection = 'adminUsuarios';

  static open() {
    document.getElementById('adminOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
    this.renderAll();
  }

  static close() {
    document.getElementById('adminOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  static renderAll() {
    this.renderUsuarios();
    this.renderEscolas();
    this.renderEmpresas();
    this.renderCoops();
    this.renderMateriais();
    this.renderEcoCoins();
  }

  static makeTable(cols, rows, key) {
    const tbl = `<table class="admin-table">
      <thead><tr>${cols.map(c => `<th>${c.label}</th>`).join('')}<th>Ações</th></tr></thead>
      <tbody>${rows.map(row => `<tr>
        ${cols.map((c, i) => `<td class="${i===0?'td-name':''}">${row[c.key] || '—'}</td>`).join('')}
        <td>
          <button class="admin-action admin-edit" onclick="adminEdit('${key}',${row.id})">Editar</button>
          <button class="admin-action admin-del" onclick="adminDelete('${key}',${row.id})">Excluir</button>
        </td>
      </tr>`).join('')}</tbody>
    </table>`;
    return tbl;
  }

  static renderUsuarios() {
    const el = document.getElementById('adminUsuarios');
    if (!el) return;
    const data = StorageManager.get('usuarios');
    el.innerHTML = this.makeTable(
      [{label:'Nome',key:'nome'},{label:'CPF',key:'cpf'},{label:'E-mail',key:'email'},{label:'Cidade',key:'cidade'},{label:'EcoCoins',key:'ecocoins'},{label:'Nível',key:'nivel'}],
      data, 'usuarios'
    );
  }

  static renderEscolas() {
    const el = document.getElementById('adminEscolas');
    if (!el) return;
    const data = StorageManager.get('escolas');
    el.innerHTML = this.makeTable(
      [{label:'Nome',key:'nome'},{label:'Tipo',key:'tipo'},{label:'Responsável',key:'resp'},{label:'Cidade',key:'cidade'},{label:'Alunos',key:'alunos'},{label:'Meta ESG',key:'meta'}],
      data, 'escolas'
    );
  }

  static renderEmpresas() {
    const el = document.getElementById('adminEmpresas');
    if (!el) return;
    const data = StorageManager.get('empresas');
    el.innerHTML = this.makeTable(
      [{label:'Razão Social',key:'razao'},{label:'Fantasia',key:'fantasia'},{label:'CNPJ',key:'cnpj'},{label:'Setor',key:'setor'},{label:'Responsável',key:'resp'}],
      data, 'empresas'
    );
  }

  static renderCoops() {
    const el = document.getElementById('adminCoops');
    if (!el) return;
    const data = StorageManager.get('cooperativas');
    el.innerHTML = this.makeTable(
      [{label:'Nome',key:'nome'},{label:'Responsável',key:'resp'},{label:'Cidade',key:'cidade'},{label:'Cooperados',key:'cooperados'},{label:'Capacidade kg',key:'capacidade'}],
      data, 'cooperativas'
    );
  }

  static renderMateriais() {
    const el = document.getElementById('adminMateriais');
    if (!el) return;
    const data = StorageManager.get('materiais');
    el.innerHTML = this.makeTable(
      [{label:'Tipo',key:'tipo'},{label:'Quantidade kg',key:'quantidade'},{label:'CO₂ evitado kg',key:'co2'},{label:'Escola',key:'escola'},{label:'Data',key:'data'}],
      data, 'materiais'
    );
  }

  static renderEcoCoins() {
    const el = document.getElementById('adminEcoCoins');
    if (!el) return;
    const data = StorageManager.get('ecocoins');
    el.innerHTML = this.makeTable(
      [{label:'Usuário',key:'usuario'},{label:'Ação',key:'acao'},{label:'Pontos',key:'pontos'},{label:'Tipo',key:'tipo'},{label:'Data',key:'data'}],
      data, 'ecocoins'
    );
  }

  static initMenu() {
    document.querySelectorAll('.admin-menu-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.admin-menu-item').forEach(i => i.classList.remove('active'));
        document.querySelectorAll('.admin-table-wrap').forEach(t => t.classList.remove('active'));
        item.classList.add('active');
        const target = item.dataset.target;
        document.getElementById(target)?.classList.add('active');
        this.currentSection = target;
      });
    });

    document.getElementById('adminClose')?.addEventListener('click', () => this.close());
    document.getElementById('adminOverlay')?.addEventListener('click', e => { if (e.target === e.currentTarget) this.close(); });
  }
}

// ═══════════════════════ GLOBAL FUNCTIONS ════════════════════════
function scrollToSection(id) { UIManager.scrollToSection(id); }
function openModal() { UserManager.openModal(); }
function closeLogin() { UserManager.closeLogin(); }
function doLogin() { UserManager.doLogin(); }
function cadastrar(type) { UserManager.cadastrar(type); }
function openAdmin() { UserManager.closeLogin(); setTimeout(() => AdminManager.open(), 200); }
function openCourse(id) { UIManager.showToast('Abrindo curso... 🎓', 'info'); }

function adminDelete(key, id) {
  StorageManager.delete(key, id);
  AdminManager.renderAll();
  UIManager.showToast('Registro excluído.', 'info');
}

function adminEdit(key, id) {
  UIManager.showToast('Funcionalidade de edição em desenvolvimento.', 'info');
}

function openAddModal() {
  AdminManager.close();
  setTimeout(() => UserManager.openModal(), 200);
}

function adminSearch() {
  const q = document.getElementById('adminSearchInput').value.toLowerCase();
  document.querySelectorAll('.admin-table tbody tr').forEach(tr => {
    tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

function adminExport() {
  const section = AdminManager.currentSection.replace('admin', '').toLowerCase();
  const data = StorageManager.get(section === 'coops' ? 'cooperativas' : section === 'ecocoins' ? 'ecocoins' : section);
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `ecoloop_${section}.json`;
  a.click(); URL.revokeObjectURL(url);
  UIManager.showToast('Exportado com sucesso!', 'success');
}

function sendContact() {
  const name = document.getElementById('contactName')?.value;
  const email = document.getElementById('contactEmail')?.value;
  const msg = document.getElementById('contactMsg')?.value;
  if (!name || !email || !msg) { UIManager.showToast('Preencha todos os campos.', 'error'); return; }
  UIManager.showToast('Mensagem enviada com sucesso! ✉', 'success');
  document.getElementById('contactName').value = '';
  document.getElementById('contactEmail').value = '';
  document.getElementById('contactPhone').value = '';
  document.getElementById('contactMsg').value = '';
}

// ═══════════════════════ DYNAMIC LISTS ════════════════════════════
function updateDynamicLists() {
  // Empresas list
  const empresasList = document.getElementById('empresasList');
  if (empresasList) {
    const empresas = StorageManager.get('empresas').slice(0, 6);
    empresasList.innerHTML = empresas.map(e => `
      <div class="partner-card">
        <div><div class="pc-name">${e.fantasia || e.razao}</div><div class="pc-sector">${e.setor || '—'}</div></div>
        <span class="pc-badge">ESG Ativo</span>
      </div>
    `).join('');
  }

  // Cooperativas list
  const cooperativasList = document.getElementById('cooperativasList');
  if (cooperativasList) {
    const coops = StorageManager.get('cooperativas');
    cooperativasList.innerHTML = coops.map(c => `
      <div class="coop-item">
        <div><div class="ci-name">${c.nome}</div><div class="ci-info">${c.cidade} — ${c.cooperados} cooperados</div></div>
        <span class="ci-badge">${c.capacidade}kg/mês</span>
      </div>
    `).join('');
  }
}

// ═══════════════════════ ESG EXPORT ══════════════════════════════
function setupEsgExport() {
  const btn = document.getElementById('btnExportEsg');
  if (btn) btn.addEventListener('click', () => {
    UIManager.showToast('Gerando Relatório ESG... ⬇', 'info');
    setTimeout(() => {
      const data = {
        plataforma: 'ECOLOOP',
        periodo: 'Janeiro – Junho 2024',
        escolas: StorageManager.get('escolas').length,
        empresas: StorageManager.get('empresas').length,
        cooperativas: StorageManager.get('cooperativas').length,
        usuarios: StorageManager.get('usuarios').length,
        materiais_coletados_kg: 2580,
        co2_evitado_kg: 5400,
        esg_score: 'A+',
        gerado_em: new Date().toLocaleString('pt-BR'),
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Relatorio_ESG_ECOLOOP_2024.json';
      a.click();
      UIManager.showToast('Relatório ESG baixado!', 'success');
    }, 1200);
  });
}

// ═══════════════════════ PARCEIRO/COOP BTNS ══════════════════════
function setupPartnerButtons() {
  document.getElementById('btnEmpresaParceira')?.addEventListener('click', () => {
    UserManager.openModal();
    setTimeout(() => document.querySelector('.modal-tab[data-type="empresa"]')?.click(), 100);
  });
  document.getElementById('btnCoopParceira')?.addEventListener('click', () => {
    UserManager.openModal();
    setTimeout(() => document.querySelector('.modal-tab[data-type="cooperativa"]')?.click(), 100);
  });
  document.getElementById('btnRegister')?.addEventListener('click', () => UserManager.openModal());
  document.getElementById('btnLogin')?.addEventListener('click', () => UserManager.openLogin());
}

// ═══════════════════════ APP INIT ════════════════════════════════
class AppManager {
  static init() {
    // Seed data
    DataSeeder.seed();

    // UI
    UIManager.initNavScroll();
    UIManager.initNavActiveLinks();
    UIManager.initSmoothLinks();
    UIManager.initHamburger();

    // Counters (delayed to let DOM render)
    setTimeout(() => UIManager.initCounters(), 200);

    // Map
    MapManager.init();

    // Dashboard (wait for section to be visible)
    const dashObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        DashboardManager.init();
        dashObs.disconnect();
      }
    }, { threshold: 0.1 });
    const dashSection = document.getElementById('dashboard');
    if (dashSection) dashObs.observe(dashSection);

    // Modal
    UserManager.initTabs();
    UserManager.initClose();

    // Admin
    AdminManager.initMenu();

    // Dynamic lists
    updateDynamicLists();

    // Partner buttons
    setupPartnerButtons();

    // ESG export
    setupEsgExport();

    // Redraw charts on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => DashboardManager.init(), 300);
    });

    console.log('%c🌿 ECOLOOP Platform v1.0 — Loaded', 'color:#39FF88; font-size:14px; font-weight:bold;');
  }
}

// ─── Boot ────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => AppManager.init());