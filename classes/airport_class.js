import Flight from "./flight_class.js"

export default class Airport{
    constructor(){
        this.allFlights = [new Flight("AL-136", "EL_AL", 123, 220, 300, 600), new Flight("AR-999", "Arkia", 222, 220, 300, 660), new Flight("IS-136", "Israir", 333, 220, 300, 660)]
    }
}