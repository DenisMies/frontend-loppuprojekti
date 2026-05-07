import type { CustomerData } from "../types";

export const exportCustomersToCSV = (customers: CustomerData[]) => {
    const headers = [
        "First name",
        "Last name",
        "Street",
        "Postcode",
        "City",
        "Email",
        "Phone"
    ];

    const rows = customers.map(customer => [
        customer.firstname,
        customer.lastname,
        customer.streetaddress,
        customer.postcode,
        customer.city,
        customer.email,
        customer.phone
    ]);

    const csvContent = 
        [headers, ...rows]
            .map(row => row.join(","))
            .join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", "customers.csv");

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};