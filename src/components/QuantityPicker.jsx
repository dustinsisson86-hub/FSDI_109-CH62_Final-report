import './QuantityPicker.css';

function QuantityPicker({quantity, onChange}){

function increaseQuantity(){
let newQuantity = quantity + 1;
onChange(newQuantity);
}
function decreaseQuantity(){
let newQuantity = quantity - 1;
if(newQuantity > 0)
{    
onChange(newQuantity);
}
}

return(
<div className="quantity-picker">
<button className="btn-plus" onClick={increaseQuantity}>+</button>
<label className="label-qty">{quantity}</label>
<button className="btn-minus" onClick={decreaseQuantity}>-</button>
</div>
);
}



export default QuantityPicker;