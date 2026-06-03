const events = [];

function addEvent(name, category) {
    events.push({ name, category });
}

function registerUser(eventName) {
    console.log(`Registered for ${eventName}`);
}

function filterEventsByCategory(category, callback) {
    callback(events.filter(e => e.category === category));
}

function registrationCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const countMusic = registrationCounter();

addEvent("Music Fest", "Music");
addEvent("Workshop", "Education");

console.log(countMusic());
console.log(countMusic());

filterEventsByCategory("Music", result => console.log(result));