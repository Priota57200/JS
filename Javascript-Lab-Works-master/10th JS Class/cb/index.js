
// 1. Alerts, Prompts, Confirms
function showAlert() {
  alert("This is an alert!");
}
function showPrompt() {
  let name = prompt("Enter your name:");
  if (name) alert("Hello, " + name + "!");
}
function showConfirm() {
  let confirmAction = confirm("Are you sure?");
  alert(confirmAction ? "Confirmed!" : "Cancelled!");
}

// 2. Event Listener
document.getElementById("eventBtn").addEventListener("click", () => {
  document.getElementById("eventOutput").innerText = "Event Triggered!";
});

// 3. Array Example
function arrayOperations() {
  const arr = [10, 20, 5, 40];
  arr.push(100);
  arr.pop();
  const filtered = arr.filter(n => n > 10);
  console.log("Array:", arr);
  console.log("Filtered:", filtered);
}

// 4. Object Example
function objectExample() {
  const person = {
    name: "Mona",
    age: 22,
    greet() {
      return "Hi, I'm " + this.name;
    }
  };
  alert(person.greet());
}

// 5. Type Checking
function typeCheck() {
  const x = "123";
  const y = Number(x);
  console.log(typeof x, typeof y);
  console.log(isNaN(x), isNaN("abc"));
}

// 6. String and Number Methods
function stringAndNumberMethods() {
  let str = "JavaScript";
  let num = 123.456;
  console.log(str.toUpperCase());
  console.log(str.slice(0, 4));
  console.log(num.toFixed(2));
}

// 7. Write to HTML
function writeOutput() {
  document.getElementById("outputPara").innerText = "Text updated from JS";
}

// 8. querySelector Example
function changeUsingQuery() {
  const p = document.querySelector(".para");
  p.innerText = "Changed with querySelector!";
  p.style.color = "green";
}

// 9. Slider Input Event
const slider = document.getElementById("volume");
const volumeDisplay = document.getElementById("volumeValue");
slider.addEventListener("input", () => {
  volumeDisplay.innerText = slider.value;
});

// 10. Image Slider
let imageIndex = 0;
const images = [
  "images/img1.jpg",
  "images/img2.jpg",
  "images/img3.jpg",
  "images/img4.jpg"
];
const sliderImg = document.getElementById("sliderImage");
function showImage(index) {
  sliderImg.src = images[index];
}
function nextImage() {
  imageIndex = (imageIndex + 1) % images.length;
  showImage(imageIndex);
}
function prevImage() {
  imageIndex = (imageIndex - 1 + images.length) % images.length;
  showImage(imageIndex);
}
setInterval(() => nextImage(), 4000); // Auto slide every 4 seconds
