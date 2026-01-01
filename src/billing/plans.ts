export interface Plan {
  id: "starter" | "team" | "enterprise";
  name: string;
  monthlyCentsPerSeat: number;
  minSeats: number;
}

export const PLANS: readonly Plan[] = [
  { id: "starter", name: "Starter", monthlyCentsPerSeat: 800, minSeats: 1 },
  { id: "team", name: "Team", monthlyCentsPerSeat: 1600, minSeats: 3 },
  { id: "enterprise", name: "Enterprise", monthlyCentsPerSeat: 3200, minSeats: 25 },
];

export const ANNUAL_DISCOUNT = 0.2;
