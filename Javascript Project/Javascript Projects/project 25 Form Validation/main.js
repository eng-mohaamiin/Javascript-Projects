 // Select all the elements 
let firstName = document.querySelector("#firstName");
let lastName = document.querySelector("#lastName");
let password = document.querySelector("#password");
let confirmPasword = document.querySelector("#confirmPassword");
let email = document.querySelector("#email");
let phone = document.querySelector("#phone");
let success = document.querySelector("#successAlert");
let dangerAlert = document.querySelector("#dangerAlert");
let form = document.querySelector("#register");
let passwordPer = document.querySelector("#passwordPer");
let confirmPer = document.querySelector(".confirmPer");
let table = document.querySelector("#userTable tbody");
let search = document.querySelector("#searchInput")

let newID = 1;
document.addEventListener("DOMContentLoaded",()=>{
    getUsers()
})




form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Check if all fields are filled
    if (checkEmptyField(firstName) && checkEmptyField(lastName) && checkEmptyField(password)
        && checkEmptyField(confirmPasword) && checkEmptyField(email) && checkEmptyField(phone)) {

        // Check password validity
        if (!checkPasswordLength()) {
            return;
        }

        // Check confirm password validity
        if (!checkConfimPassword()) {
            return;
        }

        // Register new user
        registeredNewUser(firstName, lastName, password, email, phone);

        // Show success message
        success.textContent = "User successfully registered!";
        success.classList.add("d-block");

        // Reset the form
        form.reset();
    }
    else{

        checkEmptyField(firstName);
        checkEmptyField(lastName);
        checkEmptyField(password);
        checkEmptyField(confirmPasword);
        checkEmptyField(email);
        checkEmptyField(phone);
    }

    // Check for empty fields after form submit
  
});

// Check if a field is empty
let checkEmptyField = (field) => {
    if (field.value === "") {
        field.classList.add("border", "border-danger");
        dangerAlert.textContent = "All fields must not be empty.";
        dangerAlert.classList.add("d-block");
        return false;
    } else {
        field.classList.remove("border-danger");
        dangerAlert.classList.remove("d-block");
        return true;
    }
};

// Check password length
let checkPasswordLength = () => {
    if (password.value.length < 6) {
        password.classList.add("border", "border-warning");
        passwordPer.textContent = "Password must be at least 6 characters.";
        passwordPer.classList.add("text-danger");
        return false;
    } else {
        password.classList.remove("border-warning");
        passwordPer.textContent = "";
        return true;
    }
};

// Check if passwords match
let checkConfimPassword = () => {
    if (confirmPasword.value !== password.value) {
        confirmPasword.classList.add("border", "border-warning");
        confirmPer.textContent = "Passwords do not match.";
        confirmPer.classList.add("text-danger");
        return false;
    } else {
        confirmPasword.classList.remove("border-warning");
        confirmPer.textContent = "";
        return true;
    }
};

// Register the new user by adding their information to the table
let registeredNewUser = (firstName, lastName, password, email, phone) => {
    // Generate the new ID for the user
    generateID();

    // Create the new user row
    let user = `<tr> 
                    
                    <td>${newID}</td>
                    <td>${firstName.value}</td>
                    <td>${lastName.value}</td>
                    <td>${password.value}</td>
                    <td>${email.value}</td>
                    <td>${phone.value}</td>
                    <td><button class="btn btn-danger"> <i class="fa fa-trash"></i> Remove</button></td>
                </tr>`;

    // Add the new user to the table
    table.innerHTML += user;

    // Save the user to localStorage
    saveDateToLocalStorage(user);
};



 


let saveDateToLocalStorage = (user) => {
    let usr;
    // Check if "user" data exists in localStorage
    if (localStorage.getItem("user") === null) {
        usr = []; // Initialize as an empty array
    } else {
        usr = JSON.parse(localStorage.getItem("user"));
        
        // Check if the parsed data is an array
        if (!Array.isArray(usr)) {
            usr = []; // If not an array, reset it to an empty array
        }
    }

    // Add the new user to the array
    usr.push(user);

    // Save the updated array back to localStorage
    localStorage.setItem("user", JSON.stringify(usr));
};



// let arr = [1, 2, 3];     // Array
// let notArr = "Hello";     // Not an array
// let obj = { name: "John" };  // Not an array

// console.log(!Array.isArray(obj));


let getUsers = ()=>{
    let usr ;

    if(localStorage.getItem("user") === null){
        usr =[]
        
    }
    else{
        usr = JSON.parse(localStorage.getItem("user"))
    }
      
    usr.forEach((element)=>{
        table.innerHTML += element
    })
}




// generate id 
let generateID = () => {
    let usr;
    // Check if "user" data exists in localStorage
    if (localStorage.getItem("user") === null) {
        usr = []; // Initialize as an empty array if no data exists
        newID = 1; // Set newID to 1 if it's the first user
    } else {
        usr = JSON.parse(localStorage.getItem("user"));
        newID = usr.length + 1; // Generate the ID based on how many users are already in localStorage
    }
};



// remove rows 

table.addEventListener("click",removeRow)

function removeRow (event){
    if(event.target.classList[0] === "btn" ){
        event.target.parentElement.parentElement.remove()
        removeUser(event.target.parentElement.parentElement.firstChild.innerHTML)

    }

    
}




let removeUser = (user)=>{
    let usr = []
    if(localStorage.getItem("user") === null){
        usr = []
    }else{
        usr = JSON.parse(localStorage.getItem("user"))
    }

    usr.forEach((users,indexedDB)=>{
        if(users.substring(8,users.indexOf("</td>")) == user){
            usr.splice(index,1)
        }
    })

    localStorage.setItem("user",JSON.stringify("usr"))

}


// search


let filter = ()=>{
    let filter,searchtTable,tr ,td,i;
    filter = search.value.toUpperCase()

    searchtTable = document.querySelector("#userTable")
    tr = searchtTable.getElementsByTagName("tr")

    for(i = 1; i<tr.length; i++){
        tr[i].style.display = "none"
        td = tr[i].getElementsByTagName("td");
        for(let j = 0; j<td.length; j++){
            let cell = tr[i].getElementsByTagName("td")[j]
            if(cell){
                if(cell.innerHTML.toUpperCase().indexOf(filter) >-1){
                    tr[i].style.display = "";

                    break 
                }
            }
        }
    }


}




search.addEventListener("keyup",filter)