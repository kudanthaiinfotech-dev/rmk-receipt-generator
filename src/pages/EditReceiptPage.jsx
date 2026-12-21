
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';

import {
  getReceiptById,
  updateReceipt,
} from '../services/receiptService';

import { uploadSignature } from '../services/signatureService';

import ReceiptForm from '../components/ReceiptForm';
import LiveReceiptPreview from '../components/LiveReceiptPreview';
import LoadingSpinner from '../components/LoadingSpinner';

import {
  showErrorAlert,
  showSuccessAlert,
} from '../utils/swal';

export default function EditReceiptPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [receipt, setReceipt] = useState(null);
  const [previewReceipt, setPreviewReceipt] = useState(null);
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchReceipt = async () => {
      try {
        const res = await getReceiptById(id);

        setReceipt(res.receipt);
        setPreviewReceipt(res.receipt);
      } catch (error) {
        await showErrorAlert(
          'Receipt Not Found',
          error.message || 'Unable to load receipt'
        );

        navigate('/receipts');
      } finally {
        setLoading(false);
      }
    };

    fetchReceipt();
  }, [id, navigate]);

  const handlePreviewChange = useCallback((data) => {
    setPreviewReceipt(data);
  }, []);

  // Upload only newly drawn Base64 signatures.
  // Existing Cloudinary objects are reused.
  const uploadIfNewSignature = async (signature) => {
    if (!signature) return '';

    if (
      typeof signature === 'object' &&
      signature.imageUrl &&
      signature.publicId
    ) {
      return signature;
    }

    if (
      typeof signature === 'string' &&
      signature.startsWith('data:image/png;base64,')
    ) {
      return await uploadSignature(signature);
    }

    // Preserve legacy signatures.
    return signature;
  };

  const handleUpdate = async (payload) => {
    setSubmitting(true);

    try {
      const [sellerSignature, buyerSignature] = await Promise.all([
        uploadIfNewSignature(
          payload.signatures?.sellerSignature
        ),
        uploadIfNewSignature(
          payload.signatures?.buyerSignature
        ),
      ]);

      const updatedPayload = {
        ...payload,
        signatures: {
          sellerSignature,
          buyerSignature,
        },
      };

      const res = await updateReceipt(id, updatedPayload);

      await showSuccessAlert(
        'Receipt Updated!',
        `Receipt ${res.receipt.receiptNumber} has been updated.`
      );

      navigate(`/receipts/${id}`);
    } catch (error) {
      await showErrorAlert(
        'Update Failed',
        error.message || 'Failed to update receipt'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading receipt details..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            to={`/receipts/${id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rmk-royal hover:underline mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Receipt Preview</span>
          </Link>

          <h1 className="text-2xl font-bold text-slate-900">
            Edit Receipt {receipt?.receiptNumber}
          </h1>

          <p className="text-sm text-slate-500 mt-0.5">
            Update receipt details — changes appear live in the preview on the right.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowMobilePreview((prev) => !prev)}
          className="xl:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-rmk-navy bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50"
        >
          {showMobilePreview ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}

          <span>
            {showMobilePreview
              ? 'Hide Live Preview'
              : 'Show Live Preview'}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7">
          <ReceiptForm
            initialData={receipt}
            onSubmit={handleUpdate}
            onChange={handlePreviewChange}
            submitting={submitting}
            submitLabel="Update Receipt"
          />
        </div>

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
