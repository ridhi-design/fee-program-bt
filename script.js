// ==========================
// LOGIN AUTHENTICATION
// ==========================

const loginForm =
document.getElementById("loginForm");

const loginPage =
document.querySelector(".login-page");

const dashboard =
document.querySelector(".dashboard");


// HIDE DASHBOARD INITIALLY

dashboard.style.display = "none";


// LOGIN FUNCTION

loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    const username =
    loginForm.querySelector("input[type='text']").value;

    const password =
    loginForm.querySelector("input[type='password']").value;


    const validUsername = "ridhi";

    const validPassword = "12345";


    if(username === validUsername &&
       password === validPassword){

        loginPage.style.display = "none";

        dashboard.style.display = "block";
    }

    else{

        alert("Invalid Username or Password ❌");
    }

});



// ==========================
// THEME TOGGLE
// ==========================

const themeToggle =
document.getElementById("themeToggle");


if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-theme");

    themeToggle.innerHTML =
    `<i class="fa-solid fa-sun"></i>`;
}


themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");


    if(document.body.classList.contains("dark-theme")){

        localStorage.setItem("theme", "dark");

        themeToggle.innerHTML =
        `<i class="fa-solid fa-sun"></i>`;
    }

    else{

        localStorage.setItem("theme", "light");

        themeToggle.innerHTML =
        `<i class="fa-solid fa-moon"></i>`;
    }

});



// ==========================
// CHART JS
// ==========================

const ctx =
document.getElementById("expenseChart");


const expenseChart = new Chart(ctx, {

    type: 'pie',

    data: {

        labels: [],

        datasets: [{

            label: 'Expenses',

            data: [],

            backgroundColor: [
                '#14b8a6',
                '#0ea5e9',
                '#7c3aed',
                '#f97316',
                '#ef4444',
                '#22c55e',
                '#e11d48'
            ],

            borderWidth: 2

        }]
    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                position: 'bottom'
            }
        }
    }
});



// ==========================
// DYNAMIC EXPENSE SYSTEM
// ==========================

const expenseForm =
document.querySelector(".expense-form");


// CARD ELEMENTS

const totalExpenseCard =
document.getElementById("totalExpense");

const totalMembersCard =
document.getElementById("totalMembers");

const perPersonShareCard =
document.getElementById("perPersonShare");

const notificationCard =
document.getElementById("notificationCard");

const expenseList =
document.getElementById("expenseList");


// INITIAL VALUES

let totalExpenses = 0;

let totalMembers = 0;


// CATEGORY DATA

let categoryTotals = {};



// UPDATE DASHBOARD

function updateDashboard(){

    totalExpenseCard.innerText =
    `₹${totalExpenses}`;


    totalMembersCard.innerText =
    `${totalMembers} Members`;


    if(totalMembers > 0){

        perPersonShareCard.innerText =
        `₹${Math.floor(totalExpenses / totalMembers)}/person`;
    }

    else{

        perPersonShareCard.innerText =
        `₹0/person`;
    }
}



// ==========================
// FORM SUBMIT
// ==========================

expenseForm.addEventListener("submit", function(e){

    e.preventDefault();


    const expenseName =
    document.getElementById("expenseName").value;


    const category =
    document.getElementById("category").value;


    const amount =
    parseInt(
        document.getElementById("amount").value
    );


    totalMembers =
    parseInt(
        document.getElementById("members").value
    );



    // ADD EXPENSE

    totalExpenses += amount;



    // UPDATE CATEGORY TOTALS

    if(categoryTotals[category]){

        categoryTotals[category] += amount;
    }

    else{

        categoryTotals[category] = amount;
    }



    // UPDATE CHART

    expenseChart.data.labels =
    Object.keys(categoryTotals);


    expenseChart.data.datasets[0].data =
    Object.values(categoryTotals);


    expenseChart.update();




    // FUNNY RANDOM NOTIFICATIONS

    const funnyNotifications = [

        "Baad mein de dunga counter: +1 💸",

        "Roommate spotted spending money like Ambani again 😌",

        "Ek aur kharcha 😭",

        "Broke Together, literally 🤠",

        "Kisi ne firse 'sirf 100 ka tha' bola 👀",

        "Friendship strong, bank balance weak 🫂",

        "Split karlo warna group me tag kar dunga 😌",

        "Kal bhejta hu detected ⚠️",

        "UPI apps tumse zyada active hain 😬",

        "Financial stability left the chat 💸",

        "Expense add hua. Responsibility nahi 🤓",

        "Sabko equal split chahiye, payment kisi ko nahi karni 🙂‍↔️",

        "Ek aur transaction, ek aur trauma 😰",

        "Tu pay kar, main bhejta hu 🤡",

        "Flatmates united by debt 💳",

        "Aaj ka sponsor: Mummy ke bheje hue paise 😎"

    ];



    // RANDOM MESSAGE

    const randomMessage =

    funnyNotifications[
        Math.floor(
            Math.random() *
            funnyNotifications.length
        )
    ];



    // SHOW NOTIFICATION

    notificationCard.innerText =
    randomMessage;



    // REMOVE EMPTY MESSAGE

    expenseList.innerHTML = "";



    // CREATE EXPENSE ITEM

    const expenseItem =
    document.createElement("div");


    expenseItem.classList.add("expense-item");



    // CATEGORY IMAGES

    let categoryImage = "";


    if(category === "Food"){

        categoryImage =
        "https://tse4.mm.bing.net/th/id/OIP.xfNu5wGsLc7swgTM4g4P7wHaEO?pid=Api&P=0&h=180";
    }

    else if(category === "Travel"){

        categoryImage =
        "https://tse1.mm.bing.net/th/id/OIP.QtmmR4rB6f9iFegOhezBsgHaEa?pid=Api&P=0&h=180";
    }

    else if(category === "Electricity"){

        categoryImage =
        "https://tse1.mm.bing.net/th/id/OIP.Eoxbe2a7HPPsZOl2Th8JRgHaHa?pid=Api&P=0&h=180";
    }

    else if(category === "WiFi"){

        categoryImage =
        "https://tse3.mm.bing.net/th/id/OIP.T07JAkJPhHhyH3Zq9eMI2QHaE7?pid=Api&P=0&h=180";
    }

    else if(category === "Rent"){

        categoryImage =
        "https://tse1.mm.bing.net/th/id/OIP.0_uEKiJ3H1pghg6gsUIEeQHaHa?pid=Api&P=0&h=180";
    }

    else{

        categoryImage =
        "https://tse3.mm.bing.net/th/id/OIP.cMYWTwXK9QrInry7l0nAAwHaHa?pid=Api&P=0&h=180";
    }



    // EXPENSE ITEM UI

    expenseItem.innerHTML = `

        <div class="expense-left">

            <div class="expense-icon">

                <img src="${categoryImage}" alt="icon">

            </div>


            <div class="expense-info">

                <h3>${expenseName}</h3>

                <p>${category}</p>

            </div>

        </div>



        <div class="expense-amount">

            ₹${amount}

        </div>

    `;



    // ADD TO LIST

    expenseList.prepend(expenseItem);



    // UPDATE DASHBOARD

    updateDashboard();




    // SAVE DATA

    localStorage.setItem(
        "totalExpenses",
        totalExpenses
    );



    // RESET FORM

    expenseForm.reset();

});



// INITIAL LOAD

updateDashboard();



// ==========================
// CARD HOVER EFFECT
// ==========================

const cards =
document.querySelectorAll(".card");


cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
        "translateY(-10px) scale(1.02)";
    });


    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "translateY(0px)";
    });

});