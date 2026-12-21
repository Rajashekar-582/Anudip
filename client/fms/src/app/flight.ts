export class Flight {
    id?: number;            // backend id
    flightName?: string;    // backend field
    flightNo!: number;      // legacy template field
    carrierName!: string;   // legacy template field
    flightModel!: string;   // legacy template field
    seatCapacity!: number;
}
