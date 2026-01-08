import StudentPassenger from "./classes/student_passenger_class.js";
import RegularPassenger from "./classes/regular_passenger_class.js";
import Airport from "./classes/airport_class.js";


const airport1 = new Airport();
const studentPassenger1 = new StudentPassenger("Moti", 123456789, 1000, "Kodkod")
studentPassenger1.buyTicket(airport1["allFlights"][0]);
const regularPassenger1 = new RegularPassenger("Ari", 123456789, 1000, "analiza" , true);
regularPassenger1.buyTicket(airport1["allFlights"][0]);