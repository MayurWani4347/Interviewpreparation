let selectedQuestions = [];
let score = 0;

const type = localStorage.getItem("testType");

if(type === "aptitude"){
    selectedQuestions = aptitudeQuestions;
}
else if(type === "technical"){
    selectedQuestions = technicalQuestions;
}
else{
    selectedQuestions = hrQuestions;
}

selectedQuestions = selectedQuestions.sort(() => 0.5 - Math.random()).slice(0,20);

const container = document.getElementById("questions");

selectedQuestions.forEach((q,index)=>{
    const div = document.createElement("div");
    div.classList.add("question-box");

    div.innerHTML = `
        <h3>${index+1}. ${q.question}</h3>
        ${q.options.map(option =>
            `<label>
                <input type="radio" name="q${index}" value="${option}">
                ${option}
            </label><br>`
        ).join("")}
    `;

    container.appendChild(div);
});

// function submitTest(){
//     selectedQuestions.forEach((q,index)=>{
//         const answer = document.querySelector(`input[name="q${index}"]:checked`);
//         if(answer && answer.value === q.answer){
//             score++;
//         }
//     });

//     localStorage.setItem("score", score);
//     localStorage.setItem("total", selectedQuestions.length);
//     window.location.href = "result.html";
// }

// function submitTest(){

//     let score = 0;
//     let results = [];

//     selectedQuestions.forEach((q,index)=>{

//         const answer = document.querySelector(`input[name="q${index}"]:checked`);
//         let selected = answer ? answer.value : null;

//         if(selected === q.answer){
//             score++;
//         }

//         results.push({
//             question: q.question,
//             selected: selected,
//             correct: q.answer,
//             isCorrect: selected === q.answer
//         });

//     });

//     localStorage.setItem("results", JSON.stringify(results));
//     localStorage.setItem("score", score);
//     localStorage.setItem("total", selectedQuestions.length);

//     window.location.href = "result.html";
// }



function submitTest(){

    clearInterval(timerInterval); // stop timer

    let score = 0;
    let results = [];

    selectedQuestions.forEach((q,index)=>{

        const answer = document.querySelector(`input[name="q${index}"]:checked`);
        let selected = answer ? answer.value : null;

        if(selected === q.answer){
            score++;
        }

        results.push({
            question: q.question,
            selected: selected,
            correct: q.answer,
            isCorrect: selected === q.answer
        });

    });

    localStorage.setItem("results", JSON.stringify(results));
    localStorage.setItem("score", score);
    localStorage.setItem("total", selectedQuestions.length);

    window.location.href = "result.html";
}



let totalTime = 20 * 60; // 20 minutes in seconds
let timerInterval;

function startTimer() {

    const timerDisplay = document.getElementById("timer");

    timerInterval = setInterval(function () {

        let minutes = Math.floor(totalTime / 60);
        let seconds = totalTime % 60;

        // format 2 digit
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        timerDisplay.innerText = minutes + ":" + seconds;

        totalTime--;

        if (totalTime < 0) {
            clearInterval(timerInterval);
            alert("⏳ Time is up! Test auto submitted.");
            submitTest();
        }

    }, 1000);
}



startTimer();
