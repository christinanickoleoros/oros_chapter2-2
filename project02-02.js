/*    JavaScript 7th Edition
      Chapter 2
      Project 02-02

      Application to test for completed form fields
      Author: Christina Oros
      Date:   April 15, 2026

      Filename: project02-02.js
 */


// ============================================================
// EVENT HANDLER FOR THE SUBMIT BUTTON
// When the user clicks the Submit button, this anonymous
// function runs and checks if all form fields are filled in
// ============================================================

document.getElementById("submit").onclick = function() {

   // ============================================================
   // RETRIEVE FORM FIELD VALUES
   // Use getElementById to grab the current value of each input
   // Each value is stored in a local variable with local scope
   // meaning these variables only exist inside this function
   // ============================================================

   let nameValue  = document.getElementById("name").value;
   let emailValue = document.getElementById("email").value;
   let phoneValue = document.getElementById("phone").value;

   // ============================================================
   // CHECK FOR EMPTY FIELDS USING TRUTHY AND FALSY VALUES
   // In JavaScript an empty string "" is a falsy value,
   // meaning it is treated as false in a conditional check.
   // A non-empty string is a truthy value, treated as true.
   // The logical AND operator (&&) checks all three fields —
   // ALL three must be truthy (non-empty) to pass the check.
   // ============================================================

   if (nameValue && emailValue && phoneValue) {

      // All fields are filled in — truthy values — show Thank You
      alert("Thank you!");

   } else {

      // At least one field is empty — falsy value — show warning
      alert("Please fill in all fields.");

   }

}
