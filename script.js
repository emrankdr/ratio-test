function calculate() {
  let lt = parseFloat(document.getElementById("ltCurrent").value);
  let ratio = parseFloat(document.getElementById("ptRatio").value);

  if (isNaN(lt) || isNaN(ratio)) {
    document.getElementById("result").innerText = "Please enter valid numbers.";
    return;
  }

  let ht = lt / ratio;
  document.getElementById("result").innerText = "Calculated HT Current: " + ht.toFixed(2);
}
