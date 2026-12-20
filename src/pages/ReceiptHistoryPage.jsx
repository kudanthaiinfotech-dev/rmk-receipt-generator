import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Search,
  Filter,
  Eye,
  Pencil,
  Trash2,
  Download,
  FilePlus2,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  FileText,
} from 'lucide-react';
import { deleteReceipt, getReceipts } from '../services/receiptService';
import { formatCurrency, formatDateDisplay } from '../utils/formatters';
import { downloadReceiptPDF } from '../utils/pdfGenerator';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmModal from '../components/ConfirmModal';
import ReceiptTemplate from '../components/ReceiptTemplate';

export default function ReceiptHistoryPage() {
  const [receipts, setReceipts] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [page, setPage] = useState(1);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [pdfTarget, setPdfTarget] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const pdfRef = useRef(null);

  const fetchReceipts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getReceipts({
        search: search.trim(),
        type,
        startDate,
        endDate,
        page,
        limit: 10,
      });
      setReceipts(res.receipts || []);
      setPagination(res.pagination || { total: 0, page: 1, limit: 10, totalPages: 1 });
    } catch (error) {
      toast.error(error.message || 'Failed to load receipts');
    } finally {
      setLoading(false);
    }
  }, [search, type, startDate, endDate, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchReceipts();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchReceipts]);

  const handleResetFilters = () => {
    setSearch('');
    setType('');
    setStartDate('');
    setEndDate('');
    setPage(1);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteReceipt(deleteTarget._id);
      toast.success(`Receipt ${deleteTarget.receiptNumber} deleted`);
      setDeleteTarget(null);
      fetchReceipts();
    } catch (error) {
      toast.error(error.message || 'Failed to delete receipt');
    } finally {
      setDeleting(false);
    }
  };

  const handleDownloadPdf = async (receipt) => {
    setDownloadingId(receipt._id);
    setPdfTarget(receipt);
    // Allow hidden ReceiptTemplate to render before capturing
    setTimeout(async () => {
      try {
        await downloadReceiptPDF(pdfRef.current, receipt.receiptNumber);
        toast.success(`Downloaded RMK-Receipt-${receipt.receiptNumber}.pdf`);
      } catch (error) {
        toast.error(error.message || 'Failed to generate PDF');
      } finally {
        setDownloadingId(null);
        setPdfTarget(null);
      }
    }, 150);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Receipt History</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Search, filter, view, edit, or download all saved vehicle receipts.
          </p>
        </div>
        <Link
          to="/receipts/new"
          className="px-4 py-2.5 text-sm font-semibold text-white bg-rmk-royal hover:bg-rmk-dark rounded-xl shadow-sm transition-colors inline-flex items-center justify-center gap-2"
        >
          <FilePlus2 className="w-4 h-4" />
          <span>Create Receipt</span>
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search receipt no, seller, buyer, or reg no..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rmk-royal/30 focus:border-rmk-royal"
            />
          </div>

          <div className="relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-rmk-royal/30 focus:border-rmk-royal"
            >
              <option value="">All Types</option>
              <option value="Sale">Sale</option>
              <option value="Purchase">Purchase</option>
              <option value="Exchange">Exchange</option>
            </select>
          </div>

          <div>
            <input
              type="date"
              aria-label="Start date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                setPage(1);
              }}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rmk-royal/30 focus:border-rmk-royal"
            />
          </div>

          <div className="flex gap-2">
            <input
              type="date"
              aria-label="End date"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                setPage(1);
              }}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rmk-royal/30 focus:border-rmk-royal"
            />
            <button
              type="button"
              onClick={handleResetFilters}
              title="Reset filters"
              className="px-3 py-2.5 border border-slate-300 rounded-xl text-slate-600 hover:bg-slate-50 shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <LoadingSpinner label="Fetching receipts..." />
        ) : receipts.length === 0 ? (
          <div className="py-16 px-4 text-center">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-800">No receipts found</h3>
            <p className="text-sm text-slate-500 mt-1">
              Try adjusting your search or filters, or create a new receipt.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3.5">Receipt No</th>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5">Type</th>
                    <th className="px-5 py-3.5">Seller / Buyer</th>
                    <th className="px-5 py-3.5">Vehicle</th>
                    <th className="px-5 py-3.5 text-right">Amount</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {receipts.map((r) => (
                    <tr key={r._id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-5 py-3.5 font-bold text-rmk-royal whitespace-nowrap">
                        {r.receiptNumber}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">
                        {formatDateDisplay(r.receiptDate)}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-rmk-light text-rmk-navy">
                          {r.transaction?.type}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-slate-900 truncate max-w-[180px]">
                          S: {r.seller?.name}
                        </p>
                        <p className="text-xs text-slate-500 truncate max-w-[180px]">
                          B: {r.buyer?.name}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-slate-900">
                          {r.vehicle?.make} {r.vehicle?.model}
                        </p>
                        <p className="text-xs font-semibold text-slate-500 uppercase">
                          {r.vehicle?.registrationNumber}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <p className="font-bold text-slate-900">
                          {formatCurrency(r.transaction?.agreedAmount)}
                        </p>
                        <p className="text-xs text-slate-500">
                          Bal: {formatCurrency(r.transaction?.balanceAmount)}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <Link
                            to={`/receipts/${r._id}`}
                            className="p-2 text-slate-500 hover:text-rmk-royal hover:bg-rmk-light rounded-lg"
                            title="View Receipt"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <Link
                            to={`/receipts/${r._id}/edit`}
                            className="p-2 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg"
                            title="Edit Receipt"
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            disabled={downloadingId === r._id}
                            onClick={() => handleDownloadPdf(r)}
                            className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg disabled:opacity-50"
                            title="Download PDF"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(r)}
                            className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                            title="Delete Receipt"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List */}
            <div className="md:hidden divide-y divide-slate-100">
              {receipts.map((r) => (
                <div key={r._id} className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-rmk-royal">{r.receiptNumber}</span>
                      <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-rmk-light text-rmk-navy">
                        {r.transaction?.type}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500">
                      {formatDateDisplay(r.receiptDate)}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 space-y-0.5">
                    <p>
                      <span className="font-semibold text-slate-800">Vehicle:</span>{' '}
                      {r.vehicle?.make} {r.vehicle?.model} ({r.vehicle?.registrationNumber})
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Seller:</span> {r.seller?.name}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Buyer:</span> {r.buyer?.name}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <span className="text-sm font-bold text-slate-900">
                        {formatCurrency(r.transaction?.agreedAmount)}
                      </span>
                      <span className="ml-2 text-xs text-slate-500">
                        (Bal: {formatCurrency(r.transaction?.balanceAmount)})
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Link
                        to={`/receipts/${r._id}`}
                        className="p-2 text-rmk-royal bg-rmk-light rounded-lg"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/receipts/${r._id}/edit`}
                        className="p-2 text-amber-600 bg-amber-50 rounded-lg"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        disabled={downloadingId === r._id}
                        onClick={() => handleDownloadPdf(r)}
                        className="p-2 text-emerald-600 bg-emerald-50 rounded-lg"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(r)}
                        className="p-2 text-red-600 bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
              <span>
                Showing page <strong>{pagination.page}</strong> of{' '}
                <strong>{pagination.totalPages}</strong> ({pagination.total} total receipts)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={pagination.page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40 flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40 flex items-center gap-1"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Off-screen ReceiptTemplate for direct PDF download from list */}
      {pdfTarget && (
        <div className="fixed -left-[9999px] top-0 pointer-events-none" aria-hidden="true">
          <ReceiptTemplate ref={pdfRef} receipt={pdfTarget} />
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Receipt"
        message={`Are you sure you want to permanently delete receipt ${deleteTarget?.receiptNumber}? This action cannot be undone.`}
        confirmText="Delete Receipt"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
