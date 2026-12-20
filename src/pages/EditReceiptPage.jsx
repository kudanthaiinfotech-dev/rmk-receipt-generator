import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { getReceiptById, updateReceipt } from '../services/receiptService';
import ReceiptForm from '../components/ReceiptForm';
import LoadingSpinner from '../components/LoadingSpinner';

export default function EditReceiptPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchReceipt = async () => {
      try {
        const res = await getReceiptById(id);
        setReceipt(res.receipt);
      } catch (error) {
        toast.error(error.message || 'Receipt not found');
        navigate('/receipts');
      } finally {
        setLoading(false);
      }
    };
    fetchReceipt();
  }, [id, navigate]);

  const handleUpdate = async (payload) => {
    setSubmitting(true);
    try {
      const res = await updateReceipt(id, payload);
      toast.success(`Receipt ${res.receipt.receiptNumber} updated!`);
      navigate(`/receipts/${id}`);
    } catch (error) {
      toast.error(error.message || 'Failed to update receipt');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading receipt details..." />;
  }

  return (
    <div className="space-y-6">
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
          Update receipt details in MongoDB Atlas.
        </p>
      </div>

      <ReceiptForm
        initialData={receipt}
        onSubmit={handleUpdate}
        submitting={submitting}
        submitLabel="Update Receipt"
      />
    </div>
  );
}
