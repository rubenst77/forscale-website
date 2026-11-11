'use strict';
// Conjunto integralmente fictício. Nenhum valor representa atividade da ForScale.
window.FORSCALE_DEMO_DATA = Object.freeze([
  {id:'D-001',processo:'pedidos',estado:'Em análise',proxima:'2026-11-10T12:00:00Z',resposta:30},
  {id:'D-002',processo:'pedidos',estado:'Concluído',proxima:'2026-11-10T15:00:00Z',resposta:60},
  {id:'D-003',processo:'relatorios',estado:'Por responder',proxima:'2026-11-11T15:00:00Z',resposta:null},
  {id:'D-004',processo:'aplicacao',estado:'Em análise',proxima:'2026-11-09T17:00:00Z',resposta:90},
  {id:'D-005',processo:'relatorios',estado:'Concluído',proxima:'2026-11-09T16:00:00Z',resposta:20},
  {id:'D-006',processo:'pedidos',estado:'Por responder',proxima:'2026-11-11T16:00:00Z',resposta:null}
].map(Object.freeze));
