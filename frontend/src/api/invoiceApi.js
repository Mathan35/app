import axiosInstance from "./axiosInstance";

export const uploadInvoice = (file, onUploadProgress) => {
  const formData = new FormData();
  formData.append("file", file);

  return axiosInstance.post("/invoices/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress,
  });
};

export const fetchInvoices = () => axiosInstance.get("/invoices");
export const getInvoice = (id) => axiosInstance.get(`/invoices/${id}`);
export const updateInvoice = (id, data) => axiosInstance.put(`/invoices/${id}`, data);
