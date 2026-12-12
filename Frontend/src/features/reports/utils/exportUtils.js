import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/**
 * Clean CSV Exporter with full quoting and sanitization
 */
export const downloadCSV = (data, columns, filename) => {
  if (!data || !data.length) return;

  const headers = columns.map((c) => `"${(c.label || "").replace(/"/g, '""')}"`).join(",");
  const rows = data.map((row) => {
    return columns
      .map((c) => {
        let val = row[c.key];
        if (val === null || val === undefined) val = "";
        val = String(val).replace(/"/g, '""');
        return `"${val}"`;
      })
      .join(",");
  });

  const csvContent = "\uFEFF" + [headers, ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename || "connectx-report"}.csv`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Highly Modern, Executive-Grade Corporate PDF Exporter
 * Formatted with corporate letterhead, metric cards, styled data tables, and page counters.
 */
export const downloadPDF = (data, columns, title, filename) => {
  if (!data || !data.length) return;

  const isWide = columns.length > 7;
  const doc = new jsPDF({
    orientation: isWide ? "landscape" : "portrait",
    unit: "pt",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;

  // Corporate Colors
  const colors = {
    brandDark: [15, 23, 42],       // Slate 900
    brandGold: [244, 194, 28],      // Amber Gold #f4c21c
    textPrimary: [30, 41, 59],      // Slate 800
    textSecondary: [100, 116, 139], // Slate 500
    surfaceBg: [248, 250, 252],     // Slate 50
    tableBorder: [226, 232, 240],   // Slate 200
  };

  // Header Banner
  doc.setFillColor(...colors.brandDark);
  doc.rect(0, 0, pageWidth, 75, "F");

  // Accent Gold Stripe
  doc.setFillColor(...colors.brandGold);
  doc.rect(0, 75, pageWidth, 4, "F");

  // Logo / Company Name
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("ConnectX", 40, 42);

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...colors.brandGold);
  doc.text("ENTERPRISE MANAGEMENT SYSTEM", 40, 58);

  // Report Title (Right aligned in Header)
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(String(title || "Official Report").toUpperCase(), pageWidth - 40, 42, { align: "right" });

  doc.setFontSize(8.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(203, 213, 225);
  doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth - 40, 58, { align: "right" });

  // Summary Metadata Card
  doc.setFillColor(...colors.surfaceBg);
  doc.roundedRect(40, 95, pageWidth - 80, 42, 6, 6, "F");
  doc.setDrawColor(...colors.tableBorder);
  doc.setLineWidth(1);
  doc.roundedRect(40, 95, pageWidth - 80, 42, 6, 6, "S");

  // Meta details inside summary card
  doc.setFontSize(8.5);
  doc.setTextColor(...colors.textSecondary);
  doc.text("Organization:", 55, 112);
  doc.text("Total Records:", 220, 112);
  doc.text("Classification:", 370, 112);
  doc.text("Document Ref:", pageWidth - 160, 112);

  doc.setFont("helvetica", "bold");
  doc.setTextColor(...colors.textPrimary);
  doc.text("ConnectX EMS Pvt. Ltd.", 55, 126);
  doc.text(`${data.length} entries`, 220, 126);
  doc.text("Confidential / Internal", 370, 126);
  doc.text(`EXP-${Date.now().toString().slice(-6)}`, pageWidth - 160, 126);

  // Table Data Formatting
  const tableHeaders = columns.map((c) => c.label);
  const tableData = data.map((row) =>
    columns.map((c) => {
      let val = row[c.key];
      if (val === null || val === undefined || val === "") return "—";

      if (c.key === "date" || c.key === "month" || c.key === "joiningDate" || c.key === "effectiveDate") {
        if (String(val).includes("-") || String(val).includes("T")) {
          const d = new Date(val);
          if (!isNaN(d.getTime())) {
            return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
          }
        }
      }

      if (c.key === "checkIn" || c.key === "checkOut") {
        if (String(val).includes("T") || String(val).includes(":")) {
          return String(val).substring(0, 5);
        }
      }

      if (c.key === "target" || c.key === "achievement" || c.key === "salary" || c.key === "net_salary" || c.key === "order_value") {
        return `Rs ${Number(val).toLocaleString("en-IN")}`;
      }

      if (c.key === "percentage" || c.key === "targetAchievement" || c.key === "teamPerformance") {
        return `${Number(val).toFixed(1)}%`;
      }

      if (c.key === "workingHours") {
        return `${Number(val).toFixed(2)}h`;
      }

      return String(val);
    })
  );

  // AutoTable Render using reliable functional call
  autoTable(doc, {
    startY: 152,
    head: [tableHeaders],
    body: tableData,
    theme: "striped",
    styles: {
      font: "helvetica",
      fontSize: 8.5,
      textColor: colors.textPrimary,
      lineColor: colors.tableBorder,
      lineWidth: 0.5,
      cellPadding: 7,
      overflow: "linebreak",
    },
    headStyles: {
      fillColor: colors.brandDark,
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 9,
      halign: "left",
      cellPadding: 8,
    },
    alternateRowStyles: {
      fillColor: colors.surfaceBg,
    },
    margin: { top: 152, left: 40, right: 40, bottom: 50 },
  });

  // Calculate total pages accurately after table is built
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...colors.textSecondary);

    // Footer divider line
    doc.setDrawColor(...colors.tableBorder);
    doc.line(40, pageHeight - 32, pageWidth - 40, pageHeight - 32);

    // Left copyright
    doc.text("CONFIDENTIAL - ConnectX Enterprise Management System", 40, pageHeight - 20);

    // Right page number
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - 40, pageHeight - 20, { align: "right" });
  }

  doc.save(`${filename || "connectx-report"}.pdf`);
};

/**
 * Corporate Salary Slip (Payslip) PDF Generator
 * Creates an executive-grade Indian payroll slip with full earnings, deductions, and banking breakdown.
 */
export const generatePayslipPDF = (payrollData, requestedFileName) => {
  if (!payrollData) return;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;

  const brandDark = [15, 23, 42];
  const brandGold = [244, 194, 28];
  const slateText = [30, 41, 59];
  const mutedText = [100, 116, 139];
  const borderColor = [226, 232, 240];

  // Header
  doc.setFillColor(...brandDark);
  doc.rect(0, 0, pageWidth, 85, "F");

  doc.setFillColor(...brandGold);
  doc.rect(0, 85, pageWidth, 4, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("ConnectX EMS Pvt. Ltd.", 40, 42);

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...brandGold);
  doc.text("CORPORATE HEADQUARTERS | CIN: U74999DL2024PTC123456", 40, 58);

  const monthStr = payrollData.month || payrollData.payrollPeriod || "Current Month";
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.text(`PAYSLIP - ${String(monthStr).toUpperCase()}`, pageWidth - 40, 42, { align: "right" });

  doc.setFontSize(8.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(203, 213, 225);
  doc.text(`Disbursement Date: ${new Date().toLocaleDateString("en-IN")}`, pageWidth - 40, 58, { align: "right" });

  // Employee Information Box
  let startY = 105;
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(40, startY, pageWidth - 80, 80, 6, 6, "F");
  doc.setDrawColor(...borderColor);
  doc.roundedRect(40, startY, pageWidth - 80, 80, 6, 6, "S");

  doc.setFontSize(9);
  doc.setTextColor(...mutedText);
  doc.setFont("helvetica", "normal");
  doc.text("Employee Code:", 55, startY + 22);
  doc.text("Employee Name:", 55, startY + 42);
  doc.text("Designation:", 55, startY + 62);

  doc.setFont("helvetica", "bold");
  doc.setTextColor(...slateText);
  doc.text(String(payrollData.employeeCode || payrollData.empCode || "EMP-101"), 150, startY + 22);
  doc.text(String(payrollData.employeeName || payrollData.name || "Employee"), 150, startY + 42);
  doc.text(String(payrollData.designation || "Staff Member"), 150, startY + 62);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(...mutedText);
  doc.text("Department:", 320, startY + 22);
  doc.text("Bank Name:", 320, startY + 42);
  doc.text("Bank A/c No:", 320, startY + 62);

  doc.setFont("helvetica", "bold");
  doc.setTextColor(...slateText);
  doc.text(String(payrollData.department || "Operations"), 400, startY + 22);
  doc.text(String(payrollData.bankName || "HDFC Bank"), 400, startY + 42);
  doc.text(String(payrollData.accountNo || "XXXXXXXX4829"), 400, startY + 62);

  // Earnings & Deductions Tables side-by-side
  const basic = Number(payrollData.basicSalary || payrollData.basic || 30000);
  const hra = Number(payrollData.hra || 12000);
  const conveyance = Number(payrollData.conveyance || 3000);
  const special = Number(payrollData.specialAllowance || payrollData.allowance || 5000);
  const bonus = Number(payrollData.bonus || 0);
  const grossEarnings = basic + hra + conveyance + special + bonus;

  const pf = Number(payrollData.pfDeduction || payrollData.pf || Math.round(basic * 0.12));
  const profTax = Number(payrollData.professionalTax || 200);
  const tds = Number(payrollData.tds || 0);
  const leaveDeduction = Number(payrollData.leaveDeduction || 0);
  const totalDeductions = pf + profTax + tds + leaveDeduction;

  const netPay = grossEarnings - totalDeductions;

  const earningsBody = [
    ["Basic Pay", `Rs ${basic.toLocaleString("en-IN")}`],
    ["House Rent Allowance (HRA)", `Rs ${hra.toLocaleString("en-IN")}`],
    ["Conveyance Allowance", `Rs ${conveyance.toLocaleString("en-IN")}`],
    ["Special Allowance", `Rs ${special.toLocaleString("en-IN")}`],
    ["Performance Bonus / Incentive", `Rs ${bonus.toLocaleString("en-IN")}`],
    ["Gross Earnings", `Rs ${grossEarnings.toLocaleString("en-IN")}`],
  ];

  const deductionsBody = [
    ["Provident Fund (EPF)", `Rs ${pf.toLocaleString("en-IN")}`],
    ["Professional Tax", `Rs ${profTax.toLocaleString("en-IN")}`],
    ["Tax Deducted at Source (TDS)", `Rs ${tds.toLocaleString("en-IN")}`],
    ["Unpaid Leave / LOP Deduction", `Rs ${leaveDeduction.toLocaleString("en-IN")}`],
    ["Other Adjustments", "Rs 0"],
    ["Total Deductions", `Rs ${totalDeductions.toLocaleString("en-IN")}`],
  ];

  autoTable(doc, {
    startY: startY + 95,
    head: [["Earnings Description", "Amount (INR)"]],
    body: earningsBody,
    theme: "grid",
    tableWidth: (pageWidth - 90) / 2,
    margin: { left: 40 },
    styles: { fontSize: 8.5, cellPadding: 6, font: "helvetica" },
    headStyles: { fillColor: brandDark, textColor: [255, 255, 255], fontStyle: "bold" },
  });

  autoTable(doc, {
    startY: startY + 95,
    head: [["Deductions Description", "Amount (INR)"]],
    body: deductionsBody,
    theme: "grid",
    tableWidth: (pageWidth - 90) / 2,
    margin: { left: 40 + (pageWidth - 90) / 2 + 10 },
    styles: { fontSize: 8.5, cellPadding: 6, font: "helvetica" },
    headStyles: { fillColor: [185, 28, 28], textColor: [255, 255, 255], fontStyle: "bold" },
  });

  // Net Pay Highlight Box
  const afterTablesY = startY + 265;
  doc.setFillColor(254, 243, 199); // amber-100
  doc.roundedRect(40, afterTablesY, pageWidth - 80, 50, 6, 6, "F");
  doc.setDrawColor(...brandGold);
  doc.setLineWidth(1.5);
  doc.roundedRect(40, afterTablesY, pageWidth - 80, 50, 6, 6, "S");

  doc.setTextColor(146, 64, 14); // amber-800
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("NET SALARY PAYABLE:", 60, afterTablesY + 31);

  doc.setFontSize(16);
  doc.setTextColor(...brandDark);
  doc.text(`INR ${netPay.toLocaleString("en-IN")}/-`, pageWidth - 60, afterTablesY + 32, { align: "right" });

  // Signatures & Legal Disclaimer
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...mutedText);
  doc.text("This is an electronically generated salary slip authorized by ConnectX Human Resources & Payroll Department.", 40, pageHeight - 65);
  doc.text("Confidential document. In case of discrepancy, please contact hr@connectx.com within 5 business days.", 40, pageHeight - 52);

  doc.setDrawColor(...borderColor);
  doc.line(40, pageHeight - 40, pageWidth - 40, pageHeight - 40);
  doc.text("Generated via ConnectX EMS Cloud", 40, pageHeight - 25);
  doc.text("Page 1 of 1", pageWidth - 40, pageHeight - 25, { align: "right" });

  const safeFileName = requestedFileName || `Payslip-${payrollData.employeeCode || "EMP"}-${monthStr}.pdf`;
  doc.save(safeFileName.endsWith(".pdf") ? safeFileName : `${safeFileName}.pdf`);
};
