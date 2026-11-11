'use strict';
(() => {
  const el = id => document.getElementById(id);
  const names = {pedidos:'Pedidos',relatorios:'Relatórios',aplicacao:'Aplicação interna'};
  const queues = {pedidos:'Operações DEMO',relatorios:'Dados DEMO',aplicacao:'Projeto DEMO'};
  let records = [], pending = null, history = [];
  const line = (tag,text) => {const n = document.createElement(tag);n.textContent=text;return n;};
  const list = (id,items) => el(id).replaceChildren(...items.map(t=>line('li',t)));
  const norm = text => text.trim().toLowerCase().replace(/\s+/g,' ');
  const defaults = () => {el('nome').value='Ana Demo';el('email').value='ana@empresa-demo.example';el('empresa').value='Empresa Exemplo DEMO';el('processo').value='pedidos';el('descricao').value='Os pedidos chegam por email e são copiados para uma folha de cálculo.';};
  function renderRecords(){list('registos',records.length?records.map(r=>`${r.id} · ${names[r.processo]} · ${r.fila} · ${r.estado}`):['Ainda sem registos.']);list('etapas',history.length?history:['Preencha ou escolha um cenário.']);}
  el('cenario').addEventListener('change',()=>{defaults();if(el('cenario').value==='incompleto')el('descricao').value='';el('erro').textContent='';});
  el('pedido-form').addEventListener('submit',event=>{
    event.preventDefault();
    const data={nome:el('nome').value.trim(),email:el('email').value.trim(),empresa:el('empresa').value.trim(),processo:el('processo').value,descricao:el('descricao').value.trim()};
    const errors=[];
    ['nome','email','descricao'].forEach(id=>{el(id).removeAttribute('aria-invalid');el(id).removeAttribute('aria-describedby');});
    if(!data.nome)errors.push(['nome','Indique o seu nome fictício.']);
    if(!data.email||!el('email').checkValidity())errors.push(['email','Verifique o endereço de email fictício.']);
    if(!data.descricao)errors.push(['descricao','Descreva brevemente a tarefa fictícia.']);
    if(errors.length){el('erro').textContent=errors.map(e=>e[1]).join(' ');errors.forEach(([id])=>{el(id).setAttribute('aria-invalid','true');el(id).setAttribute('aria-describedby','erro');});el(errors[0][0]).focus();return;}
    el('erro').textContent='';
    const key=[norm(data.email),data.processo,norm(data.descricao)].join('|');
    const exists=records.find(r=>r.key===key);
    if(exists){el('pedido-saida').textContent=`DEMO: pedido repetido. Mantido ${exists.id}; não foi criado outro registo.`;history.push(`Duplicado detetado : ${exists.id} mantido.`);renderRecords();return;}
    if(pending){el('pedido-saida').textContent='DEMO: existe uma falha pendente. Reprocesse ou reponha a demo antes de criar outro pedido.';return;}
    const record={...data,key,id:`DEMO-${String(records.length+1).padStart(3,'0')}`,fila:queues[data.processo],estado:'Por analisar'};
    history.push('Entrada validada localmente.');
    if(el('cenario').value==='falha'){
      pending=record;el('pedido-saida').textContent='DEMO: falha de ligação simulada. Receção não confirmada; nenhum registo foi criado. Os dados ficam apenas nesta janela para reprocessar.';history.push('Falha simulada antes do registo : revisão/retentativa necessária.');el('reprocessar').hidden=false;
    }else complete(record);
    renderRecords();
  });
  function complete(record){records.push(record);history.push(`${record.id} registado na memória desta janela; fila ${record.fila}.`,`Confirmação simulada: ${record.id} está por analisar. Nenhuma mensagem enviada.`);el('pedido-saida').textContent=`DEMO: ${record.id} registado localmente e atribuído à fila ${record.fila}. Confirmação apenas simulada. Próxima ação: uma pessoa analisa o pedido; não foi marcada reunião nem enviado orçamento.`;}
  el('reprocessar').addEventListener('click',()=>{if(!pending)return;history.push('Ligação recuperada nesta simulação.');complete(pending);pending=null;el('reprocessar').hidden=true;renderRecords();});
  el('repor-pedido').addEventListener('click',()=>{records=[];pending=null;history=[];defaults();el('cenario').value='normal';el('erro').textContent='';['nome','email','descricao'].forEach(id=>{el(id).removeAttribute('aria-invalid');el(id).removeAttribute('aria-describedby');});el('pedido-saida').textContent='À espera de uma simulação.';el('reprocessar').hidden=true;renderRecords();});
  function dashboard(){
    const reference=Date.parse('2026-11-11T10:00:00Z');
    const rows=window.FORSCALE_DEMO_DATA.filter(r=>el('filtro').value==='todos'||r.processo===el('filtro').value);
    const answered=rows.filter(r=>r.resposta!==null);
    el('total').textContent=rows.length;
    el('abertos').textContent=rows.filter(r=>r.estado!=='Concluído').length;
    el('atrasados').textContent=rows.filter(r=>r.estado!=='Concluído'&&Date.parse(r.proxima)<reference).length;
    el('resposta').textContent=answered.length?`${new Intl.NumberFormat('pt-PT',{maximumFractionDigits:1}).format(answered.reduce((s,r)=>s+r.resposta,0)/answered.length)} min`:'Sem respostas';
    el('dados').replaceChildren(...rows.map(r=>{const tr=document.createElement('tr');[r.id,names[r.processo],r.estado,new Intl.DateTimeFormat('pt-PT',{timeZone:'Europe/Lisbon',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date(r.proxima)),r.resposta===null?'Pendente':`${r.resposta} min`].forEach(v=>tr.append(line('td',v)));return tr;}));
  }
  el('filtro').addEventListener('change',dashboard);dashboard();
  let stage=0,taskHistory=['Tarefa fictícia criada : por iniciar.'];
  const states=['Por iniciar','Em preparação','Aguarda aprovação','Concluída'];
  function task(){el('estado-tarefa').textContent=states[stage];el('avancar').textContent=['Iniciar tarefa','Enviar para aprovação','Aprovar conclusão','Tarefa concluída'][stage];el('avancar').disabled=stage===3;el('devolver').hidden=stage!==2;el('revisao').disabled=stage!==2;list('historico',taskHistory);}
  el('avancar').addEventListener('click',()=>{if(stage===2&&!el('revisao').checked){el('app-mensagem').textContent='DEMO: confirme a revisão dos dados antes de aprovar.';return;}if(stage>=3)return;stage++;taskHistory.push(`${states[stage]} : ação humana simulada.`);el('app-mensagem').textContent=stage===3?'DEMO: conclusão aprovada localmente. Nenhum relatório enviado.':`DEMO: ${states[stage].toLowerCase()}.`;task();});
  el('devolver').addEventListener('click',()=>{stage=1;el('revisao').checked=false;taskHistory.push('Devolvida para correção : preparação retomada.');el('app-mensagem').textContent='DEMO: tarefa devolvida à preparação.';task();});
  el('repor-tarefa').addEventListener('click',()=>{stage=0;taskHistory=['Tarefa fictícia criada : por iniciar.'];el('revisao').checked=false;el('app-mensagem').textContent='DEMO reposta.';task();});task();
})();
