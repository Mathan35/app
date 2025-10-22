import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getInvoice } from "../api/invoiceApi";
import { Button } from "../components/Button";
import { Card } from "../components/Card";

export default function InvoiceView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        setLoading(true);
        const res = await getInvoice(id);
        setInvoice(res.data);
      } catch (err) {
        console.error("Failed to fetch invoice:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInvoice();
  }, [id]);

  if (loading) return (
    <div className="container mx-auto p-8 text-center">
      <div className="text-teal-500 animate-spin inline-block h-8 w-8 border-4 border-t-transparent border-teal-500 rounded-full"></div>
      <p className="text-gray-500 mt-4">Loading invoice data...</p>
    </div>
  );

  if (!invoice) return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 text-center">
      <p className="text-red-500 font-semibold text-lg">Invoice not found.</p>
    </div>
  );

  const lineItems = invoice.lineItems || [];

  const DetailItem = ({ label, value, isTotal = false }) => (
    <div className={`flex justify-between items-center py-3 border-b border-gray-100 ${isTotal ? 'text-lg font-bold border-t-2 border-teal-300 pt-4 mt-4' : 'text-sm'}`}>
      <span className="font-semibold text-gray-700">{label}</span>
      <span className={isTotal ? 'text-teal-600' : 'text-gray-900'}>
        {value || "—"}
      </span>
    </div>
  );
  
  const formattedTotal = invoice.total ? `$${Number(invoice.total).toFixed(2)}` : "—";
  
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 max-w-3xl animate-fade-in">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
        Invoice Details <span className="text-teal-500">#{invoice.invoice_number || 'View'}</span>
      </h2>
      
      <Card>
        <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">Header Information</h3>
        
        <div className="space-y-1">
            <DetailItem label="Invoice Number" value={invoice.invoice_number} />
            <DetailItem label="Date" value={invoice.invoice_date} />
            <DetailItem label="Supplier Name" value={invoice.supplier_name} />
            <DetailItem label="Status" value={invoice.status || 'N/A'} />
        </div>
        
        <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-6 border-b pb-3">Line Items</h3>
        
        {lineItems.length === 0 ? (
            <p className="text-sm text-gray-500 italic p-4 bg-gray-50 rounded-lg text-center">No line items extracted for this invoice.</p>
        ) : (
            <div className="space-y-3">
                {lineItems.map((li, index) => (
                    <div key={li._id || index} className="p-4 bg-gray-50 rounded-lg text-sm text-gray-700 shadow-sm transition hover:bg-teal-50/50">
                        <div className="flex justify-between font-medium">
                            <span className="text-gray-900 truncate pr-4">{li.description || 'No Description'}</span>
                            <span className="text-teal-600">${(Number(li.quantity) * Number(li.unit_price)).toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                            {li.quantity || '—'} units × ${li.unit_price || '—'} / unit
                        </p>
                    </div>
                ))}
            </div>
        )}

        <DetailItem label="Invoice Total" value={formattedTotal} isTotal={true} />
        
        <div className="mt-8 flex space-x-4 justify-end">
          <Button onClick={() => navigate(`/invoice/${id}`)}>
            ✏️ Edit / Review Data
          </Button>
          <Button onClick={() => navigate("/invoices")} variant="secondary">
            ⬅ Back to Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );
}