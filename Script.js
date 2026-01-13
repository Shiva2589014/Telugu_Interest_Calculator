function calculateInterest() {

  let amount = parseFloat(document.getElementById("amount").value);
  let rate = parseFloat(document.getElementById("rate").value);
  let years = parseFloat(document.getElementById("years").value) || 0;
  let months = parseFloat(document.getElementById("months").value) || 0;
  let days = parseFloat(document.getElementById("days").value) || 0;

  if (isNaN(amount) || isNaN(rate)) {
    alert("దయచేసి సరైన విలువలు నమోదు చేయండి");
    return;
  }

  // Convert time to months
  let totalMonths = (years * 12) + months + (days / 30);

  // ₹100 units
  let hundreds = amount / 100;

  // Interest calculation (₹ rate per 100 per month)
  let interest = hundreds * rate * totalMonths;

  let total = amount + interest;

  document.getElementById("interest").innerText = interest.toFixed(2);
  document.getElementById("total").innerText = total.toFixed(2);
  document.getElementById("result").classList.remove("hidden");
}
