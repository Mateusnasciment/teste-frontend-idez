import type { Transaction } from '@modules/transactions/types';
import { formatCurrency } from './currency';
import { formatDate } from './date';

export const generatePDF = async (transactions: Transaction[], period: { start: string; end: string }): Promise<Blob> => {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text('Extrato Bancário', 14, 20);

  doc.setFontSize(10);
  doc.text(`Período: ${formatDate(period.start)} até ${formatDate(period.end)}`, 14, 28);
  doc.text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, 14, 34);

  let yPos = 45;
  const lineHeight = 8;
  const pageHeight = 297;
  const margin = 14;

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Data', margin, yPos);
  doc.text('Descrição', margin + 20, yPos);
  doc.text('Categoria', margin + 70, yPos);
  doc.text('Tipo', margin + 100, yPos);
  doc.text('Valor', margin + 130, yPos, { align: 'right' });
  doc.text('Status', margin + 160, yPos);

  yPos += 5;
  doc.line(margin, yPos, 200, yPos);
  yPos += lineHeight;

  doc.setFont('helvetica', 'normal');
  for (const transaction of transactions) {
    if (yPos > pageHeight - 20) {
      doc.addPage();
      yPos = 20;
    }

    const amountFormatted = transaction.type === 'income'
      ? `+ ${formatCurrency(transaction.amount)}`
      : `- ${formatCurrency(transaction.amount)}`;

    const color = transaction.type === 'income' ? [0, 128, 0] as [number, number, number] : [128, 0, 0] as [number, number, number];
    doc.setTextColor(color[0], color[1], color[2]);

    doc.text(formatDate(transaction.date), margin, yPos);
    doc.text(transaction.description, margin + 20, yPos);
    doc.text(transaction.category, margin + 70, yPos);
    doc.text(transaction.type === 'income' ? 'Receita' : 'Despesa', margin + 100, yPos);
    doc.text(amountFormatted, margin + 130, yPos, { align: 'right' });
    doc.text(transaction.status, margin + 160, yPos);

    yPos += lineHeight;
  }

  return doc.output('blob');
};

export const generateOFX = (transactions: Transaction[], period: { start: string; end: string }): string => {
  let ofx = `OFXHEADER: 100
DATA:OFXSGML
VERSION:102
SECURITY:NONE
ENCODING:USASCII
CHARSET:1252
COMPRESSION:NONE
OLDFILEUID:NONE
NEWFILEUID:NONE

<OFX>
  <SIGNONMSGSRSV1>
    <SONRS>
      <STATUS>
        <CODE>0
        <SEVERITY>INFO
      </STATUS>
      <DTSERVER>${new Date().toISOString()}
      <LANGUAGE>PTB
      <FI>
        <ORG>Banco Digital
        <FID>1234
      </FI>
    </SONRS>
  </SIGNONMSGSRSV1>
  <BANKMSGSRSV1>
    <STMTTRNRS>
      <TRNUID>1
      <STATUS>
        <CODE>0
        <SEVERITY>INFO
      </STATUS>
      <STMTRS>
        <CURDEF>BRL
        <BANKACCTFROM>
          <BANKID>1234
          <ACCTID>00000-0
          <ACCTTYPE>CHECKING
        </BANKACCTFROM>
        <BANKTRANLIST>
          <DTSTART>${period.start.replace(/-/g, '')}
          <DTEND>${period.end.replace(/-/g, '')}
`;

  transactions.forEach((transaction) => {
    const amount = transaction.type === 'income' ? transaction.amount : -transaction.amount;
    ofx += `          <STMTTRN>
            <TRNTYPE>${transaction.type === 'income' ? 'CREDIT' : 'DEBIT'}
            <DTPOSTED>${transaction.date.replace(/-/g, '').replace(/[:.]/g, '').slice(0, 14)}
            <TRNAMT>${amount.toFixed(2)}
            <FITID>${transaction.id}
            <NAME>${transaction.description}
            <MEMO>${transaction.category} - ${transaction.status}
          </STMTTRN>
`;
  });

  ofx += `        </BANKTRANLIST>
      </STMTRS>
    </STMTTRNRS>
  </BANKMSGSRSV1>
</OFX>`;

  return ofx;
};

export const generateCSV = (transactions: Transaction[]): string => {
  const headers = ['Data', 'Descrição', 'Categoria', 'Tipo', 'Valor', 'Status', 'Notas'];
  const rows = transactions.map((t) => [
    formatDate(t.date),
    t.description,
    t.category,
    t.type === 'income' ? 'Receita' : 'Despesa',
    t.amount.toFixed(2).replace('.', ','),
    t.status,
    t.notes || '',
  ]);

  return [headers, ...rows].map((row) => row.join(';')).join('\n');
};

export const exportToFile = (
  content: Blob | string,
  filename: string,
  type: string
): void => {
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
