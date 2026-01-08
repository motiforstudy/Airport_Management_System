import input from "analiza-sync";
import Ticket from "./ticket_class.js";
import VipTicket from "./vip_ticket_class.js";

export default class RegularPassenger{
    #idNumber
    #amountOfMoney
    constructor(name, idNumber, amountOfMoney, workplace, knowsAnAirportEmployee){
        this.name = name;
        this.#idNumber = idNumber;
        this.#amountOfMoney = amountOfMoney;
        this.workplace = workplace;
        this.knowsAnAirportEmployee = knowsAnAirportEmployee;
    };
    buyTicket(Flight){
        let ticketPrice;
        let discount;
        console.log("is you want regular ticket press r:");
        console.log("if you want VIP ticket press v:");
        let chooseWitchTicketToBuy = input("please choose witch ticket do you want to buy: ")
        while ((chooseWitchTicketToBuy !== "r") && (chooseWitchTicketToBuy !== "v")){
            console.log("please enter good leter: ");
            console.log("is you want regular ticket press r:");
            console.log("if you want VIP ticket press v:");
            chooseWitchTicketToBuy = input("please choose witch ticket do you want to buy: ")
        }
        if (this.knowsAnAirportEmployee){
            if (chooseWitchTicketToBuy === "r"){
                discount = Flight["regularTicketPrice"] / 10 * 2;
                ticketPrice = Flight["regularTicketPrice"] - discount;
            } else {
                discount = Flight["vipTicketPrice"] / 10;
                discount = discount * 1.5
                ticketPrice = Flight["vipTicketPrice"] - discount;             
            }
        }
        if (ticketPrice > this.#amountOfMoney){
            console.log("you didn't have enoufh money to buy this ticket:");
            return false;
        } else {
            let ticket;
            if (chooseWitchTicketToBuy === "r"){
                ticket = new Ticket(ticketPrice, this.name)
            } else {
                ticket = new VipTicket(ticketPrice, this.name)
            }
            Flight["ticketsList"].push(ticket);
            this.#amountOfMoney -= ticketPrice;
            console.log("you buy a ticket");
            return true
        }
    }
};