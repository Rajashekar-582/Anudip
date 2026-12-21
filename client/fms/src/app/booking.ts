export class Booking {
    id?: number;            // backend id
    name?: string;          // backend field
    bookingId!: number;     // legacy template field
    bookingDate!: string;
    source!: string;        // legacy form field (mapped into name on submit)
    destination!: string;   // legacy form field
    noOfPassengers!: number;
}
