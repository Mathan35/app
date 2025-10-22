import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { uploadInvoice } from "../api/invoiceApi";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import Toast from "../components/Toast";

export default function UploadForm() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState({ isVisible: false, message: '', type: '' }); 
  const navigate = useNavigate();

const handleUpload = async () => {
  if (!file) {
    setToast({ isVisible: true, message: "Please select a file to upload.", type: "error" });
    return;
  }

  setProgress(1);

  try {
    const res = await uploadInvoice(file, (e) =>
      setProgress(Math.round((100 * e.loaded) / e.total))
    );

    setToast({
      isVisible: true,
      message: "Invoice uploaded successfully! Redirecting...",
      type: "success",
    });

    setProgress(0);
    setFile(null);

    const invoiceId = res.data._id;
    setTimeout(() => navigate(`/invoice/${invoiceId}`), 1500);

  } catch (err) {
    console.error("Upload failed:", err);
    setProgress(0);
    setFile(null);

    // Handle error from backend
    const message = err.response?.data?.message || err.message || "Server error";
    setToast({ isVisible: true, message: message, type: "error" });
  }
};


  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 max-w-lg animate-fade-in">
      <Card>
        <h2 className="text-4xl font-extrabold text-gray-900 mb-2 text-center">
          <span className="text-teal-500">Cloud</span> Uploader 📤
        </h2>
        <p className="text-gray-500 text-center mb-8">
          Upload an invoice for automated data extraction.
        </p>
        
        <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition duration-200">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg className="w-8 h-8 mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
            <p className="mb-2 text-sm text-gray-500">
                <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">PDF, JPG, PNG (Max 10MB)</p>
          </div>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => setFile(e.target.files[0])}
            className="hidden"
          />
        </label>
        
        {file && (
            <div className="mt-4 p-3 bg-teal-50 border border-teal-200 rounded-lg text-sm flex justify-between items-center">
                <span className="font-medium text-teal-800 truncate">Selected: {file.name}</span>
                <span className="text-xs text-teal-600">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
        )}

        <ProgressBar progress={progress} />

        <div className="mt-8 text-center">
          <Button onClick={handleUpload} disabled={!file || progress > 0} className="w-full">
            {progress > 0 ? `Uploading (${progress}%)` : 'Start Extraction & Upload'}
          </Button>
        </div>
      </Card>
      
      {/* Toast component */}
      <Toast 
        message={toast.message} 
        type={toast.type} 
        isVisible={toast.isVisible} 
        onClose={() => setToast({ isVisible: false, message: '', type: '' })} 
      />
    </div>
  );
}