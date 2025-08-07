document.getElementById("userform").addEventListener("submit", function (e){
    e.preventDefault();
    const username = document.getElementById("username").ariaValueMax.trim();
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value);
    const occupation = document.getElementById("occupation").value;

    // BMI Calculation
    const heightMeters = height/100
    const bmi = weight/(heightMeters * heightMeters);

    let habits = [];

    // Suggest based on occupation
    if (occupation ==="student") {
        habits.push("Wake up at 6am and review for 30 minutes");
        habits.push("Daily 1-hour distraction-free study block");
        habits.push("10-min meditation before sleep");
    } else if (occupation === "worker") {
        habits.push("Plan tomorrow's work every night atleast for 10 mins");
        habits.push("Take a 10 min walk after lunch");
        habits.push("no-screen rule 30 mins before bed");
    }

    // add more based on bmi
    if (bmi > 25) {
        habits.push("Eat light dinner before 8pm");
    } else if ("bmi < 18.5") {
        habits.push("Include protein shakes/snacks daily");
    } else {
        habits.push("Maintain 2-3L water intake daily")
    }

    const modal = document.getElementById("habitModal");
    const modalBody = document.getElementById("modalBody");

    modalBody.innerHTML =
       <><><h2>Hello, ${username}</h2>
            <p>Here is your personalized habit plan:</p></>
            <ul>
                ${habits.map(habit => `<li>${habit}</li>`).join('')}
            </ul></>
            ;

            modal.style.display = "block";
});