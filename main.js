let price = 19.5;
let cid = 
  [["PENNY", 1.01], ["NICKEL", 2.05], ["DIME", 3.1], ["QUARTER", 4.25], ["ONE", 90], ["FIVE", 55], ["TEN", 20], ["TWENTY", 60], ["ONE HUNDRED", 100]];
let changeToCustomer = []
let start = false;
const cash = document.getElementById("cash");
const purchaseBtn = document.getElementById("purchase-btn");
const priceContainer = document.getElementById("price-container");
const changeDue = document.getElementById("change-due")
const cashDrawer= document.getElementById("cash-drawer")

priceContainer.innerText = `Total: $${price}`;

const checkStatus = (input) => {
  if (calculateTotal(cid) < (input-price)||!calculateTotal(cid)) {
    changeDue.innerText = "Status: INSUFFICIENT_FUNDS"
  }
  else if(calculateTotal(cid) == (input-price)) {
    changeDue.innerText = "Status: CLOSED\n"
    useRegister(Number(cash.value))
  }
  else{
    changeDue.innerText = "Status: OPEN\n"
    useRegister(Number(cash.value))
  }
}
const cashInDrawer = () => {
  cashDrawer.innerHTML =`<strong>Cash in drawer:</strong>`
 cid.forEach((item) =>{
   cashDrawer.innerHTML += `<p>${item[0]}: $${Math.round(item[1])}</p>`
   
 })
}

const calculateTotal = (cid) => {
  let total = 0;
  for(let i=0; i<cid.length; i++){
    total += cid[i][1]
  }
  return total.toFixed(2);
}
const checkHundreds = (number) => {
  let cash = cid[8][1];
  let times = 0;
  let cashLeft = number;
  
  if (cashLeft>100){
    while (!start){
      if (cashLeft>=100&&cash>0){
        cash = cash-100;
        cid[8][1] = cash;
        cashLeft = cashLeft-100;
        times++;
      }
      else{
        start = true;
        changeToCustomer.push(["ONE HUNDRED", Number(`${times*100}`)
    ]);
      }
    }  
    }
    start = false;
    return cashLeft;
}
const checkTwentys = (number) => {
  let times = 0;
  let cash = cid[7][1];
  if (number>20){
    while (!start){
      if (number>=20&&cash>0){
        cash = cash-20;
        cid[7][1] = cash;
        number = number-20;
        times++;
      }
      else{
        changeToCustomer.push(["TWENTY", Number(`${times*20}`)]);
        start = true;
      }
    }
    
    
  }
  start = false;
  return number;
}
const checkTens = (number) => {
  let times = 0;
  let cash = cid[6][1];
  if (number>10){
    while (!start){
      if (number>=10&&cash>0){
        cash = cash-10;
        cid[6][1] = cash;
        number = number-10;
        times++;
      }
      else{
           changeToCustomer.push(["TEN", Number(`${times*10}`)
    ]);
        start = true;
      }
    }
 
  }
  start = false;
  return number;
}
const checkFives = (number) => {
  let times = 0;
  let cash = cid[5][1];
  if (number>5){
    while (!start){
      if (number>=5&&cash>0){
        cash = cash-5;
        cid[5][1] = cash;
        number = number-5;
        times++;
      }
      else{
          changeToCustomer.push(["FIVE", Number(`${times*5}`)
    ]);
        start = true;
      }
    }
  
  }
  start = false;
  return number;
}
const checkOnes = (number) => {
  let times = 0;
  let cash = cid[4][1];
  if (number>=1){
    while (!start){
      if (number>=1&&cash>0){
        cash = cash-1;
        cid[4][1] = cash;
        number = number-1;
        times++;
      }
      else{
           changeToCustomer.push(["ONE", Number(`${times}`)
    ]);
        start = true;
      }
    }
 
  }
  start = false;
  return number;
}
const checkQuarters = (number) => {
  let times = 0;
  let cash = cid[3][1];
  if (number>=1/4&&cash>0){
    while (!start){
      if (number>=1/4&&cash>0){
        cash = cash-1/4;
        cid[3][1] = cash;
        number = number-1/4;
        times++;
      }
      else{
        changeToCustomer.push(["QUARTER", Number(`${times*1/4}`).toFixed(2)]);
        start = true;
      }
    }
  }
  start = false;
  return number;
}
const checkDimes = (number) => {
  let times = 0;
  let cash = cid[2][1];
  if (number>=0.1&&cash>0){
    while (!start){
      if (number>=0.1&&cash>0){
        cash = cash-0.1;
        cid[2][1] = cash;
        number = number-0.1;
        times++;
      }
      else{
        start = true;
      }
    }
    changeToCustomer.push(["DIME", Number(`${times*0.1.toFixed(2)}`)
    ]);
  }
  start = false;
  return number;
}
const checkNickels = (number) => {
  let times = 0;
  let cash = cid[1][1];
  if (number>0.05&&cash>0){
    while (!start){
      if (number>=0.05&&cash>0){
        cash = cash-0.05;
        cid[1][1] = cash;
        number = number-0.05;
        times++;
      }
      else{
        start = true;
      }
    }
    changeToCustomer.push(["NICKEL", Number(`${times*0.05}`)
    ]);
  }
  start = false;
  return number;
}
const checkPennys = (number) => {
  let times = 0;
  let cash = cid[0][1];
  number = number.toFixed(2);
  if (number>=0.01){
    while (!start){
      if (number>=0&&cash>=0){
        cash = cash-0.01;
        cid[0][1] = cash;
        number = number-0.01;
        times++;
      }
      else{
        start = true;
      }
    }
    changeToCustomer.push(["PENNY", Number(`${times*0.01}`)
    ]);
  }
  start = false;
  return parseFloat(number);
}


 

const useRegister = (input) => {
  let total = calculateTotal(cid);
  let cashLeft = Number(input);
  if (price > input){
    alert("Customer does not have enough money to purchase the item")
  }
  else if (price==input){
    changeDue.innerText = "No change due - customer paid with exact cash";
  }
  else if ((price-input)>total){

  }
  else{
    cashLeft = input-price;
    cashLeft = checkHundreds(cashLeft);
    cashLeft = checkTwentys(cashLeft);
    cashLeft = checkTens(cashLeft);
    cashLeft = checkFives(cashLeft);
    cashLeft = checkOnes(cashLeft);
    cashLeft = checkQuarters(cashLeft);
    cashLeft = checkDimes(cashLeft);
    cashLeft = checkNickels(cashLeft);
    cashLeft = checkPennys(cashLeft);
    if (cashLeft>0) {
      changeDue.innerText = "Status: INSUFFICIENT_FUNDS";
    }
    else{
    changeToCustomer.forEach((item) => {
      changeDue.innerText += `${item[0]}: $${parseFloat(item[1])}\n`
    })}
    
  }
}
cashInDrawer();

purchaseBtn.addEventListener("click", () => {
  changeToCustomer = []
  checkStatus(Number(cash.value))
  cashInDrawer();
})

