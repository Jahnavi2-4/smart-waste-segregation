function checkWaste() {
  const type = document.getElementById("wasteType").value;
  const image = document.getElementById("wasteImage").files[0];
  const result = document.getElementById("result");

  if (!type || !image) {
    alert("Please select waste type and upload image");
    return;
  }

  let message = "";

  switch (type) {
    case "plastic":
      message = "Plastic Waste → Blue Dustbin. Eco Points +10 🌱";
      break;
    case "food":
      message = "Food Waste → Green Dustbin (Compost). Eco Points +10 🌱";
      break;
    case "paper":
      message = "Paper Waste → Blue Dustbin. Eco Points +10 🌱";
      break;
    case "ewaste":
      message = "E-Waste → Authorized E-Waste Center. Eco Points +10 🌱";
      break;
  }

  result.innerText = message;
}
