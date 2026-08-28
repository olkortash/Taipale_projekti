
// Form 1 -------------------------------------------

let now = new Date();
let today = now.getDate()
let toMonth = now.getMonth() + 1
let toYear = now.getFullYear()
const toNow = `${toYear}-${"0" + toMonth}-${today}`
console.log(toNow)
console.log(toMonth)
console.log(now)
// show constants
const show = document.querySelector("#toggleForm");
const show2 = document.querySelector("#toggleForm2");
const show3 = document.querySelector("#toggleForm3");


// myForm const
const myForm = document.querySelector("#myForm");
const myForm2 = document.querySelector("#myForm2");
const myForm3 = document.querySelector("#myForm3");


// Feedback
const feedback = document.querySelector("#feedback");
const feedback2 = document.querySelector("#feedback2");
const feedback3 = document.querySelector("#feedback3");

//form calls constants
const form = document.querySelector("#theForm");
const form2 = document.querySelector("#theForm2");
const form3 = document.querySelector("#theForm3");

// Name const
const nameInput = document.querySelector("#name");
const nameInput2 = document.querySelector("#name2");
const nameInput3 = document.querySelector("#name3");

// eMail const
const eMailInput = document.querySelector("#eMail");
const eMailInput2 = document.querySelector("#eMail2");
const eMailInput3 = document.querySelector("#eMail3");

// phoneNumber const
const phoneNumberInput = document.querySelector("#phoneNumber");
const phoneNumberInput2 = document.querySelector("#phoneNumber2");
const phoneNumberInput3 = document.querySelector("#phoneNumber3");

// arrival const
const arrivalInput = document.querySelector("#arrival");
const arrivalInput2 = document.querySelector("#arrival2");
const arrivalInput3 = document.querySelector("#arrival3");

// departure const
const departureInput = document.querySelector("#departure");
const departureInput2 = document.querySelector("#departure2");
const departureInput3 = document.querySelector("#departure3");

// calculate cost
const calc = document.querySelector("#calculate")

// nights const
const nightsinput = document.querySelector("#nights");
const nightsinput2 = document.querySelector("#nights2")
const nightsinput3 = document.querySelector("#nights3")

// Cost call sign
const cost = document.querySelector("#cost")

//ppl count
const peopleCountInput = document.querySelector("#peopleCount");

// date for form1
const ap = document.getElementById('arrival')
const dp = document.getElementById('departure')
ap.setAttribute('min', toNow)
ap.setAttribute('value', toNow)
dp.setAttribute('min', toNow)
dp.setAttribute('value', toNow)
const minAp = ap.getAttribute('min')
const minDp = dp.getAttribute('min')

// date for form2
const ap2 = document.getElementById('arrival2')
const dp2 = document.getElementById('departure2')
ap2.setAttribute('min', toNow)
ap2.setAttribute('value', toNow)
dp2.setAttribute('min', toNow)
dp2.setAttribute('value', toNow)
const minAp2 = ap2.getAttribute('min')
const minDp2 = dp2.getAttribute('min')

// date for form3
const ap3 = document.getElementById('arrival3')
const dp3 = document.getElementById('departure3')
ap3.setAttribute('min', toNow)
ap3.setAttribute('value', toNow)
dp3.setAttribute('min', toNow)
dp3.setAttribute('value', toNow)
const minAp3 = ap3.getAttribute('min')
const minDp3 = dp3.getAttribute('min')

//calc tent cost

departureInput3.addEventListener("change", function () {
    const cost3 = document.querySelector("#cost3")
    const peopleCount = peopleCountInput.value
    let arrive3 = new Date(arrivalInput3.value)
    const arrive3val = arrive3.getDate();
    console.log(arrive3.getDate())
    let depart3 = new Date(departureInput3.value)
    const depart3val = depart3.getDate();
    console.log((depart3val - arrive3val)*5 + (peopleCount*10))
    cost3.textContent = `Hinta: ${(depart3val - arrive3val)*5 + (peopleCount*10)}€`
})



// date for form4
const ap4 = document.getElementById('arrival4')
const dp4 = document.getElementById('departure4')
ap4.setAttribute('min', toNow)
ap4.setAttribute('value', toNow)
dp4.setAttribute('min', toNow)
dp4.setAttribute('value', toNow)
const minAp4 = ap4.getAttribute('min')
const minDp4 = dp4.getAttribute('min')

