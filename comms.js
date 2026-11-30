message = "Yes... Yes... Give me your money... ";
function step() {
message = message.substr(1) + message.substr(0,1);
document.title = message.substr(0,15);
}

