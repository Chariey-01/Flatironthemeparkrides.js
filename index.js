// Import prompt-sync to allow user input from the terminal
const prompt = require("prompt-sync")();

/**
 * Array: themeParkRides
 * Purpose: Stores all available rides as objects
 * Each object contains:
 *  - name: the ride's name
 *  - description: the message shown to the user
 */
const themeParkRides = [
  { name: "Flatacoaster", description: "A thrilling high-speed ride!" },
  { name: "Flata-Ferris Wheel", description: " A relaxing scenic ride!" },
  { name: "Flatburger bumper cars", description: "Fun crashing action!" }
];

/**
 * Function: selectThemeParkRide
 * Purpose: Acts as the main controller function
 * - Displays available rides
 * - Accepts user input
 * - Calls a nested function to generate feedback
 */
function selectThemeParkRide() {

  // Display available rides to guide the user
  console.log("Available rides:");
  themeParkRides.forEach(ride => console.log("- " + ride.name));

  /**
   * Variable: userChoice
   * Purpose: Stores the ride selected by the user
   * Input is taken from the terminal
   */
  const userChoice = prompt("Select a ride: ");

  /**
   * Nested Function: displayRideDetails
   * Purpose:
   * - Searches for the selected ride in the array
   * - Returns the appropriate message
   * - Uses outer variables (userChoice, themeParkRides)
   */
  function displayRideDetails() {

    /**
     * Variable: ride
     * Purpose: Finds the ride object that matches user input
     * Method: Array.find()
     */
    const ride = themeParkRides.find(
      r => r.name.toLowerCase().trim() === userChoice.toLowerCase().trim()
    );

    /**
     * Conditional Check:
     * If ride is NOT found (undefined),
     * return an error message
     */
    if (!ride) {
      return "Ride not found. Please select a valid ride.";
    }

    /**
     * If ride is found:
     * Access its description property and return it
     */
    return ` ${ride.description}`;
  }

  // Call the nested function and display the result
  console.log(displayRideDetails());
}

// Initial message shown when the program starts
console.log("Welcome to Flatironland!");

// Call the main function to run the program
selectThemeParkRide();
