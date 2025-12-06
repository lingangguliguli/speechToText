const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const textOutput = document.getElementById("textOutput");

const SpeechRecognition = window.SpeechRecognition;

let rec = null;

if (SpeechRecognition) {
    rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';
    
    rec.onstart = function() {
        startBtn.disabled = true;
        stopBtn.disabled = false;
        textOutput.value = '';  
    };
    
    rec.onend = function() {
        startBtn.disabled = false;
        stopBtn.disabled = true; };
    
    rec.onerror = function(e) {
     alert('Error: ' + e.error);
        startBtn.disabled = false;
        stopBtn.disabled = true;
    };
    
    rec.onresult = function(e) {
        let text = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
            text += e.results[i][0].transcript;
        }
        textOutput.value = text;
    };
    
} 

startBtn.addEventListener('click', function() {
    if (rec) {
        rec.start();
    }
});

stopBtn.addEventListener('click', function() {
    if (rec) {
        rec.stop();
    }
});