// show form1
show.addEventListener("click", function () {
    myForm.classList.toggle("hidden");
})

calc.addEventListener("click", function () {
    const cost = document.querySelector("#cost")
    let getArrive = new Date(arrivalInput.value)
    let arrive = getArrive.getDate()
    let getDepart = new Date(departureInput.value)
    let depart = getDepart.getDate()
    let subday = depart - arrive;
    cost.textContent = `hinta: ${subday * 70}€`
})

// form1 validation
form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Name
    const name = nameInput.value.trim();

    // clear last feedback
    feedback.textContent = "";
    feedback.className = "feedback";

    //validations of name
    if (name === "") {
        feedback.textContent = "nimi on tyhjä.";
        feedback.classList.add("error");
        return;
    }

    else if (name.length < 2) {
        feedback.textContent = "Nimen täytyy olla enemmän kuin 2 merkkiä.";
        feedback.classList.add("error");
        return;
    }

    if (name.length > 30) {
        feedback.textContent = "Nimi ei saa olla enemmän kuin 30 merkkiä.";
        feedback.classList.add("error");
        return;
    }

    // email
    const eMail = eMailInput.value.trim();

    //clear last feedback
    feedback.textContent = "";
    feedback.className = "feedback";

    // eMail validation
    if (eMail === "") {
        feedback.textContent = "Sähköposti on tyhjä.";
        feedback.classList.add("error");
        return;
    }

    // phoneNumber
    const phoneNumber = phoneNumberInput.value.trim();

    //clear last feedback
    feedback.textContent = "";
    feedback.className = "feedback";

    if (phoneNumber === "") {
        feedback.textContent = "Puhelinnumero on tyhjä.";
        feedback.classList.add("error");
        return;
    }

    if (phoneNumber.length != 10) {
        feedback.textContent = "puelinnumero ei ole 10 numeroa."
        feedback.classList.add("error");
        return;
    }

    // arrival and departure
    const arrival = arrivalInput.value.trim();


    console.log(arrival.value)

    const departure = departureInput.value.trim();


    console.log(departure.value)

    //clear last feedback
    feedback.textContent = "";
    feedback.className = "feedback";

    // arrival val
    if (arrival == "") {
        feedback.textContent = "saapumisaikaa ei ole valittu.";
        feedback.classList.add("error");
        return;
    }

    if (departure == "") {
        feedback.textContent = "Lähtöaikaa ei ole valittu.";
        feedback.classList.add("error");
        return;
    }


    // if Form returns valid
    feedback.textContent = "kiitos! Varaus oli onnistunut."
    feedback.classList.add("success");

    form.reset();
})
// end of form 1

show2.addEventListener("click", function () {
    myForm2.classList.toggle("hidden");
})

//form2 validation
form2.addEventListener("submit", function (event) {
    event.preventDefault();

    // Name2
    const name2 = nameInput2.value.trim();

    // clear last feedback2
    feedback2.textContent = "";
    feedback2.className = "feedback";

    //validations of name2
    if (name2 === "") {
        feedback2.textContent = "nimi on tyhjä.";
        feedback2.classList.add("error");
        return;
    }

    else if (name2.length < 2) {
        feedback2.textContent = "Nimen täytyy olla enemmän kuin 2 merkkiä.";
        feedback2.classList.add("error");
        return;
    }

    if (name2.length > 30) {
        feedback2.textContent = "Nimi ei saa olla enemmän kuin 30 merkkiä.";
        feedback2.classList.add("error");
        return;
    }

    // email2
    const eMail2 = eMailInput2.value.trim();

    //clear last feedback2
    feedback2.textContent = "";
    feedback2.className = "feedback";

    // eMail2 validation
    if (eMail2 === "") {
        feedback2.textContent = "Sähköposti on tyhjä.";
        feedback2.classList.add("error");
        return;
    }

    // phoneNumber2
    const phoneNumber2 = phoneNumberInput2.value.trim();

    //clear last feedback2
    feedback2.textContent = "";
    feedback2.className = "feedback";

    if (phoneNumber2 === "") {
        feedback2.textContent = "Puhelinnumero on tyhjä.";
        feedback2.classList.add("error");
        return;
    }

    if (phoneNumber2.length != 10) {
        feedback2.textContent = "puelinnumero ei ole 10 numeroa."
        feedback2.classList.add("error");
        return;
    }

    // arrival2 and departure2
    const arrival2 = arrivalInput2.value.trim();
    const departure2 = departureInput2.value.trim();

    //clear last feedback2
    feedback2.textContent = "";
    feedback2.className = "feedback";

    // arrival2 val
    if (arrival2 == "") {
        feedback2.textContent = "saapumisaikaa ei ole valittu.";
        feedback2.classList.add("error");
        return;
    }

    if (departure2 == "") {
        feedback2.textContent = "Lähtöaikaa ei ole valittu.";
        feedback2.classList.add("error");
        return;
    }



    // if Form2 returns valid
    feedback2.textContent = "kiitos! Varaus oli onnistunut."
    feedback2.classList.add("success");

    form2.reset();
})

