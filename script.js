const astronaut1={
    astronautName: "Armstrong",
    astronautAge: 39,
    isCommander: true
}
console.log(astronaut1);

let planet = "Moon";
let missionDuration = 20;

console.log("Astronaut age after 10 years =",astronaut1.astronautAge+10,"years");
console.log("Mission duration after 30 days =",missionDuration+30,"days");
console.log("Mission to:",planet);
console.log("Is",astronaut1.astronautName,"commander? -",astronaut1.isCommander)

astronaut1.isCommander = false;

console.log("And now?",astronaut1.isCommander);
console.log("Mission complette!");