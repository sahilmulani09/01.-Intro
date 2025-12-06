var cl = console.log;
var num1 = document.getElementById('num1');
var num2 = document.getElementById('num2');
var total = document.getElementById('total');
var formid = document.getElementById('formid');
var addBtn = document.getElementById('addBtn');
function add(n1, n2) {
    return n1 + n2;
}
cl(add(1, 2));
function onaddfun() {
    var res = add(+num1.value, +num2.value);
    if (total) {
        total.value = res;
    }
    num1.value = "";
    num2.value = "";
}
addBtn === null || addBtn === void 0 ? void 0 : addBtn.addEventListener("click", onaddfun);
