const billAmount = document.querySelector(".bill-amount")
const tipAmount = document.querySelector(".tip-amount");
const slider = document.querySelector(".slider");
const sliderPercent = document.querySelector(".slider-percentage");
const valueDisplay = document.querySelector(".bubble");
const totalBill = document.querySelector(".total-bill");



function updatePositon() {
    const percentage = parseFloat(slider.value);
    const max = parseFloat(slider.max);
    const min = parseFloat(slider.min);

    const position = ((percentage - min) / (max - min)) * 100;

    valueDisplay.style.left = `calc(${position}%)`;
    sliderPercent.textContent = slider.value;

}

updatePositon();

slider.addEventListener("input", () => {
    bill = parseFloat(billAmount.value) || 0;
    percentage = parseFloat(slider.value);
    tip = (bill * (percentage / 100));
    tipAmount.value = parseFloat(tip).toFixed(2);

    //  let BillAmount = billAmount.value 
    total = (bill + tip).toFixed(2);
    totalBill.innerText = total
    sliderPercent.innerText = slider.value, "%";

    updatePositon();
});

window.addEventListener("load", updatePositon);

window.addEventListener("resize", updatePositon);