/**
 * Nold · Diagnóstico → Google Planilha
 * Recebe o lead do /diagnostico (POST em JSON) e grava uma linha na aba "Leads".
 * Como publicar: veja o README-diagnostico.md desta pasta.
 */

var ABA = 'Leads';

// A ordem das colunas. Para acrescentar uma, ponha no fim (as linhas antigas ficam em branco nela).
var COLUNAS = [
  ['criado_em', 'Recebido em'],
  ['temperatura', 'Temperatura'],
  ['nome', 'Nome'],
  ['whatsapp', 'WhatsApp'],
  ['instagram', 'Instagram'],
  ['negocio', 'Negócio'],
  ['ramo', 'Ramo'],
  ['espaco', 'Espaço físico'],
  ['momento', 'Momento'],
  ['objetivo', 'Objetivo'],
  ['faturamento_hoje', 'Faturamento hoje'],
  ['meta_crescimento', 'Meta de crescimento'],
  ['nota_geral', 'Nota geral'],
  ['faixa', 'Faixa'],
  ['comece_por', 'Comece por'],
  ['mais_fraco', 'Cômodo mais fraco'],
  ['nota_receita', 'Receita'],
  ['nota_marca', 'Marca'],
  ['nota_entrada', 'Entrada'],
  ['nota_lugar', 'Lugar'],
  ['nota_fala', 'Fala'],
  ['respostas', 'Respostas (id: pontos)'],
  ['utm_source', 'utm_source'],
  ['utm_medium', 'utm_medium'],
  ['utm_campaign', 'utm_campaign'],
  ['de', 'Botão de origem'],
  ['referencia', 'Site de origem'],
  ['consentimento_lgpd', 'Consentimento LGPD'],
  ['retrato', 'Retrato (link)'],
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents || '{}');
    var aba = pegaAba_();
    var linha = COLUNAS.map(function (c) {
      var v = d[c[0]];
      if (v === undefined || v === null) return '';
      if (c[0] === 'criado_em') return new Date(v);
      // evita que a planilha leia texto como fórmula (=, +, -, @)
      if (typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v;
      return v;
    });
    aba.appendRow(linha);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, erro: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Abrir a URL /exec no navegador só confirma que está no ar.
function doGet() {
  return ContentService.createTextOutput('Diagnóstico Nold: planilha no ar.');
}

function pegaAba_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var aba = ss.getSheetByName(ABA) || ss.insertSheet(ABA);
  if (aba.getLastRow() === 0) {
    aba.appendRow(COLUNAS.map(function (c) { return c[1]; }));
    aba.setFrozenRows(1);
    aba.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold').setBackground('#053225').setFontColor('#F6F6F6');
    aba.getRange(2, 1, 999, 1).setNumberFormat('dd/MM/yyyy HH:mm');
  }
  return aba;
}

// Rode uma vez pelo editor (botão Executar) para testar sem o site.
function teste() {
  doPost({ postData: { contents: JSON.stringify({
    criado_em: new Date().toISOString(), temperatura: 'morno', nome: 'Teste', whatsapp: '(11) 90000-0000',
    negocio: 'Negócio de teste', nota_geral: 50, faixa: 'Esboço', comece_por: 'Entrada', de: 'teste'
  }) } });
}
