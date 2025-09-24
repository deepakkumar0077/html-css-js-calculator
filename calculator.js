let buttons = document.getElementsByTagName("span")
console.log(buttons)

let lenght = buttons.length

for (let i = 0; i < lenght; i++) {
    buttons[i].onclick = function () {

        if (buttons[i].innerHTML == "=") {
            input1.value = eval(input1.value)
        } else {
            if (buttons[i].innerHTML == 'ac') {
                input1.value = "0"
            } else {
                if(input1.value == "0"){
                    input1.value = "" 
                }
                input1.value += buttons[i].innerHTML
            }
        }
    }
}
