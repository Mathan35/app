import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getInvoice, updateInvoice } from "../api/invoiceApi";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import Toast from "../components/Toast"; 

export default function InvoiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState(null);
  const [formData, setFormData] = useState({
    invoice_number: "",
    invoice_date: "",
    supplier_name: "",
    total_amount: "",
  });
  const [lineItems, setLineItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ isVisible: false, message: '', type: '' }); 

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getInvoice(id);
        setInvoice(res.data);
        setFormData({
          invoice_number: res.data.invoice_number || "",
          invoice_date: res.data.invoice_date || "",
          supplier_name: res.data.supplier_name || "",
          total_amount: res.data.total || "",
        });
        setLineItems(res.data.lineItems || [])
      } catch (err) {
        console.error("Failed to load invoice:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLineItemChange = (index, field, value) => {
    const updated = [...lineItems];
    const parsedValue = (field === "quantity" || field === "unit_price") 
        ? (value === "" ? "" : Number(value)) 
        : value;
    
    updated[index] = {
        ...updated[index],
        [field]: parsedValue,
    };
    setLineItems(updated);
  };

  const handleSave = async () => {
    try {
      const dataToSave = {
        invoice: {
          ...formData,
          total_amount: formData.total_amount === "" ? null : Number(formData.total_amount),
        },
        lineItems: lineItems.map(item => ({
            ...item,
            quantity: item.quantity === "" ? null : Number(item.quantity),
            unit_price: item.unit_price === "" ? null : Number(item.unit_price),
        }))
      };

      await updateInvoice(id, dataToSave);
      
      setToast({ isVisible: true, message: "Invoice data updated successfully! Redirecting...", type: "success" });
      
      // Navigate to list
      setTimeout(() => {
        navigate("/invoices");
      }, 1500);
      
    } catch (err) {
      console.error(err);
      setToast({ isVisible: true, message: `Update failed: ${err.message || 'Please check your data and connection.'}`, type: "error" });
    }
  };

  if (loading) return (
    <div className="container mx-auto p-8 text-center">
      <div className="text-teal-500 animate-spin inline-block h-8 w-8 border-4 border-t-transparent border-teal-500 rounded-full"></div>
      <p className="text-gray-500 mt-4">Loading invoice details...</p>
    </div>
  );
  if (!invoice) return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 text-center">
      <p className="text-red-500 font-semibold text-lg">Invoice not found or failed to load.</p>
    </div>
  );

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 max-w-5xl animate-fade-in">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8">
        Review & Edit Invoice <span className="text-teal-500">#{invoice.invoice_number || id.substring(0, 8)}</span>
      </h2>
      
      <Card>
        <h3 className="text-2xl font-semibold text-gray-800 mb-6 border-b pb-3">Header Data</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Input 
            label="Invoice Number" 
            name="invoice_number" 
            value={formData.invoice_number} 
            onChange={handleChange} 
          />
          <Input 
            label="Date" 
            name="invoice_date" 
            value={formData.invoice_date} 
            onChange={handleChange} 
            placeholder="YYYY-MM-DD"
          />
          <Input 
            label="Supplier Name" 
            name="supplier_name" 
            value={formData.supplier_name} 
            onChange={handleChange} 
          />
          <Input 
            label="Total Amount" 
            name="total_amount" 
            value={formData.total_amount} 
            onChange={handleChange} 
            type="number"
            step="0.01"
            placeholder="0.00"
          />
        </div>

        <h3 className="text-2xl font-semibold text-gray-800 mt-10 mb-6 border-t pt-6">Line Items</h3>
        
        <div className="space-y-6">
          {lineItems.map((li, index) => (
            <div key={li._id || index} className="p-5 border border-gray-200 rounded-xl bg-gray-50 shadow-inner grid grid-cols-1 md:grid-cols-4 gap-4 transition duration-150 hover:border-teal-300">
                <div className="md:col-span-2">
                    <Input 
                        label="Description" 
                        value={li.description || ''} 
                        onChange={(e) => handleLineItemChange(index, "description", e.target.value)} 
                        type="text"
                        className="mb-0"
                    />
                </div>
                <Input 
                    label="Quantity" 
                    value={li.quantity === null ? '' : li.quantity} 
                    onChange={(e) => handleLineItemChange(index, "quantity", e.target.value)} 
                    type="number"
                    step="1"
                    className="mb-0"
                />
                <Input 
                    label="Unit Price ($)" 
                    value={li.unit_price === null ? '' : li.unit_price} 
                    onChange={(e) => handleLineItemChange(index, "unit_price", e.target.value)} 
                    type="number"
                    step="0.01"
                    className="mb-0"
                />
            </div>
          ))}
          {lineItems.length === 0 && <p className="text-gray-500 italic text-center p-4">No line items to display or edit.</p>}
        </div>

        <div className="mt-10 flex space-x-4 justify-end">
          <Button onClick={handleSave}>
            💾 {invoice.status === 'EXTRACTED' ? 'Save & Mark as Reviewed' : 'Save Changes'}
          </Button>
          <Button onClick={() => navigate("/invoices")} variant="secondary">
            ⬅ Cancel / Back to List
          </Button>
        </div>
      </Card>

      {/* <-- Toast --> */}
      <Toast 
        message={toast.message} 
        type={toast.type} 
        isVisible={toast.isVisible} 
        onClose={() => setToast({ isVisible: false, message: '', type: '' })} 
      />
    </div>
  );
}