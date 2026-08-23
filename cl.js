let input = document.querySelector(".display")
let para = document.querySelector("p")
let buttons = document.querySelectorAll("button")

let Arr = Array.from(buttons)

let string = ''

function formatResult(value){

    if(Math.abs(value) >= 10000000){
        return value.toExponential(2)
    }

    return value
}


Arr.forEach((button)=>{

    button.addEventListener("click",(e)=>{

        if(e.target.innerText == '='){

            try{

                let expression = string.replaceAll("^", "**")

                let value = eval(expression)

                input.value = formatResult(value)
                para.innerText = ""

                string = String(value)

            }
            catch{

                input.value = "ERROR"
                para.innerText = ""
                string = ""

            }
        }

        else if(e.target.innerText == 'AC'){

            string = ''
            input.value = string
            para.innerText = ""

        }

        else if(e.target.innerText == '⌫'){

            string = string.slice(0,-1)
            input.value = string
        }

        else if(e.target.innerHTML == 'x²'){

            try{

                let number = Number(para.innerText || input.value)

                if(Number.isNaN(number)){
                    throw new Error("Invalid Number")
                }

                string += "^2"

                input.value = string

                let expression = string.replaceAll("^", "**")

                let value = eval(expression)

                para.innerText = formatResult(value)

            }
            catch(error){

                para.innerText = "ERROR"

            }
        }

        else{

            string += e.target.innerText
            input.value = string

            try{

                let expression = string.replaceAll("^", "**")

                let value = eval(expression)

                para.innerText = formatResult(value)

            }
            catch{

                para.innerText = ""

            }
        }

    })

})