show3.addEventListener("click", function () {
    myForm3.classList.toggle("hidden");
})
// date input output
departureInput3.addEventListener("change", function () {
    const cost3 = document.querySelector("#cost3")
    const peopleCount = peopleCountInput.value
    let arrive3 = new Date(arrivalInput3.value)
    const arrive3val = arrive3.getDate();
    console.log(arrive3.getDate())
    let depart3 = new Date(departureInput3.value)
    const depart3val = depart3.getDate();
    console.log((depart3val - arrive3val)*5 + (peopleCount*10))
    cost3.textContent = `Hinta: ${(depart3val - arrive3val)*5 + (peopleCount*10)}€`
})


peopleCountInput.addEventListener("click", function () {
    // constants
    const cost3 = document.querySelector("#cost3")
    const peopleCount = peopleCountInput.value
    let arrive3 = new Date(arrivalInput3.value)
    const arrive3val = arrive3.getDate();
    console.log(arrive3.getDate())
    let depart3 = new Date(departureInput3.value)
    const depart3val = depart3.getDate();
    console.log((depart3val - arrive3val)*5 + (peopleCount*10))
    cost3.textContent = `Hinta: ${(depart3val - arrive3val)*5 + (peopleCount*10)}€`
})


//form3 validation
form3.addEventListener("submit", function (event) {
    event.preventDefault();

    // Name3
    const name3 = nameInput3.value.trim();

    // clear last feedback3
    feedback3.textContent = "";
    feedback3.className = "feedback";

    //validations of name3
    if (name3 === "") {
        feedback3.textContent = "nimi on tyhjä.";
        feedback3.classList.add("error");
        return;
    }

    else if (name3.length < 2) {
        feedback3.textContent = "Nimen täytyy olla enemmän kuin 2 merkkiä.";
        feedback3.classList.add("error");
        return;
    }

    if (name3.length > 30) {
        feedback3.textContent = "Nimi ei saa olla enemmän kuin 30 merkkiä.";
        feedback3.classList.add("error");
        return;
    }

    // email3
    const eMail3 = eMailInput3.value.trim();

    //clear last feedback3
    feedback3.textContent = "";
    feedback3.className = "feedback";

    // eMail3 validation
    if (eMail3 === "") {
        feedback3.textContent = "Sähköposti on tyhjä.";
        feedback3.classList.add("error");
        return;
    }

    // phoneNumber3
    const phoneNumber3 = phoneNumberInput3.value.trim();

    //clear last feedback3
    feedback3.textContent = "";
    feedback3.className = "feedback";

    if (phoneNumber3 === "") {
        feedback3.textContent = "Puhelinnumero on tyhjä.";
        feedback3.classList.add("error");
        return;
    }

    if (phoneNumber3.length != 10) {
        feedback3.textContent = "puelinnumero ei ole 10 numeroa."
        feedback3.classList.add("error");
        return;
    }

    // arrival3 and departure3
    const arrival3 = arrivalInput3.value.trim();
    const departure3 = departureInput3.value.trim();

    //clear last feedback3
    feedback3.textContent = "";
    feedback3.className = "feedback";

    // arrival3 val
    if (arrival3 == "") {
        feedback3.textContent = "saapumisaikaa ei ole valittu.";
        feedback3.classList.add("error");
        return;
    }

    if (departure3 == "") {
        feedback3.textContent = "Lähtöaikaa ei ole valittu.";
        feedback3.classList.add("error");
        return;
    }
    // the only way to refresh this... :I



    // if Form3 returns valid
    feedback3.textContent = "kiitos! Varaus oli onnistunut."
    feedback3.classList.add("success");

    form3.reset();
})


