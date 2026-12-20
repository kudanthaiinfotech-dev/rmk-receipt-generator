import { forwardRef } from 'react';
import {
  Phone,
  Mail,
  Instagram,
  Youtube,
  MapPin,
  CarFront,
  Landmark,
  FileCheck2,
  ParkingCircle,
} from 'lucide-react';
import RmkLogo from './RmkLogo';
import { formatCurrency, formatDateNumeric } from '../utils/formatters';

const ReceiptTemplate = forwardRef(({ receipt }, ref) => {
  if (!receipt) return null;

  const {
    receiptNumber = 'RMK0000',
    receiptDate,
    seller = {},
    buyer = {},
    vehicle = {},
    transaction = {},
  } = receipt;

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
        <div className="rounded-xl overflow-hidden border-2 border-[#0B1F4B]">
          <div className="bg-gradient-to-r from-[#0B1F4B] via-[#102A6B] to-[#1D4ED8] text-white px-5 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <RmkLogo className="w-16 h-16 shrink-0" variant="light" />
              <div>
                <h1 className="text-2xl font-extrabold tracking-wide leading-none">
                  RMK CARS AND BIKES
                </h1>
                <p className="text-xs italic text-blue-100 mt-1 font-medium tracking-wide">
                  &ldquo;Your pride is our pride&rdquo;
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-blue-100 mt-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                  <span>Kumbakonam, 612002, Tamil Nadu</span>
                </div>
              </div>
            </div>

            <div className="text-right text-[11px] space-y-1 text-blue-50 shrink-0">
              <div className="flex items-center justify-end gap-1.5">
                <span>88076 71489</span>
                <Phone className="w-3 h-3 text-blue-300" />
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <span>rmkcarsandbikes@gmail.com</span>
                <Mail className="w-3 h-3 text-blue-300" />
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <span>@rmkcarsandbikes</span>
                <Instagram className="w-3 h-3 text-blue-300" />
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <span>RMK Cars and Bikes Channel</span>
                <Youtube className="w-3 h-3 text-blue-300" />
              </div>
            </div>
          </div>

          {/* RECEIPT TITLE BAR */}
          <div className="bg-[#EFF6FF] border-t-2 border-[#1D4ED8] px-5 py-2 flex items-center justify-between">
            <span className="text-sm font-extrabold tracking-widest text-[#0B1F4B] uppercase">
              VEHICLE BUYING &amp; SELLING RECEIPT
            </span>
            <div className="flex items-center gap-5 text-xs font-semibold text-[#0B1F4B]">
              <span>
                Receipt No:{' '}
                <span className="font-extrabold text-[#1D4ED8]">{receiptNumber}</span>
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
            <div className="bg-[#102A6B] text-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider">
              Seller Details
            </div>
            <div className="p-2.5 text-xs space-y-1.5 bg-white">
              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">Name:</span>
                <span className="font-semibold text-slate-900 break-words">{seller.name || '—'}</span>
              </div>
              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">Contact:</span>
                <span className="font-semibold text-slate-900">{seller.contactNumber || '—'}</span>
              </div>
              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">Address:</span>
                <span className="text-slate-800 leading-snug break-words">{seller.address || '—'}</span>
              </div>
            </div>
          </div>

          {/* Buyer */}
          <div className="border border-[#BFDBFE] rounded-lg overflow-hidden">
            <div className="bg-[#1D4ED8] text-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider">
              Buyer Details
            </div>
            <div className="p-2.5 text-xs space-y-1.5 bg-white">
              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">Name:</span>
                <span className="font-semibold text-slate-900 break-words">{buyer.name || '—'}</span>
              </div>
              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">Contact:</span>
                <span className="font-semibold text-slate-900">{buyer.contactNumber || '—'}</span>
              </div>
              <div className="flex gap-2">
                <span className="w-20 text-slate-500 font-medium shrink-0">Address:</span>
                <span className="text-slate-800 leading-snug break-words">{buyer.address || '—'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* D. VEHICLE DETAILS */}
        <div className="mt-3 border border-[#BFDBFE] rounded-lg overflow-hidden">
          <div className="bg-[#0B1F4B] text-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider">
            Vehicle Details
          </div>
          <div className="grid grid-cols-3 divide-x divide-y divide-slate-200 text-xs bg-white">
            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Make
              </span>
              <span className="font-semibold text-slate-900">{vehicle.make || '—'}</span>
            </div>
            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Model
              </span>
              <span className="font-semibold text-slate-900">{vehicle.model || '—'}</span>
            </div>
            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Year of Manufacture
              </span>
              <span className="font-semibold text-slate-900">{vehicle.year || '—'}</span>
            </div>
            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Color
              </span>
              <span className="font-semibold text-slate-900">{vehicle.color || '—'}</span>
            </div>
            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Fuel Type
              </span>
              <span className="font-semibold text-slate-900">{vehicle.fuelType || '—'}</span>
            </div>
            <div className="px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Odometer Reading
              </span>
              <span className="font-semibold text-slate-900">
                {vehicle.odometerReading !== undefined && vehicle.odometerReading !== ''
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
          <div className="bg-[#1D4ED8] text-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider flex items-center justify-between">
            <span>Transaction &amp; Payment Details</span>
            <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold">
              {transaction.type || 'Sale'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-px bg-slate-200 text-xs">
            <div className="bg-[#EFF6FF] px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-600 font-semibold">
                Sale Price / Agreed Amount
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
            <div className="bg-white px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Type of Transaction
              </span>
              <span className="font-semibold text-slate-900">{transaction.type || '—'}</span>
            </div>
            <div className="bg-white px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Mode of Payment
              </span>
              <span className="font-semibold text-slate-900">{transaction.paymentMode || '—'}</span>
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
            I/We hereby declare that the above vehicle is free from all encumbrances, legal dues,
            finance, and theft. All the details provided above are true to the best of my/our
            knowledge. This receipt is issued as a proof of transaction between the buyer and seller.
          </p>
        </div>
      </div>

      {/* BOTTOM SECTION: G. SIGNATURES + H. OUR SERVICES + FOOTER */}
      <div>
        {/* G. SIGNATURES */}
        <div className="grid grid-cols-3 gap-4 mt-3 pt-2">
          <div className="border border-dashed border-slate-400 rounded-lg p-2.5 flex flex-col justify-between h-24 bg-white">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Sign Here</span>
            <div className="border-t border-slate-300 pt-1 text-center">
              <p className="text-[11px] font-bold text-[#0B1F4B]">Seller&apos;s Signature</p>
            </div>
          </div>

          <div className="border border-[#1D4ED8] rounded-lg p-2.5 flex flex-col justify-between h-24 bg-[#EFF6FF]/40">
            <span className="text-[10px] text-[#1D4ED8] uppercase tracking-wider font-semibold text-center">
              Official Seal &amp; Sign
            </span>
            <div className="border-t border-[#93C5FD] pt-1 text-center">
              <p className="text-[10px] font-extrabold text-[#0B1F4B] leading-tight">
                RMK CARS AND BIKES
              </p>
              <p className="text-[10px] font-semibold text-[#1D4ED8]">
                Authorized Signature / Seal
              </p>
            </div>
          </div>

          <div className="border border-dashed border-slate-400 rounded-lg p-2.5 flex flex-col justify-between h-24 bg-white">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Sign Here</span>
            <div className="border-t border-slate-300 pt-1 text-center">
              <p className="text-[11px] font-bold text-[#0B1F4B]">Buyer&apos;s Signature</p>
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
              <span className="text-[10px] font-bold tracking-wide">BUY &amp; SELL</span>
            </div>
            <div className="px-2 py-2 flex items-center justify-center gap-1.5 text-[#0B1F4B]">
              <Landmark className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span className="text-[10px] font-bold tracking-wide">FINANCE ASSISTANCE</span>
            </div>
            <div className="px-2 py-2 flex items-center justify-center gap-1.5 text-[#0B1F4B]">
              <FileCheck2 className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span className="text-[10px] font-bold tracking-wide">RTO RELATED SERVICES</span>
            </div>
            <div className="px-2 py-2 flex items-center justify-center gap-1.5 text-[#0B1F4B]">
              <ParkingCircle className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span className="text-[10px] font-bold tracking-wide">PARK &amp; SELL</span>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-2.5 bg-[#0B1F4B] text-white text-center py-2 rounded-lg">
          <p className="text-xs font-semibold tracking-wide">
            Thank you for choosing RMK Cars and Bikes
          </p>
        </div>
      </div>
    </div>
  );
});

ReceiptTemplate.displayName = 'ReceiptTemplate';

export default ReceiptTemplate;
