export default class Flight{
    constructor(flightName, airline, flightNumber, maximumNumberOfPassengers, regularTicketPrice, vipTicketPrice){
        this.flightName = flightName;
        this.airline = airline;
        this.flightNumber = flightNumber;
        this.maximumNumberOfPassengers = maximumNumberOfPassengers;
        this.regularTicketPrice = regularTicketPrice;
        this.vipTicketPrice = vipTicketPrice;
        this.ticketsList = [];
        //     if (this.ticketsList.length >= maximumNumberOfPassengers){
        //         throw new Error("there is no free tickets left: ")
        //     } else {
        //         this.ticketsList = []
        //     }
        // }
    };
}