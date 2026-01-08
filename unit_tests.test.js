import test from "node:test";
import assert from "node:assert/strict";
import StudentPassenger from "./classes/student_passenger_class.js";
import Airport from "./classes/airport_class.js";

const airport1 = new Airport();
const student1 = new StudentPassenger("Moti", 123456789, 10, "Kodkod");
student1.buyTicket(airport1["allFlights"][0]);

test("is not enough money return false", ()=>{
    assert.strictEqual(student1.buyTicket(airport1["allFlights"][0]), false)
});
test("is the ticket owner matches", assert.deepStrictEqual(airport1.allFlights[0]), "Moti");