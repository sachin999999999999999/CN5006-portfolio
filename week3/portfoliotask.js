console.log("Full Name: sachin kuamr chaudhary");
console.log("Student ID: U2982146");
console.log("Lab Group:CN5006-06");

const currentDateTime = new Date();
console.log(
    "Current Date and Time:" +  currentDateTime.toLocaleDateString()
);
const favouriteLanguage = (Language) => 
    {
    console.log(
        "My Favourite Programming Language is:" +
        Language
    );
    };
favouriteLanguage("JavaScript");

// last four student ID digits =2146
let VerificationNumber = 2 + 1 + 4 + 6;
 console.log(
    "Verification Number:" +
    VerificationNumber
 );
