const my_form = document.getElementById('my_form');

my_form.addEventListener('submit',function(event){
    event.preventDefault();
    // ke ca khi dat input la number van tra ra string nen phai dung parsefloat
    const number_a = parseFloat(document.getElementById('number_a').value);
    const number_b = parseFloat(document.getElementById('number_b').value);
    const operator = document.getElementById('operator').value;
    let result = 0;

    if(operator==='addition'){
        result = number_a + number_b;
    }
    else if(operator ==='subtraction'){
        result = number_a - number_b;
    }
    else if(operator ==="multiplication"){
        result = number_a * number_b
    }
    else if(operator === 'division'){
        if(number_b === 0){
            alert('Khong chia het duoc cho 0!');
            return;
        }
        result = number_a / number_b;
    }

    document.getElementById('result').value = result;

});