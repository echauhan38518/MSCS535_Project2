// ------- XSS DEMO -------

// Vulnerable: directly injects user input
function vulnerableXSS() {
    var msg = document.getElementById('xssInput').value;
    document.getElementById('xssMessages').innerHTML += "<p>" + msg + "</p>";
}

// Safe: escapes input
function safeXSS() {
    var msg = document.getElementById('xssInput').value;
    var p = document.createElement('p');
    p.textContent = msg; // automatically escapes HTML
    document.getElementById('xssMessages').appendChild(p);
}

// ------- EVAL DEMO -------

// Vulnerable: directly evaluates user input
function vulnerableEval() {
    var input = document.getElementById('evalInput').value;
    try {
        var result = eval(input);
        document.getElementById('evalOutput').textContent = "Result: " + result;
    } catch (e) {
        document.getElementById('evalOutput').textContent = "Error: " + e.message;
    }
}

// Safe: only allows numbers and basic operators
function safeEval() {
    var input = document.getElementById('evalInput').value;
    try {
        if (/^[0-9+\-*/ ().]+$/.test(input)) {
            var result = Function('"use strict"; return (' + input + ')')();
            document.getElementById('evalOutput').textContent = "Result: " + result;
        } else {
            throw new Error("Invalid characters detected!");
        }
    } catch (e) {
        document.getElementById('evalOutput').textContent = "Error: " + e.message;
    }
}