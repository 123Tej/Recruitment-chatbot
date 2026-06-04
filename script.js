const chatBox = document.getElementById("chatBox");

let step = 0;

let candidate = {
    name: "",
    email: "",
    role: "",
    experience: "",
    skills: ""
};

function addMessage(text, sender) {
    const message = document.createElement("div");

    message.classList.add("message");
    message.classList.add(sender);

    message.innerText = text;

    chatBox.appendChild(message);

    chatBox.scrollTop = chatBox.scrollHeight;
}

window.onload = function () {

    addMessage(
        "Hello! Welcome to our Recruitment Assistant.",
        "bot"
    );

    addMessage(
        "What is your full name?",
        "bot"
    );
};

function sendMessage() {

    const input = document.getElementById("userInput");
    const text = input.value.trim();

    if (text === "") {
        return;
    }

    addMessage(text, "user");

    if (step === 0) {

        candidate.name = text;

        addMessage(
            "Please enter your email address.",
            "bot"
        );

        step++;
    }

    else if (step === 1) {

        candidate.email = text;

        addMessage(
            "Which role are you applying for?\n\n1. Python Developer\n2. SQL DBA\n3. Web Developer\n4. QA Tester",
            "bot"
        );

        step++;
    }

    else if (step === 2) {

        candidate.role = text;

        addMessage(
            "How many years of experience do you have?",
            "bot"
        );

        step++;
    }

    else if (step === 3) {

        candidate.experience = text;

        addMessage(
            "What are your key skills?",
            "bot"
        );

        step++;
    }

    else if (step === 4) {

        candidate.skills = text;

        let score = 0;

        if (parseInt(candidate.experience) >= 2) {
            score += 40;
        }

        if (candidate.skills.length > 10) {
            score += 60;
        }

        localStorage.setItem(
            candidate.email,
            JSON.stringify(candidate)
        );

        addMessage(
`Application Submitted

Name: ${candidate.name}

Email: ${candidate.email}

Role: ${candidate.role}

Experience: ${candidate.experience}

Skills: ${candidate.skills}

Candidate Score: ${score}/100

Thank you for applying!`,
            "bot"
        );

        step++;
    }

    else {

        addMessage(
            "Your application has already been submitted.",
            "bot"
        );
    }

    input.value = "";
}

document
    .getElementById("userInput")
    .addEventListener("keypress", function (event) {

        if (event.key === "Enter") {
            sendMessage();
        }
    });