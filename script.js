const textBox = document.getElementById("textBox");
const charCount = document.getElementById("charCount");
const keys = document.querySelectorAll(".key");

let isShift = false;
let isCaps = false;

// Update character count
function updateCount() {
    if (charCount) {
        charCount.textContent = textBox.value.length;
    }
}

// Insert text at cursor position
function insertText(value) {
    textBox.focus();

    const start = textBox.selectionStart;
    const end = textBox.selectionEnd;

    textBox.setRangeText(value, start, end, "end");
    updateCount();
}

// Handle special keys
function handleAction(action) {
    textBox.focus();

    const start = textBox.selectionStart;
    const end = textBox.selectionEnd;

    switch (action) {
        case "backspace":
            if (start === end && start > 0) {
                textBox.setRangeText("", start - 1, end, "end");
            } else {
                textBox.setRangeText("", start, end, "end");
            }
            break;

        case "enter":
            insertText("\n");
            break;

        case "space":
            insertText(" ");
            break;

        case "tab":
            insertText("    ");
            break;

        case "caps":
            isCaps = !isCaps;
            break;

        case "shift":
            isShift = !isShift;
            break;

        case "clear":
            textBox.value = "";
            break;

        case "copy":
            navigator.clipboard.writeText(textBox.value)
                .then(() => alert("Text copied!"))
                .catch(() => alert("Unable to copy text."));
            break;
    }

    updateCount();
}

// Handle normal character keys
function typeCharacter(key) {
    let value = key;

    if (isCaps || isShift) {
        value = key.toUpperCase();
    } else {
        value = key.toLowerCase();
    }

    const symbols = {
        "1": "!",
        "2": "@",
        "3": "#",
        "4": "$",
        "5": "%",
        "6": "^",
        "7": "&",
        "8": "*",
        "9": "(",
        "0": ")",
        "-": "_",
        "=": "+",
        "[": "{",
        "]": "}",
        ";": ":",
        "'": '"',
        ",": "<",
        ".": ">",
        "/": "?",
        "\\": "|",
        "`": "~"
    };

    if (isShift && symbols[key]) {
        value = symbols[key];
    }

    insertText(value);

    // Shift works for one character
    if (isShift) {
        isShift = false;
    }
}

// Keep cursor active when clicking keys
keys.forEach(key => {
    key.addEventListener("pointerdown", function(event) {
        event.preventDefault();
    });

    key.addEventListener("click", function() {
        const action = this.dataset.action;
        const value = this.dataset.key;

        if (action) {
            handleAction(action);
        } else if (value) {
            typeCharacter(value);
        }
    });
});

// Update count when typing with physical keyboard
textBox.addEventListener("input", updateCount);

updateCount();
