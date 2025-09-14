const units = [
    {
        name: "Length (Meter/Feet)",
        unit1: "meters",
        unit2: "feet",
        ratio: 3.281,
    },
    {
        name: "Volume (Liters/Gallons)",
        unit1: "liters",
        unit2: "gallons",
        ratio: 0.264,
    },
    {
        name: "Mass (Kilograms/Pounds)",
        unit1: "kilograms",
        unit2: "pounds",
        ratio: 2.204,
    }
]

const inputEl = document.getElementById('input')
const btnEl = document.getElementById('convert-btn')
const outputEl = document.getElementById('lowerDiv')

outputEl.innerHTML = "Please enter your number and hit 'convert'!"

btnEl.addEventListener('click', () => convert(inputEl.value, units))

const convert = (input, units) => {
    let output = ""
    for (let i = 0; i < units.length; i++) {
        output += `
            <div class="resultDiv"
                <h1>${units[i].name}</h1>
                <p>${input} ${units[i].unit1} = ${(input * units[i].ratio).toFixed(3)} ${units[i].unit2} | 
                ${input} ${units[i].unit2} = ${(input / units[i].ratio).toFixed(3)} ${units[i].unit1}</p>
            </div>
            `
    }

    outputEl.innerHTML = output
}
