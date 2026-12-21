import { Flight } from "./flight";
import { Schedule } from "./schedule";

export class ScheduledFlight {
    id?: number;                  // backend id
    scheduleFlightId!: number;    // legacy template field
    flight!: Flight;
    availableSeats!: number;
    schedule!: Schedule;
}
