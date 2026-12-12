const billAmountEl = document.getElementById('billAmount')
const tipPercentageEl = document.getElementById('tipPercentage')
const calculateBtnEl = document.getElementById('calculateAmount')
const totalAmountEl = document.getElementById('totalAmount')

if(calculateBtnEl)
{
    calculateBtnEl.addEventListener('click', event =>{
        event.preventDefault()
        
        totalAmountEl.textContent = JSON.stringify(
            Number(billAmountEl.value) + 
            (Number(billAmountEl.value)*(Number(tipPercentageEl.value)/100))
        )
    })
}