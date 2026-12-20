import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { createReceipt } from '../services/receiptService';
import ReceiptForm from '../components/ReceiptForm';

export default function CreateReceiptPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (payload) => {
    setSubmitting(true);
    try {
      const res = await createReceipt(payload);
      toast.success(`Receipt ${res.receipt.receiptNumber} created!`);
      navigate(`/receipts/${res.receipt._id}`);
    } catch (error) {
      toast.error(error.message || 'Failed to create receipt');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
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
            Fill in seller, buyer, vehicle, and transaction details to generate an official RMK receipt.
          </p>
        </div>
      </div>

      <ReceiptForm
        onSubmit={handleCreate}
        submitting={submitting}
        submitLabel="Generate & Save Receipt"
      />
    </div>
  );
}
