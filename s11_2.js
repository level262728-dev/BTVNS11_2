// 1. Dùng prompt() để hỏi người dùng và lưu vào biến answer
let answer = prompt("What is the “official” name of JavaScript?");

// 2. Kiểm tra điều kiện bằng if...else
if (answer === "ECMAScript") {
    // Nếu trả lời đúng là ECMAScript
    alert("Right!");
} else {
    // Nếu trả lời sai hoặc nhập bất kỳ chữ nào khác
    alert("Didn’t know? ECMAScript!");
}