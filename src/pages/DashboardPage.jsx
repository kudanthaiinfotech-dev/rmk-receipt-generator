import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  FileText,
  TrendingUp,
  ShoppingBag,
  IndianRupee,
  FilePlus2,
  ArrowRight,
  Eye,
} from 'lucide-react';
import { getDashboardStats } from '../services/receiptService';
import { formatCurrency, formatDateDisplay } from '../utils/formatters';
import LoadingSpinner from '../components/LoadingSpinner';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getDashboardStats();
        setData(res);
      } catch (error) {
        toast.error(error.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <LoadingSpinner label="Loading dashboard metrics..." />;
  }

  const stats = data?.stats || {};
  const recentReceipts = data?.recentReceipts || [];
  const latestTransactions = data?.latestTransactions || [];

  const cards = [
    {
      label: 'Total Receipts',
      value: stats.totalReceipts ?? 0,
      sub: `${stats.totalExchanges ?? 0} Exchanges`,
      icon: FileText,
      color: 'bg-rmk-royal text-white',
    },
    {
      label: 'Total Sales',
      value: stats.totalSales ?? 0,
      sub: formatCurrency(stats.totalSalesAmount),
      icon: TrendingUp,
      color: 'bg-emerald-600 text-white',
    },
    {
      label: 'Total Purchases',
      value: stats.totalPurchases ?? 0,
      sub: formatCurrency(stats.totalPurchasesAmount),
      icon: ShoppingBag,
      color: 'bg-amber-600 text-white',
    },
    {
      label: 'Total Transactions',
      value: formatCurrency(stats.totalTransactionsAmount),
      sub: `Received: ${formatCurrency(stats.totalAmountReceived)}`,
      icon: IndianRupee,
      color: 'bg-rmk-navy text-white',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            RMK Cars and Bikes — Overview of vehicle receipts &amp; transactions
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/receipts"
            className="px-4 py-2.5 text-sm font-semibold text-rmk-navy bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors"
          >
            View All Receipts
          </Link>
          <Link
            to="/receipts/new"
            className="px-4 py-2.5 text-sm font-semibold text-white bg-rmk-royal hover:bg-rmk-dark rounded-xl shadow-sm transition-colors flex items-center gap-2"
          >
            <FilePlus2 className="w-4 h-4" />
            <span>Create Receipt</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {card.label}
                </p>
                <p className="text-2xl font-extrabold text-slate-900 mt-1.5 truncate">
                  {card.value}
                </p>
                <p className="text-xs text-slate-500 mt-1 truncate">{card.sub}</p>
              </div>
              <div className={`p-3 rounded-xl shrink-0 ${card.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Receipts & Latest Transactions */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Receipts */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Recent Receipts</h2>
            <Link
              to="/receipts"
              className="text-xs font-semibold text-rmk-royal hover:underline flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {recentReceipts.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No receipts created yet. Create your first receipt!
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentReceipts.map((r) => (
                <div
                  key={r._id}
                  className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-rmk-royal">{r.receiptNumber}</span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rmk-light text-rmk-navy">
                        {r.transaction?.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 truncate">
                      {r.vehicle?.make} {r.vehicle?.model} ({r.vehicle?.registrationNumber})
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {formatDateDisplay(r.receiptDate)} • Buyer: {r.buyer?.name}
                    </p>
                  </div>
                  <Link
                    to={`/receipts/${r._id}`}
                    className="p-2 text-slate-500 hover:text-rmk-royal hover:bg-rmk-light rounded-lg shrink-0"
                    title="View Receipt"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Latest Transactions */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Latest Transactions</h2>
            <span className="text-xs text-slate-400">
              Pending: {formatCurrency(stats.totalBalancePending)}
            </span>
          </div>
          {latestTransactions.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No transactions recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {latestTransactions.map((tx) => (
                <div
                  key={tx._id}
                  className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {tx.partyName}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {tx.receiptNumber} • {tx.paymentMode} • {formatDateDisplay(tx.receiptDate)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-slate-900">
                      {formatCurrency(tx.agreedAmount)}
                    </p>
                    <p className="text-[11px] font-medium text-emerald-600">
                      Paid: {formatCurrency(tx.amountReceived)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
