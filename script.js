const billAmountEl = document.getElementById('billAmount')
const tipPercentageEl = document.getElementById('tipPercentage')
const calculateBtnEl = document.getElementById('calculateAmount')
const totalAmountEl = document.getElementById('totalAmount')
const correctiveMessageEl = document.getElementById('correctiveMessage')

if(calculateBtnEl)
{
    calculateBtnEl.addEventListener('click', event =>{
        event.preventDefault()
        if(/[-*/+]/.test(billAmountEl.value) || /[-*/+]/.test(tipPercentageEl.value))
        {
            correctiveMessageEl.classList.remove('hidden')
        }
        else if(!correctiveMessageEl.classList.contains('hidden'))
        {
            correctiveMessageEl.classList.add('hidden')
        }
        
        totalAmountEl.textContent = JSON.stringify(
            Number(billAmountEl.value) + 
            (Number(billAmountEl.value)*(Number(tipPercentageEl.value)/100))
        )
    })
}