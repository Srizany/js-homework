var choise = prompt("welcome to Perimeter Calculator. \n Please enter your choise. \n1. perimeter of Rectangle. \n2. perimeter of Triangle. \n3 perimeter of Circle. \n4. perimeter of Parallelogram.")

if (choise == '1') {
    var l = prompt('Enter Length')
    var b = prompt('Enter Breadth')
    var result = 2 * (Number(l) + Number(b))
    alert('The perimeter is ' + result)
}

if (choise == '2') {
    var h = prompt('Enter Height')
    var b = prompt('Enter Base')
    var hp = prompt('Enter Hypotenuse')
    var result = Number(h) + Number(b) + Number(hp)
    alert('The perimeter is ' + result)
}

if (choise == '3') {
    var r = prompt('Enter Radius')
    var result = 2*3.14*Number(r)
    alert('The perimeter is ' + result)
}

if (choise == '4') {
    var h = prompt('Enter Height')
    var cb = prompt('Enter Corresponding Base')
    var result = 2*(Number(h) + Number(cb))
    alert('The perimeter is ' + result)
}