export const InvoiceList = () => {
  const getInvoices = async () => {
    const response = await fetch(
      `https://localhost:7083/api/invoices/seller/1`,
    );
    const data = await response.json();
    console.log(data);
  };
  getInvoices();

  return <h1>Invoice list</h1>;
};
