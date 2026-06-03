const events = [
    { name: "Music Fest", seats: 20, upcoming: true },
    { name: "Dance Show", seats: 0, upcoming: true },
    { name: "Old Event", seats: 10, upcoming: false }
];

events.forEach(event => {
    if (event.upcoming && event.seats > 0) {
        console.log(event.name);
    }
});

function register(event) {
    try {
        if (event.seats <= 0) {
            throw "No seats available";
        }
        event.seats--;
        console.log("Registered");
    } catch (error) {
        console.log(error);
    }
}

register(events[0]);
register(events[1]);