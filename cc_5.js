const employee = [
  { name: "Jorge", hourlyRate: 21.75, hoursWorked: 44 },
  { name: "Zaira", hourlyRate: 18.25, hoursWorked: 36 },
  { name: "Joshua", hourlyRate: 25.50, hoursWorked: 50 },
  { name: "BJ", hourlyRate: 19.80, hoursWorked: 41 }
];

function calculateBasePay(rate, hours) {
  if (hours <= 40) {
    return rate * hours;
  }
  return rate * 40;
}

function calculateOvertimePay(rate, hours) {
  if (hours > 40) {
    return (hours - 40) * rate * 1.5;
  }
  return 0;
}

function calculateTaxes(grossPay) {
  const taxRate = 0.15;
  const taxAmount = grossPay * taxRate;
  const netPay = grossPay - taxAmount;
  return netPay;
}

function processPayroll(employee) {
  const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
  const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
  const grossPay = basePay + overtimePay;
  const netPay = calculateTaxes(grossPay);

  return {
    name: employee.name,
    basePay: basePay,
    overtimePay: overtimePay,
    grossPay: grossPay,
    netPay: netPay
  };
}

for (let emp of employee) {
  console.log(processPayroll(emp));
}
