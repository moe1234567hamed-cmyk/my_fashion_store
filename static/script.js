// 1. المتغيرات (Variables)
let count = 0;
const cartDisplay = document.getElementById('cartCount');
const buttons = document.querySelectorAll('.add-btn');

// 2. الوظائف (Functions)
function updateCart() {
    count++;
    cartDisplay.innerText = count;
    alert("تم إضافة المنتج بنجاح! 🛍️");
}

// 3. التفعيل (Event Listeners)
// بنمشي على كل الأزرار ونخليها تسمع "الكلية" (Click)
buttons.forEach(button => {
    button.addEventListener('click', updateCart);
});