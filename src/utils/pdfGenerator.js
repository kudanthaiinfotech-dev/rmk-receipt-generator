import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export const downloadReceiptPDF = async (element, receiptNumber) => {
  if (!element) {
    throw new Error('Receipt element not found');
  }

  const canvas = await html2canvas(element, {
    scale: 2.5,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
  const safeNumber = receiptNumber ? receiptNumber.replace(/[^a-zA-Z0-9_-]/g, '') : 'DRAFT';
  pdf.save(`RMK-Receipt-${safeNumber}.pdf`);
};
