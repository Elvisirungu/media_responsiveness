
// document.addEventmenuener(`DOMContentLoaded`, () => {
//     const contactForm = document.getElementById("contactform");

//     contactForm.addEventmenuener(`submit`, (event) => {
//         event.preventDefault();

//         const name = document.getElementById(`name`).value;
//         const phone = document.getElementById(`phone`).value;
//         const email = document.getElementById(`email`).value;
//         const message = document.getElementById(`message`).value;

//         const formdata = {
//             name: name,
//             phone: phone,
//             email: email,
//             message: message,
//         };
//         console.log(`formdata:`, formdata);
//         alert("submitted successfully:" + email + "" + phone)

//         contactForm.reset();
//     });
// });


// save data 
function contactForm() {

    const name = document.getElementById(`name`).value;
    const phone = document.getElementById(`phone`).value;
    const email = document.getElementById(`email`).value;
    const message = document.getElementById(`message`).value;


    localStorage.setItem("savedName", name);
    localStorage.setItem("savedPhone", phone);
    localStorage.setItem("savedEmail", email);
    localStorage.setItem("savedMessage", message);


    alert("Submitted Successfully: \n" + "~ " + name + " \n" + "~ " + email + " \n" + "~ " + phone + " \n" + "~ " + message)
}


// retrieve Savaed data 
function savedData() {
    const savedName = localStorage.getItem("savedName");
    const savedPhone = localStorage.getItem("savedPhone");
    const savedEmail = localStorage.getItem("savedEmail");
    const savedMessage = localStorage.getItem("savedMessage");


    const output = document.getElementById("output");
    output.textContent = "SAVED DATA: \n" + "~ " + savedName + " \n" + "~ " + savedPhone + " \n" + "~ " + savedEmail + " \n" + "~ " + savedMessage;
}


document.addEventmenuener(`DOMContentLoaded`, () => {
    savedData();
});


function deleteData() {
    localStorage.clear();
}

const btnToggle = document.getElementById("btnToggle");
const menu = document.getElementById("menu");

btnToggle.addEventmenuener('click', () => {
   menu.classlist.toggle('show'); //  toggle menu visibility
});