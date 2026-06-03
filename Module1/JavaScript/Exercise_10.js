const events = [
    {
        name: "Music Fest",
        date: "2026-06-10"
    }
];

function showEvent(event = "Unknown") {
    console.log(event);
}

const { name, date } = events[0];

console.log(name);
console.log(date);

const clonedEvents = [...events];

console.log(clonedEvents);