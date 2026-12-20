import { useEffect, useState } from 'react';
import { Save, Calculator } from 'lucide-react';
import { formatCurrency, toDateInputValue } from '../utils/formatters';

const DEFAULT_FORM = {
  receiptDate: toDateInputValue(new Date()),
  seller: {
    name: '',
    address: '',
    contactNumber: '',
  },
  buyer: {
    name: '',
    address: '',
    contactNumber: '',
  },
  vehicle: {
    make: '',
    model: '',
    year: new Date().getFullYear(),
    color: '',
    fuelType: 'Petrol',
    registrationNumber: '',
    engineNumber: '',
    chassisNumber: '',
    odometerReading: '',
  },
  transaction: {
    type: 'Sale',
    agreedAmount: '',
    amountReceived: '',
    paymentMode: 'Cash',
    referenceNumber: '',
  },
};

export default function ReceiptForm({
  initialData = null,
  onSubmit,
  submitting = false,
  submitLabel = 'Save Receipt',
}) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        receiptDate: toDateInputValue(initialData.receiptDate),
        seller: {
          name: initialData.seller?.name || '',
          address: initialData.seller?.address || '',
          contactNumber: initialData.seller?.contactNumber || '',
        },
        buyer: {
          name: initialData.buyer?.name || '',
          address: initialData.buyer?.address || '',
          contactNumber: initialData.buyer?.contactNumber || '',
        },
        vehicle: {
          make: initialData.vehicle?.make || '',
          model: initialData.vehicle?.model || '',
          year: initialData.vehicle?.year || new Date().getFullYear(),
          color: initialData.vehicle?.color || '',
          fuelType: initialData.vehicle?.fuelType || 'Petrol',
          registrationNumber: initialData.vehicle?.registrationNumber || '',
          engineNumber: initialData.vehicle?.engineNumber || '',
          chassisNumber: initialData.vehicle?.chassisNumber || '',
          odometerReading: initialData.vehicle?.odometerReading ?? '',
        },
        transaction: {
          type: initialData.transaction?.type || 'Sale',
          agreedAmount: initialData.transaction?.agreedAmount ?? '',
          amountReceived: initialData.transaction?.amountReceived ?? '',
          paymentMode: initialData.transaction?.paymentMode || 'Cash',
          referenceNumber: initialData.transaction?.referenceNumber || '',
        },
      });
    }
  }, [initialData]);

  const agreedNum = Number(form.transaction.agreedAmount || 0);
  const receivedNum = Number(form.transaction.amountReceived || 0);
  const balanceAmount =
    !Number.isNaN(agreedNum) && !Number.isNaN(receivedNum)
      ? Math.max(0, Math.round((agreedNum - receivedNum) * 100) / 100)
      : 0;

  const updateNested = (section, field, value) => {
    setForm((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
    const errKey = `${section}.${field}`;
    if (errors[errKey]) {
      setErrors((prev) => ({ ...prev, [errKey]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!form.receiptDate) newErrors.receiptDate = 'Date is required';
    if (!form.seller.name.trim()) newErrors['seller.name'] = "Seller's name is required";
    if (!form.seller.contactNumber.trim())
      newErrors['seller.contactNumber'] = "Seller's contact is required";
    if (!form.seller.address.trim()) newErrors['seller.address'] = "Seller's address is required";

    if (!form.buyer.name.trim()) newErrors['buyer.name'] = "Buyer's name is required";
    if (!form.buyer.contactNumber.trim())
      newErrors['buyer.contactNumber'] = "Buyer's contact is required";
    if (!form.buyer.address.trim()) newErrors['buyer.address'] = "Buyer's address is required";

    if (!form.vehicle.make.trim()) newErrors['vehicle.make'] = 'Make is required';
    if (!form.vehicle.model.trim()) newErrors['vehicle.model'] = 'Model is required';
    const yr = Number(form.vehicle.year);
    if (!yr || yr < 1950 || yr > 2100) newErrors['vehicle.year'] = 'Valid year (1950–2100) required';
    if (!form.vehicle.color.trim()) newErrors['vehicle.color'] = 'Color is required';
    if (!form.vehicle.fuelType.trim()) newErrors['vehicle.fuelType'] = 'Fuel type is required';
    if (!form.vehicle.registrationNumber.trim())
      newErrors['vehicle.registrationNumber'] = 'Registration number is required';
    if (!form.vehicle.engineNumber.trim())
      newErrors['vehicle.engineNumber'] = 'Engine number is required';
    if (!form.vehicle.chassisNumber.trim())
      newErrors['vehicle.chassisNumber'] = 'Chassis number is required';
    if (
      form.vehicle.odometerReading === '' ||
      Number(form.vehicle.odometerReading) < 0 ||
      Number.isNaN(Number(form.vehicle.odometerReading))
    ) {
      newErrors['vehicle.odometerReading'] = 'Valid non-negative odometer reading required';
    }

    if (
      form.transaction.agreedAmount === '' ||
      Number(form.transaction.agreedAmount) < 0 ||
      Number.isNaN(Number(form.transaction.agreedAmount))
    ) {
      newErrors['transaction.agreedAmount'] = 'Valid non-negative amount required';
    }
    if (
      form.transaction.amountReceived === '' ||
      Number(form.transaction.amountReceived) < 0 ||
      Number.isNaN(Number(form.transaction.amountReceived))
    ) {
      newErrors['transaction.amountReceived'] = 'Valid non-negative amount required';
    } else if (Number(form.transaction.amountReceived) > Number(form.transaction.agreedAmount)) {
      newErrors['transaction.amountReceived'] = 'Amount received cannot exceed agreed amount';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      receiptDate: form.receiptDate,
      seller: form.seller,
      buyer: form.buyer,
      vehicle: {
        ...form.vehicle,
        year: Number(form.vehicle.year),
        odometerReading: Number(form.vehicle.odometerReading),
      },
      transaction: {
        ...form.transaction,
        agreedAmount: Number(form.transaction.agreedAmount),
        amountReceived: Number(form.transaction.amountReceived),
      },
    });
  };

  const inputClass = (errKey) =>
    `w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-rmk-royal/30 transition-colors ${
      errors[errKey] ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-rmk-royal'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* A. Receipt Information */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 bg-rmk-navy text-white font-semibold text-sm">
          A. Receipt Information
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Receipt Number
            </label>
            <input
              type="text"
              disabled
              value={initialData?.receiptNumber || 'Auto-generated on save'}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-100 text-slate-500 border border-slate-200 rounded-xl cursor-not-allowed font-medium"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Receipt Date *
            </label>
            <input
              type="date"
              value={form.receiptDate}
              onChange={(e) => setForm((prev) => ({ ...prev, receiptDate: e.target.value }))}
              className={inputClass('receiptDate')}
            />
            {errors.receiptDate && (
              <p className="mt-1 text-xs text-red-600">{errors.receiptDate}</p>
            )}
          </div>
        </div>
      </section>

      {/* B. Seller & C. Buyer Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* B. Seller Details */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 bg-rmk-dark text-white font-semibold text-sm">
            B. Seller Details
          </div>
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Seller&apos;s Name *
              </label>
              <input
                type="text"
                placeholder="Enter seller full name"
                value={form.seller.name}
                onChange={(e) => updateNested('seller', 'name', e.target.value)}
                className={inputClass('seller.name')}
              />
              {errors['seller.name'] && (
                <p className="mt-1 text-xs text-red-600">{errors['seller.name']}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Contact Number *
              </label>
              <input
                type="tel"
                placeholder="e.g. 98765 43210"
                value={form.seller.contactNumber}
                onChange={(e) => updateNested('seller', 'contactNumber', e.target.value)}
                className={inputClass('seller.contactNumber')}
              />
              {errors['seller.contactNumber'] && (
                <p className="mt-1 text-xs text-red-600">{errors['seller.contactNumber']}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Address *
              </label>
              <textarea
                rows={2}
                placeholder="Enter seller address"
                value={form.seller.address}
                onChange={(e) => updateNested('seller', 'address', e.target.value)}
                className={inputClass('seller.address')}
              />
              {errors['seller.address'] && (
                <p className="mt-1 text-xs text-red-600">{errors['seller.address']}</p>
              )}
            </div>
          </div>
        </section>

        {/* C. Buyer Details */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 bg-rmk-royal text-white font-semibold text-sm">
            C. Buyer Details
          </div>
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Buyer&apos;s Name *
              </label>
              <input
                type="text"
                placeholder="Enter buyer full name"
                value={form.buyer.name}
                onChange={(e) => updateNested('buyer', 'name', e.target.value)}
                className={inputClass('buyer.name')}
              />
              {errors['buyer.name'] && (
                <p className="mt-1 text-xs text-red-600">{errors['buyer.name']}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Contact Number *
              </label>
              <input
                type="tel"
                placeholder="e.g. 98765 43210"
                value={form.buyer.contactNumber}
                onChange={(e) => updateNested('buyer', 'contactNumber', e.target.value)}
                className={inputClass('buyer.contactNumber')}
              />
              {errors['buyer.contactNumber'] && (
                <p className="mt-1 text-xs text-red-600">{errors['buyer.contactNumber']}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Address *
              </label>
              <textarea
                rows={2}
                placeholder="Enter buyer address"
                value={form.buyer.address}
                onChange={(e) => updateNested('buyer', 'address', e.target.value)}
                className={inputClass('buyer.address')}
              />
              {errors['buyer.address'] && (
                <p className="mt-1 text-xs text-red-600">{errors['buyer.address']}</p>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* D. Vehicle Details */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 bg-rmk-navy text-white font-semibold text-sm">
          D. Vehicle Details
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Make *
            </label>
            <input
              type="text"
              placeholder="e.g. Maruti Suzuki / Royal Enfield"
              value={form.vehicle.make}
              onChange={(e) => updateNested('vehicle', 'make', e.target.value)}
              className={inputClass('vehicle.make')}
            />
            {errors['vehicle.make'] && (
              <p className="mt-1 text-xs text-red-600">{errors['vehicle.make']}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Model *
            </label>
            <input
              type="text"
              placeholder="e.g. Swift VXI / Classic 350"
              value={form.vehicle.model}
              onChange={(e) => updateNested('vehicle', 'model', e.target.value)}
              className={inputClass('vehicle.model')}
            />
            {errors['vehicle.model'] && (
              <p className="mt-1 text-xs text-red-600">{errors['vehicle.model']}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Year of Manufacture *
            </label>
            <input
              type="number"
              min="1950"
              max="2100"
              value={form.vehicle.year}
              onChange={(e) => updateNested('vehicle', 'year', e.target.value)}
              className={inputClass('vehicle.year')}
            />
            {errors['vehicle.year'] && (
              <p className="mt-1 text-xs text-red-600">{errors['vehicle.year']}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Color *
            </label>
            <input
              type="text"
              placeholder="e.g. Pearl White"
              value={form.vehicle.color}
              onChange={(e) => updateNested('vehicle', 'color', e.target.value)}
              className={inputClass('vehicle.color')}
            />
            {errors['vehicle.color'] && (
              <p className="mt-1 text-xs text-red-600">{errors['vehicle.color']}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Fuel Type *
            </label>
            <select
              value={form.vehicle.fuelType}
              onChange={(e) => updateNested('vehicle', 'fuelType', e.target.value)}
              className={inputClass('vehicle.fuelType')}
            >
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="CNG">CNG</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
            {errors['vehicle.fuelType'] && (
              <p className="mt-1 text-xs text-red-600">{errors['vehicle.fuelType']}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Odometer Reading (KM) *
            </label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 34500"
              value={form.vehicle.odometerReading}
              onChange={(e) => updateNested('vehicle', 'odometerReading', e.target.value)}
              className={inputClass('vehicle.odometerReading')}
            />
            {errors['vehicle.odometerReading'] && (
              <p className="mt-1 text-xs text-red-600">{errors['vehicle.odometerReading']}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Registration Number *
            </label>
            <input
              type="text"
              placeholder="e.g. TN 68 AB 1234"
              value={form.vehicle.registrationNumber}
              onChange={(e) =>
                updateNested('vehicle', 'registrationNumber', e.target.value.toUpperCase())
              }
              className={inputClass('vehicle.registrationNumber')}
            />
            {errors['vehicle.registrationNumber'] && (
              <p className="mt-1 text-xs text-red-600">{errors['vehicle.registrationNumber']}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Engine Number *
            </label>
            <input
              type="text"
              placeholder="Enter engine number"
              value={form.vehicle.engineNumber}
              onChange={(e) => updateNested('vehicle', 'engineNumber', e.target.value.toUpperCase())}
              className={inputClass('vehicle.engineNumber')}
            />
            {errors['vehicle.engineNumber'] && (
              <p className="mt-1 text-xs text-red-600">{errors['vehicle.engineNumber']}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Chassis Number *
            </label>
            <input
              type="text"
              placeholder="Enter chassis number"
              value={form.vehicle.chassisNumber}
              onChange={(e) =>
                updateNested('vehicle', 'chassisNumber', e.target.value.toUpperCase())
              }
              className={inputClass('vehicle.chassisNumber')}
            />
            {errors['vehicle.chassisNumber'] && (
              <p className="mt-1 text-xs text-red-600">{errors['vehicle.chassisNumber']}</p>
            )}
          </div>
        </div>
      </section>

      {/* E. Transaction Details */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 bg-rmk-royal text-white font-semibold text-sm flex items-center gap-2">
          <Calculator className="w-4 h-4" />
          <span>E. Transaction Details</span>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Type of Transaction *
            </label>
            <select
              value={form.transaction.type}
              onChange={(e) => updateNested('transaction', 'type', e.target.value)}
              className={inputClass('transaction.type')}
            >
              <option value="Sale">Sale</option>
              <option value="Purchase">Purchase</option>
              <option value="Exchange">Exchange</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Sale Price / Agreed Amount (₹) *
            </label>
            <input
              type="number"
              min="0"
              step="any"
              placeholder="0"
              value={form.transaction.agreedAmount}
              onChange={(e) => updateNested('transaction', 'agreedAmount', e.target.value)}
              className={inputClass('transaction.agreedAmount')}
            />
            {errors['transaction.agreedAmount'] && (
              <p className="mt-1 text-xs text-red-600">{errors['transaction.agreedAmount']}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Amount Received (₹) *
            </label>
            <input
              type="number"
              min="0"
              step="any"
              placeholder="0"
              value={form.transaction.amountReceived}
              onChange={(e) => updateNested('transaction', 'amountReceived', e.target.value)}
              className={inputClass('transaction.amountReceived')}
            />
            {errors['transaction.amountReceived'] && (
              <p className="mt-1 text-xs text-red-600">{errors['transaction.amountReceived']}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Balance Amount (Auto-calculated)
            </label>
            <div className="w-full px-3.5 py-2.5 text-sm font-bold text-rmk-royal bg-rmk-light border border-rmk-border rounded-xl">
              {formatCurrency(balanceAmount)}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Mode of Payment *
            </label>
            <select
              value={form.transaction.paymentMode}
              onChange={(e) => updateNested('transaction', 'paymentMode', e.target.value)}
              className={inputClass('transaction.paymentMode')}
            >
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Cheque/DD">Cheque/DD</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Reference Number (Optional)
            </label>
            <input
              type="text"
              placeholder="UTR / Cheque / Transaction ID"
              value={form.transaction.referenceNumber}
              onChange={(e) => updateNested('transaction', 'referenceNumber', e.target.value)}
              className={inputClass('transaction.referenceNumber')}
            />
          </div>
        </div>
      </section>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3 bg-rmk-royal hover:bg-rmk-dark text-white font-semibold text-sm rounded-xl shadow-sm transition-colors disabled:opacity-60 flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{submitting ? 'Saving...' : submitLabel}</span>
        </button>
      </div>
    </form>
  );
}
