
import { forwardRef, useContext } from 'react';
import {
  Phone,
  Mail,
  Globe,
  Instagram,
  Youtube,
  CarFront,
  Landmark,
  FileCheck2,
  ParkingCircle,
} from 'lucide-react';

import RmkLogo from './RmkLogo';
import { formatCurrency, formatDateNumeric } from '../utils/formatters';
import { DEFAULT_SETTINGS, SettingsContext } from '../context/SettingsContext';

const getSignatureSrc = (signature) => {
  if (typeof signature === 'string') {
    return signature;
  }

  return signature?.imageUrl || '';
};

const ReceiptTemplate = forwardRef(({ receipt }, ref) => {
  const settingsCtx = useContext(SettingsContext);
  const s = settingsCtx?.settings || DEFAULT_SETTINGS;

  if (!receipt) return null;

  const {
    receiptNumber = 'RMK0000',
    receiptDate,
    seller = {},
    buyer = {},
    vehicle = {},
    transaction = {},
    signatures = {},
  } = receipt;

  // Seller and buyer signatures
  const sellerSignatureSrc = getSignatureSrc(
    signatures.sellerSignature
  );

  const buyerSignatureSrc = getSignatureSrc(
    signatures.buyerSignature
  );

  // Prefer the authorized signature saved with this receipt.
  // Fall back to current settings for older receipts.
  const authorizedSignatureSrc =
    getSignatureSrc(signatures.authorizedSignature) ||
    s.signatureUrl ||
    '/rmk-sign.png';

  return (
    <div
      ref={ref}
      className="print-only-container bg-white text-slate-900 mx-auto shadow-lg border border-slate-300 flex flex-col justify-between"
      style={{
        width: '794px',
        height: '1123px',
        padding: '24px 28px',
        boxSizing: 'border-box',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <div>
        {/* HEADER / BRANDING */}
        <div className="rounded-xl overflow-hidden border-2 border-[#0B1B4B]">
          <div className="bg-[#0B1B4B] text-white px-5 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <RmkLogo className="w-16 h-16 shrink-0" />

              <div>
                <h1 className="text-2xl font-bold tracking-tight leading-tight text-white">
                  {s.businessName}
                </h1>

                <p className="text-xs text-blue-300 mt-1 font-medium">
                  {s.tagline}
                </p>

                <p className="text-xs text-slate-200 mt-1">
                  {s.address}
                </p>

                {s.ownerName && (
                  <p className="text-xs font-semibold text-blue-200 mt-0.5">
                    {s.ownerName}
                  </p>
                )}
              </div>
            </div>

            <div className="text-right text-[11px] space-y-1.5 text-slate-200 shrink-0 leading-4">
              <div className="flex items-center justify-end gap-2 font-bold text-white">
                <Phone className="w-3.5 h-3.5 text-blue-300 shrink-0 inline-block" />
                <span className="leading-4">{s.phone}</span>
              </div>

              <div className="flex items-center justify-end gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-300 shrink-0 inline-block" />
                <span className="leading-4">{s.email}</span>
              </div>

              <div className="flex items-center justify-end gap-2">
                <Globe className="w-3.5 h-3.5 text-blue-300 shrink-0 inline-block" />
                <span className="leading-4">{s.website}</span>
              </div>

              <div className="flex items-center justify-end gap-2">
                <Instagram className="w-3.5 h-3.5 text-blue-300 shrink-0 inline-block" />
                <span className="leading-4">{s.instagram}</span>
              </div>

              <div className="flex items-center justify-end gap-2">
                <Youtube className="w-3.5 h-3.5 text-blue-300 shrink-0 inline-block" />
                <span className="leading-4">{s.youtube}</span>
              </div>
            </div>
          </div>

          {/* RECEIPT TITLE BAR */}
          <div className="bg-[#EFF6FF] border-t-2 border-[#1D4ED8] px-5 py-2 flex items-center justify-between">
            <span className="text-sm font-extrabold tracking-widest text-[#0B1F4B] uppercase">
              {s.receiptTitle}
            </span>

            <div className="flex items-center gap-5 text-xs font-semibold text-[#0B1F4B]">
              <span>
                Receipt No:{' '}
                <span className="font-extrabold text-[#1D4ED8]">
                  {receiptNumber}
                </span>
              </span>

              <span>
                Date:{' '}
                <span className="font-bold text-slate-900">
                  {formatDateNumeric(receiptDate)}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* B. SELLER & C. BUYER DETAILS */}
        <div className="grid grid-cols-2 gap-3 mt-3">
          {/* Seller */}
          <div className="border border-[#BFDBFE] rounded-lg overflow-hidden">
            <div className="bg-[#102A6B] text-white px-3 py-2 text-[11px] font-bold uppercase tracking-wider leading-none">
              Seller Details
            </div>

            <div className="p-2.5 text-xs space-y-1.5 bg-white">
              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">
                  Name:
                </span>
                <span className="font-semibold text-slate-900 break-words">
                  {seller.name || '—'}
                </span>
              </div>

              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">
                  Contact:
                </span>
                <span className="font-semibold text-slate-900">
                  {seller.contactNumber || '—'}
                </span>
              </div>

              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">
                  Aadhar:
                </span>
                <span className="font-semibold text-slate-900">
                  {seller.aadharNumber || '—'}
                </span>
              </div>

              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">
                  Address:
                </span>
                <span className="text-slate-800 leading-snug break-words">
                  {seller.address || '—'}
                </span>
              </div>
            </div>
          </div>

          {/* Buyer */}
          <div className="border border-[#BFDBFE] rounded-lg overflow-hidden">
            <div className="bg-[#1D4ED8] text-white px-3 py-2 text-[11px] font-bold uppercase tracking-wider leading-none">
              Buyer Details
            </div>

            <div className="p-2.5 text-xs space-y-1.5 bg-white">
              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">
                  Name:
                </span>
                <span className="font-semibold text-slate-900 break-words">
                  {buyer.name || '—'}
                </span>
              </div>

              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">
                  Contact:
                </span>
                <span className="font-semibold text-slate-900">
                  {buyer.contactNumber || '—'}
                </span>
              </div>

              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">
                  Aadhar:
                </span>
                <span className="font-semibold text-slate-900">
                  {buyer.aadharNumber || '—'}
                </span>
              </div>

              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">
                  Address:
                </span>
                <span className="text-slate-800 leading-snug break-words">
                  {buyer.address || '—'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* D. VEHICLE DETAILS */}
        <div className="mt-3 border border-[#BFDBFE] rounded-lg overflow-hidden">
          <div className="bg-[#0B1F4B] text-white px-3 py-2 text-[11px] font-bold uppercase tracking-wider leading-none">
            Vehicle Details
          </div>

          <div className="grid grid-cols-3 divide-x divide-y divide-slate-200 text-xs bg-white">
            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Make
              </span>
              <span className="font-semibold text-slate-900">
                {vehicle.make || '—'}
              </span>
            </div>

            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Model
              </span>
              <span className="font-semibold text-slate-900">
                {vehicle.model || '—'}
              </span>
            </div>

            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Year of Manufacture
              </span>
              <span className="font-semibold text-slate-900">
                {vehicle.year || '—'}
              </span>
            </div>

            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Color
              </span>
              <span className="font-semibold text-slate-900">
                {vehicle.color || '—'}
              </span>
            </div>

            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Fuel Type
              </span>
              <span className="font-semibold text-slate-900">
                {vehicle.fuelType || '—'}
              </span>
            </div>

            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Odometer Reading
              </span>
              <span className="font-semibold text-slate-900">
                {vehicle.odometerReading !== undefined &&
                vehicle.odometerReading !== ''
                  ? `${Number(vehicle.odometerReading).toLocaleString('en-IN')} KM`
                  : '—'}
              </span>
            </div>

            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Registration Number
              </span>
              <span className="font-bold text-[#1D4ED8] uppercase">
                {vehicle.registrationNumber || '—'}
              </span>
            </div>

            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Engine Number
              </span>
              <span className="font-semibold text-slate-900 uppercase">
                {vehicle.engineNumber || '—'}
              </span>
            </div>

            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Chassis Number
              </span>
              <span className="font-semibold text-slate-900 uppercase">
                {vehicle.chassisNumber || '—'}
              </span>
            </div>
          </div>
        </div>

        {/* E. TRANSACTION DETAILS */}
        <div className="mt-3 border border-[#BFDBFE] rounded-lg overflow-hidden">
          <div className="bg-[#1D4ED8] text-white px-3 py-2 text-[11px] font-bold uppercase tracking-wider leading-none flex items-center justify-between">
            <span>Transaction &amp; Payment Details</span>

            <span className="bg-white/20 px-2 py-1 rounded text-[10px] font-bold leading-none">
              {transaction.type || 'Sale'}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-px bg-slate-200 text-xs">
            <div className="bg-[#EFF6FF] px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-600 font-semibold">
                Estimate Amount
              </span>
              <span className="text-sm font-bold text-slate-800">
                {transaction.estimateAmount !== null &&
                transaction.estimateAmount !== undefined &&
                transaction.estimateAmount !== ''
                  ? formatCurrency(transaction.estimateAmount)
                  : '—'}
              </span>
            </div>

            <div className="bg-[#EFF6FF] px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-600 font-semibold">
                Agreed Amount
              </span>
              <span className="text-sm font-extrabold text-[#0B1F4B]">
                {formatCurrency(transaction.agreedAmount)}
              </span>
            </div>

            <div className="bg-[#EFF6FF] px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-600 font-semibold">
                Amount Received
              </span>
              <span className="text-sm font-extrabold text-emerald-700">
                {formatCurrency(transaction.amountReceived)}
              </span>
            </div>

            <div className="bg-[#EFF6FF] px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-600 font-semibold">
                Balance Amount
              </span>
              <span className="text-sm font-extrabold text-[#1D4ED8]">
                {formatCurrency(transaction.balanceAmount)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-px bg-slate-200 border-t border-slate-200 text-xs">
            <div className="bg-white px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Type of Transaction
              </span>
              <span className="font-semibold text-slate-900">
                {transaction.type || '—'}
              </span>
            </div>

            <div className="bg-white px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Mode of Payment
              </span>
              <span className="font-semibold text-slate-900">
                {transaction.paymentMode || '—'}
              </span>
            </div>

            <div className="bg-white px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Reference Number
              </span>
              <span className="font-semibold text-slate-900">
                {transaction.referenceNumber || 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* F. DECLARATION */}
        <div className="mt-3 border border-[#BFDBFE] bg-[#F8FAFC] rounded-lg px-3.5 py-2.5">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0B1F4B] mb-1">
            Declaration
          </h3>

          <p className="text-[11px] text-slate-700 leading-relaxed">
            {s.declarationText}
          </p>
        </div>
      </div>

      {/* BOTTOM SECTION: G. SIGNATURES + H. OUR SERVICES + FOOTER */}
      <div>
        {/* G. SIGNATURES */}
        <div className="grid grid-cols-3 gap-4 mt-3 pt-2">
          {/* Seller Signature */}
          <div className="border border-dashed border-slate-400 rounded-lg p-2.5 flex flex-col justify-between h-24 bg-white">
            {sellerSignatureSrc ? (
              <div className="flex-1 flex items-center justify-center overflow-hidden">
                <img
                  src={sellerSignatureSrc}
                  alt="Seller Signature"
                  crossOrigin="anonymous"
                  className="max-h-14 max-w-full object-contain"
                />
              </div>
            ) : (
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                Sign Here
              </span>
            )}

            <div className="border-t border-slate-300 pt-1 text-center">
              <p className="text-[11px] font-bold text-[#0B1F4B]">
                Seller&apos;s Signature
              </p>
            </div>
          </div>

          {/* RMK Authorized Signature */}
          <div className="border border-[#1D4ED8] rounded-lg p-2.5 flex flex-col justify-between h-24 bg-[#EFF6FF]/40">
            <div className="flex-1 flex items-center justify-center overflow-hidden">
              {authorizedSignatureSrc && (
                <img
                  src={authorizedSignatureSrc}
                  alt="RMK Authorized Signature"
                  crossOrigin="anonymous"
                  className="max-h-14 max-w-full object-contain mix-blend-multiply"
                />
              )}
            </div>

            <div className="border-t border-[#93C5FD] pt-1 text-center">
              <p className="text-[10px] font-extrabold text-[#0B1F4B] leading-tight">
                RMK CARS AND BIKES
              </p>

              <p className="text-[10px] font-semibold text-[#1D4ED8]">
                Authorized Signature / Seal
              </p>
            </div>
          </div>

          {/* Buyer Signature */}
          <div className="border border-dashed border-slate-400 rounded-lg p-2.5 flex flex-col justify-between h-24 bg-white">
            {buyerSignatureSrc ? (
              <div className="flex-1 flex items-center justify-center overflow-hidden">
                <img
                  src={buyerSignatureSrc}
                  alt="Buyer Signature"
                  crossOrigin="anonymous"
                  className="max-h-14 max-w-full object-contain"
                />
              </div>
            ) : (
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                Sign Here
              </span>
            )}

            <div className="border-t border-slate-300 pt-1 text-center">
              <p className="text-[11px] font-bold text-[#0B1F4B]">
                Buyer&apos;s Signature
              </p>
            </div>
          </div>
        </div>

        {/* H. OUR SERVICES */}
        <div className="mt-3 border border-[#BFDBFE] rounded-lg overflow-hidden">
          <div className="bg-[#EFF6FF] px-3 py-1 border-b border-[#BFDBFE] text-center">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0B1F4B]">
              Our Services
            </span>
          </div>

          <div className="grid grid-cols-4 divide-x divide-[#BFDBFE] bg-white">
            <div className="px-2 py-2 flex items-center justify-center gap-1.5 text-[#0B1F4B]">
              <CarFront className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span className="text-[10px] font-bold tracking-wide">
                BUY &amp; SELL
              </span>
            </div>

            <div className="px-2 py-2 flex items-center justify-center gap-1.5 text-[#0B1F4B]">
              <Landmark className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span className="text-[10px] font-bold tracking-wide">
                FINANCE ASSISTANCE
              </span>
            </div>

            <div className="px-2 py-2 flex items-center justify-center gap-1.5 text-[#0B1F4B]">
              <FileCheck2 className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span className="text-[10px] font-bold tracking-wide">
                RTO RELATED SERVICES
              </span>
            </div>

            <div className="px-2 py-2 flex items-center justify-center gap-1.5 text-[#0B1F4B]">
              <ParkingCircle className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span className="text-[10px] font-bold tracking-wide">
                PARK &amp; SELL
              </span>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-2.5 bg-[#0B1F4B] text-white text-center py-2 rounded-lg">
          <p className="text-xs font-semibold tracking-wide">
            {s.footerText}
          </p>
        </div>
      </div>
    </div>
  );
});

ReceiptTemplate.displayName = 'ReceiptTemplate';

export default ReceiptTemplate;
