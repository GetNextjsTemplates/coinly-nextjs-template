import { PEOPLE } from "@/components/CommonComponents/People/data"

export const TESTIMONIALS = [
  {
    day: 1,
    moment: "Payday",
    person: PEOPLE.jessica,
    role: "Product designer, Austin",
    quote:
      "Ten percent of my paycheck moves to savings before I even open the app. I stopped thinking about it and my Japan fund just keeps growing.",
    note: { title: "Payday rule ran", detail: "+$420 to Trip to Japan" },
  },
  {
    day: 5,
    moment: "Rent day",
    person: PEOPLE.davis,
    role: "Nurse, Chicago",
    quote:
      "Rent, power and my phone bill all go out on autopay now. Coinly pings me two days ahead so there is never a surprise on the 5th.",
    note: { title: "Rent paid on time", detail: "$1,850 to Parkside Homes" },
  },
  {
    day: 16,
    moment: "Mid month",
    person: PEOPLE.emily,
    role: "Teacher, Denver",
    quote:
      "The mid month check in is my favorite part. It told me dining was running hot, so I cooked more and still had room for a concert.",
    note: { title: "Dining at 80%", detail: "$96 left until Nov 30" },
  },
  {
    day: 28,
    moment: "Month end",
    person: PEOPLE.tom,
    role: "Engineer, Seattle",
    quote:
      "Splitting the cabin weekend with six friends took one request. Everyone paid inside an hour and nobody had to chase anyone.",
    note: { title: "Cabin trip settled", detail: "6 of 6 friends paid" },
  },
];
