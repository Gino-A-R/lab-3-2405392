/*
Name: Gino Robotham
ID: 2405392
MODULE: CIT2011 WEB PROGRAMMING
LAB: 2 + 3


*/


//this here just gets all the form data
const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const landlord = document.getElementById("landlord");
const date = document.getElementById("payment-date");
const address = document.getElementById("address");
const unit = document.getElementById("unit");
const paymentMethod = document.getElementById("payment-method");
const amount = document.getElementById("amount");
const submitBTN = document.getElementById("submission");
const saveBTN = document.getElementById("save");
const printBTN = document.getElementById("print");
const clientName = document.getElementById("client-name");
const landlordName = document.getElementById("landlord-name");
const receiptDate = document.getElementById("receipt-date");
const receiptAdress = document.getElementById("receipt-address");
const unitReceipt = document.getElementById("unit-display");
const methodOfPayment = document.getElementById("payment-display")
const receiptAmount = document.getElementById("amount-display");

//so this submits the data to the receipt portion
function submit(e)
{
  e.preventDefault(); //prevents the form from submitting which fixed the weird issue of the data disappearing for me
  const fullName = fname.value + " " + lname.value; //so since i seperated the names in the form i just combine them
  clientName.textContent = "Name: " + fullName;
  landlordName.textContent = "Landlord: " + landlord.value;
  receiptDate.textContent = "Date: "  + date.value;
  receiptAdress.textContent = "Address: " + address.value;
  unitReceipt.textContent = "Unit: " + unit.value;
  methodOfPayment.textContent = "Payment Method: " + paymentMethod.value;
  receiptAmount.textContent = "Amount $" + amount.value;

}

function generateReceipt() //so this just returns a formating for the receipt
{
  //tried to make a global variable for full name for some reason it didnt work
  return `
  -------Properties and More-------------
  Name: ${fname.value} ${lname.value} 
  Landlord: ${landlord.value}
  Date: ${date.value}
  Address: ${address.value}
  Unit: ${unit.value}
  Payment Method: ${paymentMethod.value}
  Amount: $ ${amount.value}
  
  `;
}

//researched and found out about blob which i used to create a document based on my formatting
function saveReceipt()
{
  const receiptText = generateReceipt();

  const receiptObject = createReceiptObject();
  storeReceipt(receiptObject);
  loadReceipt();

  const blob = new Blob([receiptText], {text: 'text/plain'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'receipt.txt';
  link.click();
  URL.revokeObjectURL(link.href);
}

//open a print window to print the txt file made
function printReceipt()
{
  const receiptText = generateReceipt();
  const openWindow = window.open();
  openWindow.document.write('<pre>' + receiptText + '</pre>');
  openWindow.print();
  openWindow.close();
}


//so the buttons listen for a click event then call the relevent functions
submitBTN.addEventListener('click',submit)
saveBTN.addEventListener('click', saveReceipt)
printBTN.addEventListener('click', printReceipt)


// Lab 3 implementation
//  create a receipt object (reminds of of a dictionary)
function createReceiptObject()
{
  return {
    fname: fname.value,
    lname: lname.value,
    landlord: landlord.value,
    date: date.value,
    address: address.value,
    unit: unit.value,
    paymentMethod: paymentMethod.value,
    amount: amount.value
  };
}


function storeReceipt(receipt)
{
  let receiptHistory = JSON.parse(localStorage.getItem('receipts')) || []; // basically creates an empty array when there is no previous histoory
  receiptHistory.push(receipt);
  localStorage.setItem('receipts', JSON.stringify(receiptHistory));
}

function loadReceipt()
{
  let savedReceipt = JSON.parse(localStorage.getItem('receipts')) || [];
  const container = document.getElementById("previous-receipts");
  container.innerHTML = "";

  savedReceipt.forEach((receipt, index) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p><strong>Receipt #${index + 1}</strong></p>
      <p>Name: ${receipt.fname} ${receipt.lname}</p>
      <p>Landlord: ${receipt.landlord}</p>
      <p>Date: ${receipt.date}</p>
      <p>Address: ${receipt.address}</p>
      <p>Unit: ${receipt.unit}</p>
      <p>Method: ${receipt.paymentMethod}</p>
      <p>Amount: $${receipt.amount}</p>
      <button class = "receipt-buttons delete-button" data-index="${index}"><span class="material-symbols-outlined">delete</span>Delete</button>
      <hr>
    `;
    container.appendChild(div);

    div.querySelector(".delete-button").addEventListener("click", function() {
    const index = this.dataset.index;
    deleteReciept(index);
  });
    
  });
}



function getReceiptIndex()
{ 
  const receiptIndex = deleteBTN.getAttribute("data-index");
  deleteReciept(receiptIndex);
}

function deleteReciept(receiptIndex)
{
  let receipts = JSON.parse(localStorage.getItem("receipts")) || [];

  receipts.splice(receiptIndex, 1);

  localStorage.setItem("receipts", JSON.stringify(receipts));

  loadReceipt(); //call this again to basically reset the ui
}

window.onload = loadReceipt;