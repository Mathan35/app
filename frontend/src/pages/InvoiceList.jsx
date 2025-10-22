import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchInvoices } from "../api/invoiceApi";
import { Card } from "../components/Card";

// Helper for status
const StatusPill = ({ status }) => {
    let classes = 'px-3 py-1 text-xs font-semibold rounded-full';
    let text = status || 'N/A';
    
    if (status === 'EXTRACTED') {
        classes += ' bg-yellow-100 text-yellow-800 ring-1 ring-yellow-400';
        text = 'Needs Review';
    } else if (status === 'REVIEWED') {
        classes += ' bg-green-100 text-green-800 ring-1 ring-green-400';
        text = 'Reviewed';
    } else {
        classes += ' bg-gray-100 text-gray-800';
    }

    return <span className={classes}>{text}</span>;
};


export default function InvoiceList() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInvoices = async () => {
      try {
        setLoading(true);
        const res = await fetchInvoices();
        setInvoices(res.data || []);
      } catch (err) {
        console.error("Failed to fetch invoices:", err);
      } finally {
        setLoading(false);
      }
    };
    loadInvoices();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-8 text-center">
        <div className="text-teal-500 animate-spin inline-block h-8 w-8 border-4 border-t-transparent border-teal-500 rounded-full"></div>
        <p className="text-gray-500 mt-4">Fetching recent invoices...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8">
        Invoice Dashboard 📊
      </h2>
      
      <Card className="p-0 overflow-hidden">
        {invoices.length === 0 ? (
          <p className="p-10 text-center text-gray-500 text-lg">
            No invoices found. Use the 'Upload Invoice' tab to get started!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {["Invoice #", "Date", "Supplier", "Total", "Status", "Actions"].map((header) => (
                    <th key={header} scope="col" className="px-6 py-4 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {invoices.map((inv) => {
                  return (
                    <tr key={inv._id} className="hover:bg-teal-50/20 transition duration-150">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-teal-600">{inv.invoice_number || "N/A"}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{inv.invoice_date || "—"}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{inv.supplier_name || "—"}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {inv.total ? `$${Number(inv.total).toFixed(2)}` : "—"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusPill status={inv.status} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-3">
                          <Link to={`/invoice/${inv._id}/view`} className="text-gray-500 hover:text-teal-600 transition-colors text-lg" title="View Details">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                          </Link>
                          <Link to={`/invoice/${inv._id}`} className="text-gray-500 hover:text-blue-600 transition-colors text-lg" title="Edit/Review">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}