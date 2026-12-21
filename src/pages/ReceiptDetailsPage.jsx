import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Printer, Pencil, Trash2 } from 'lucide-react';
import { deleteReceipt, getReceiptById } from '../services/receiptService';
import { downloadReceiptPDF } from '../utils/pdfGenerator';
import LoadingSpinner from '../components/LoadingSpinner';
import ReceiptTemplate from '../components/ReceiptTemplate';
import { showConfirmAlert, showErrorAlert, showSuccessAlert } from '../utils/swal';

export default function ReceiptDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const receiptRef = useRef(null);

  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const fetchReceipt = async () => {
      try {
        const res = await getReceiptById(id);
        setReceipt(res.receipt);
      } catch (error) {
        await showErrorAlert('Receipt Not Found', error.message || 'Receipt not found');
        navigate('/receipts');
      } finally {
        setLoading(false);
      }
    };
    fetchReceipt();
  }, [id, navigate]);

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      await downloadReceiptPDF(receiptRef.current, receipt.receiptNumber);
      await showSuccessAlert(
        'PDF Downloaded!',
        `RMK-Receipt-${receipt.receiptNumber}.pdf has been saved.`
      );
    } catch (error) {
      await showErrorAlert('Download Failed', error.message || 'Failed to generate PDF');
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDelete = async () => {
    const confirmed = await showConfirmAlert({
      title: 'Delete Receipt?',
      text: `Are you sure you want to permanently delete receipt ${receipt?.receiptNumber}?`,
      confirmText: 'Yes, Delete',
      isDanger: true,
    });
    if (!confirmed) return;

    try {
      await deleteReceipt(id);
      await showSuccessAlert('Deleted!', `Receipt ${receipt.receiptNumber} has been deleted.`);
      navigate('/receipts');
    } catch (error) {
      await showErrorAlert('Delete Failed', error.message || 'Failed to delete receipt');
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading receipt preview..." />;
  }

  return (
    <div className="space-y-5">
      {/* Action Bar */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <Link
            to="/receipts"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rmk-royal hover:underline mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Receipt History</span>
          </Link>
          <h1 className="text-xl font-bold text-slate-900">
            Receipt {receipt?.receiptNumber}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={downloading}
            onClick={handleDownloadPdf}
            className="px-4 py-2.5 bg-rmk-royal hover:bg-rmk-dark text-white text-sm font-semibold rounded-xl shadow-sm transition-colors flex items-center gap-2 disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            <span>{downloading ? 'Generating PDF...' : 'Download PDF'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="px-4 py-2.5 bg-rmk-navy hover:bg-rmk-dark text-white text-sm font-semibold rounded-xl shadow-sm transition-colors flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print Receipt</span>
          </button>

          <Link
            to={`/receipts/${id}/edit`}
            className="px-4 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-xl transition-colors flex items-center gap-2"
          >
            <Pencil className="w-4 h-4" />
            <span>Edit</span>
          </Link>

          <button
            type="button"
            onClick={handleDelete}
            className="px-4 py-2.5 bg-red-50 border border-red-200 hover:bg-red-100 text-red-700 text-sm font-semibold rounded-xl transition-colors flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* A4 Receipt Preview */}
      <div className="overflow-x-auto pb-4">
        <ReceiptTemplate ref={receiptRef} receipt={receipt} />
      </div>
    </div>
  );
}
