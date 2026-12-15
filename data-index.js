// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  aircraft: { n: "Aircraft and airliners", count: 1500, min: 1, person: 0, f: ["Maker"] },
  helicopter: { n: "Helicopters", count: 332, min: 1, person: 0, f: ["Maker"] },
  airport: { n: "Airports", count: 389, min: 30, person: 0, f: ["City", "Operator", "Passengers"] },
  train: { n: "Locomotives and trains", count: 1500, min: 1, person: 0, f: ["Maker"] },
  tram: { n: "Trams and trolleybuses", count: 600, min: 1, person: 0, f: ["Maker"] },
  metro: { n: "Metro and rapid transit systems", count: 212, min: 8, person: 0, f: ["City", "Operator", "Stations"] },
  railline: { n: "Famous railway lines", count: 81, min: 25, person: 0, f: ["Operator", "Length"] },
  ship: { n: "Ships and boats", count: 1500, min: 1, person: 0, f: ["Maker"] },
  submarine: { n: "Submarines", count: 500, min: 1, person: 0, f: ["Maker"] },
  bus: { n: "Buses and coaches", count: 600, min: 1, person: 0, f: ["Maker"] },
  truck: { n: "Trucks", count: 600, min: 1, person: 0, f: ["Maker"] },
  tractor: { n: "Tractors and farm machines", count: 280, min: 1, person: 0, f: ["Maker"] },
  construction: { n: "Construction machines", count: 58, min: 1, person: 0, f: ["Maker"] },
  emergency: { n: "Emergency vehicles", count: 36, min: 1, person: 0, f: ["Maker"] },
  special: { n: "Special vehicles", count: 264, min: 1, person: 0, f: ["Maker"] },
  bicycle: { n: "Bicycles", count: 102, min: 1, person: 0, f: ["Maker"] },
  military: { n: "Military vehicles and tanks", count: 800, min: 1, person: 0, f: ["Maker"] }
};
