let provider, signer, contract;

const contractAddress = "0xA8d9Da06f1D317EE1A0D371c463a52A86D6dc73c";

const contractABI = [
  {
    "inputs": [
      { "internalType": "string", "name": "_id", "type": "string" },
      { "internalType": "string", "name": "_name", "type": "string" },
      { "internalType": "string", "name": "_disease", "type": "string" },
      { "internalType": "string", "name": "_admissionDate", "type": "string" },
      { "internalType": "string", "name": "_doctor", "type": "string" }
    ],
    "name": "addPatient",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_id", "type": "string" }
    ],
    "name": "dischargePatient",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [],
    "name": "admin",
    "outputs": [
      { "internalType": "address", "name": "", "type": "address" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_id", "type": "string" }
    ],
    "name": "getPatient",
    "outputs": [
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "bool", "name": "", "type": "bool" },
      { "internalType": "bool", "name": "", "type": "bool" }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

async function connectWallet() {
  try {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    await window.ethereum.request({ method: "eth_requestAccounts" });

    provider = new ethers.providers.Web3Provider(window.ethereum);
    signer = provider.getSigner();
    contract = new ethers.Contract(contractAddress, contractABI, signer);

    const address = await signer.getAddress();

    document.getElementById("wallet").innerText =
      "Connected: " + address;

  } catch (err) {
    console.error(err);
    alert("Wallet connection failed");
  }
}

async function addPatient() {
  try {
    if (!contract) {
      alert("Connect MetaMask first");
      return;
    }

    const id = document.getElementById("pid").value.trim();
    const name = document.getElementById("pname").value.trim();
    const disease = document.getElementById("disease").value.trim();
    const date = document.getElementById("date").value.trim();
    const doctor = document.getElementById("doctor").value.trim();

    if (!id || !name || !disease || !date || !doctor) {
      alert("Fill all fields");
      return;
    }

    const tx = await contract.addPatient(id, name, disease, date, doctor);

    alert("Confirm transaction in MetaMask");

    await tx.wait();

    alert("Patient Added Successfully");

  } catch (err) {
    console.error(err);
    alert(err.reason || err.message);
  }
}

async function discharge() {
  try {
    if (!contract) {
      alert("Connect MetaMask first");
      return;
    }

    const id = document.getElementById("did").value.trim();

    if (!id) {
      alert("Enter Patient ID");
      return;
    }

    const tx = await contract.dischargePatient(id);

    alert("Confirm transaction in MetaMask");

    await tx.wait();

    alert("Patient Discharged");

  } catch (err) {
    console.error(err);
    alert(err.reason || err.message);
  }
}

async function verify() {
  try {
    if (!contract) {
      alert("Connect MetaMask first");
      return;
    }

    const id = document.getElementById("vid").value.trim();

    if (!id) {
      alert("Enter Patient ID");
      return;
    }

    const data = await contract.getPatient(id);

    if (!data[4]) {
      document.getElementById("result").innerText = "Not Found";
      return;
    }

    const status = data[5] ? "Discharged" : "Admitted";

    document.getElementById("result").innerHTML = `
      <b>Name:</b> ${data[0]} <br>
      <b>Disease:</b> ${data[1]} <br>
      <b>Date:</b> ${data[2]} <br>
      <b>Doctor:</b> ${data[3]} <br>
      <b>Status:</b> ${status}
    `;

  } catch (err) {
    console.error(err);
    alert("Verification failed");
  }
}

// attach button safely
window.onload = function () {
  document.getElementById("connectBtn")
    .addEventListener("click", connectWallet);
};