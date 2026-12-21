import { useCallback, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { createReceipt } from '../services/receiptService';
import ReceiptForm from '../components/ReceiptForm';
import LiveReceiptPreview from '../components/LiveReceiptPreview';
import { toDateInputValue } from '../utils/formatters';
import { showErrorAlert, showSuccessAlert } from '../utils/swal';
import { uploadSignature } from '../services/signatureService';

export default function CreateReceiptPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [previewReceipt, setPreviewReceipt] = useState({
    receiptNumber: '',
    receiptDate: toDateInputValue(new Date()),
    seller: {},
    buyer: {},
    vehicle: { fuelType: 'Petrol', year: new Date().getFullYear() },
    transaction: { type: 'Sale', paymentMode: 'Cash', agreedAmount: 0, amountReceived: 0, balanceAmount: 0 },
    signatures: { sellerSignature: '', buyerSignature: '' },
  });

  const handlePreviewChange = useCallback((data) => {
    setPreviewReceipt(data);
  }, []);

  const uploadIfDataUrl = async (signature) => {
    if (!signature) return '';
    if (typeof signature === 'string' && signature.startsWith('data:image/png;base64,')) {
      return uploadSignature(signature);
    }
    return signature;
  };

  const handleCreate = async (payload) => {
    setSubmitting(true);
    try {
      const sellerSignature = payload.signatures?.sellerSignature;
      const buyerSignature = payload.signatures?.buyerSignature;

      const [sellerUpload, buyerUpload] = await Promise.all([
        uploadIfDataUrl(sellerSignature),
        uploadIfDataUrl(buyerSignature),
      ]);

      const updatedPayload = {
        ...payload,
        signatures: {
          sellerSignature: sellerUpload || '',
          buyerSignature: buyerUpload || '',
        },
      };

      const res = await createReceipt(updatedPayload);

      await showSuccessAlert(
        'Receipt Created!',
        `Receipt ${res.receipt.receiptNumber} has been saved.`
      );
      navigate(`/receipts/${res.receipt._id}`);
    } catch (error) {
      await showErrorAlert('Creation Failed', error.message || 'Failed to create receipt');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            to="/receipts"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rmk-royal hover:underline mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Receipts</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Create Vehicle Receipt</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            As you type on the left, the official RMK receipt preview on the right updates live.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowMobilePreview((prev) => !prev)}
          className="xl:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-rmk-navy bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50"
        >
          {showMobilePreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showMobilePreview ? 'Hide Live Preview' : 'Show Live Preview'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Side: Receipt Input Form */}
        <div className="xl:col-span-7">
          <ReceiptForm
            onSubmit={handleCreate}
            onChange={handlePreviewChange}
            submitting={submitting}
            submitLabel="Generate & Save Receipt"
          />
        </div>

        {/* Right Side: Live Receipt Preview */}
        <div
          className={`xl:col-span-5 xl:sticky xl:top-6 ${
            showMobilePreview ? 'block' : 'hidden xl:block'
          }`}
        >
          <LiveReceiptPreview receipt={previewReceipt} />
        </div>
      </div>
    </div>
  );
}
