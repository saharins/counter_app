function elementById(id) {
  return document.getElementById(id);
}
function setElementValue(id, value) {
  document.getElementById(id).innerText = value;
}
const button_1 = elementById("bttn_increase");
const button_2 = elementById("bttn_decrease");

const nmbr = elementById("h2");

let h2value = parseInt(nmbr.innerText);

function updateValue() {
  if (h2value === 0) {
    nmbr.style.color = "red";
  } else if (h2value > 0) {
    nmbr.style.color = "green";
  }
}
button_1.addEventListener("click", function () {
  h2value++;
  setElementValue("h2", h2value);
  updateValue();
  console.log(h2value);
});
button_2.addEventListener("click", function () {
  if (h2value >= 1) {
    h2value--;
  }
  setElementValue("h2", h2value);
  updateValue();
  console.log(h2value);
});
