// Price Data
const pricePerKg = {
  Metal: { price: 45, range: "₹35–₹60/kg" ,image: "images/metal.png"},
  Paper: { price: 10, range: "₹7–₹15/kg" ,image:"images/paper.png"},
  Plastic: { price: 12, range: "₹8–₹20/kg" , image: "images/plastic.png"},
  "E-waste": { price: 80, range: "₹60–₹120/kg", image:"images/E-waste.png"},
  Glass: { price: 4, range: "₹2–₹8/kg" , image: "images/Glass.png"},
  Textile: { price: 6, range: "₹4–₹12/kg" ,image:"images/Textile.png"},
  Wood: {price: 20,range: "₹18–₹25/kg",image: "images/Wood.png"},
  Cardboard: {price: 12,range: "₹10–₹18/kg",image: "images/Cardboard.png"}

};

// Sample Listings
const sampleListings = [
  {
    id: 1,
    title: "copper wire",
    type: "Metal",
    city: "Mumbai",
    kg: 25,
    pricePerKg: 60
  },
  {
    id: 2,
    title: "Old newspapers",
    type: "Paper",
    city: "Delhi",
    kg: 30,
    pricePerKg: 12
  },
  {
    id: 3,
    title: "PET bottles crushed",
    type: "Plastic",
    city: "Pune",
    kg: 40,
    pricePerKg: 15
  },
  {
    id: 4,
    title: "Laptop motherboards",
    type: "E-waste",
    city: "Bengaluru",
    kg: 12,
    pricePerKg: 100
  },
  {
    id: 5,
    title: "Glass jars (assorted)",
    type: "Glass",
    city: "Jaipur",
    kg: 18,
    pricePerKg: 5
  },
  {
    id: 6,
    title: "Cotton cloth cuttings",
    type: "Textile",
    city: "Kolkata",
    kg: 20,
    pricePerKg: 8
  },
  {
    id: 7,
    title: "aluminium wire",
    type: "Metal",
    city: "Delhi",
    kg: 22,
    pricePerKg: 210
  },
  {
    id: 8,
    title: "Mixed copper wire",
    type: "Metal",
    city: "pune",
    kg: 25,
    pricePerKg: 60
  },
  {
    id: 9,
    title: "copper wire",
    type: "Metal",
    city: "chennai",
    kg: 25,
    pricePerKg: 61
  },
  {
    id: 10,
    title: "copper wire",
    type: "Metal",
    city: "meerut",
    kg: 30,
    pricePerKg: 60
  },
  {
    id: 11,
    title: "copper wire",
    type: "Metal",
    city: "Hyderabad",
    kg: 35,
    pricePerKg: 60
  },
  {
    id: 12,
    title: "iron rod",
    type: "Metal",
    city: "jaipur",
    kg: 25,
    pricePerKg: 40
  },
  {
    id: 13,
    title: "iron nails and screws",
    type: "Metal",
    city: "surat",
    kg: 25,
    pricePerKg: 60
  },
  {
    id: 14,
    title: "steel utensils",
    type: "Metal",
    city: "kolkata",
    kg: 25,
    pricePerKg: 60
  },
  {
    id: 15,
    title: "AC cardboard box",
    type: "Cardboard",
    city: "Udaipur",
    kg: 3,
    pricePerKg: 30
  },
  {
    id: 16,
    title: "Refrigerator cardboard box",
    type: "Cardboard",
    city: "lucknow",
    kg: 5,
    pricePerKg: 30
  },
  {
    id: 17,
    title: "washing machine cardboard box",
    type: "Cardboard",
    city: "bangalore",
    kg: 3,
    pricePerKg: 30
  },
  {
    id: 18,
    title: "aluminium sheets",
    type: "Metal",
    city: "bangalore",
    kg: 10,
    pricePerKg: 215
  },
  {
    id: 19,
    title: "aluminium",
    type: "Metal",
    city: "Noida",
    kg: 25,
    pricePerKg: 210
  },
  {
    id: 20,
    title: "Old times now newspapers",
    type: "Paper",
    city: "KOlkata",
    kg: 13,
    pricePerKg: 11
  },
  {
    id: 21,
    title: "Old newspapers",
    type: "Paper",
    city: "pune",
    kg: 20,
    pricePerKg: 12
  },
  {
    id: 22,
    title: "Old Danik jagran newspapers",
    type: "Paper",
    city: "Sahibabad",
    kg: 15,
    pricePerKg: 13
  },
  {
    id: 23,
    title: "Old english newspapers",
    type: "Paper",
    city: "Gurugram",
    kg: 20,
    pricePerKg: 11
  },
  {
    id: 24,
    title: "Old hindustan times newspapers",
    type: "Paper",
    city: "Chandigarh",
    kg: 25,
    pricePerKg: 10
  },
  {
    id: 25,
    title: "plastic water bottles",
    type: "Plastic",
    city: "new Delhi",
    kg: 30,
    pricePerKg: 15
  },
  {
    id: 26,
    title: "plastic toys",
    type: "Plastic",
    city: "jaipur",
    kg: 9,
    pricePerKg: 15
  },
  {
    id: 27,
    title: "bisleri water bottles",
    type: "Plastic",
    city: "bangalore",
    kg: 10,
    pricePerKg: 15
  },
  {
    id: 28,
    title: "old wooden dining table ",
    type: "Wood",
    city: "Mumbai",
    kg: 20,
    pricePerKg: 25
  },
  {
    id: 29,
    title: "old wooden door ",
    type: "Wood",
    city: "Panji",
    kg: 25,
    pricePerKg: 25
  },
  {
    id: 30,
    title: "old Cotton cloth",
    type: "Textile",
    city: "Surat",
    kg: 40,
    pricePerKg: 10
  },
];

// DIY Ideas
const diyIdeas = [
  {
    title: "Plastic bottle planter",
    materials: "Plastic",
    steps: "Cut, paint, hang with rope.",
    difficulty: "Easy",
    image:"images/planter.png"
  },
  {
    title: "Newspaper seed pots",
    materials: "Paper",
    steps: "Fold into cups, fill with soil.",
    difficulty: "Easy",
    image:"images/nwspot.png"
  },
  {
    title: "Circuit art panel",
    materials: "E-waste",
    steps: "Arrange PCB pieces as mosaic.",
    difficulty: "Medium",
    image:"images/circuit.png"
  },
  {
    title: "Glass lantern",
    materials: "Glass",
    steps: "Clean jar, add LED, wire handle.",
    difficulty: "Easy",
    image:"images/lantern.png"
  },
  {
    title: "Rag rug",
    materials: "Textile",
    steps: "Braid strips, stitch into spiral.",
    difficulty: "Medium",
    image:"images/rag.png"
  },
  {
    title: "Metal can pencil holder",
    materials: "Metal",
    steps: "Deburr edge, paint, felt base.",
    difficulty: "Easy",
    image:"images/penholder.png"
  }
];
