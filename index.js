

const heartCounterOne = document.getElementById('heartPlus')

const copyCounterOne = document.getElementById('coinCount')

const coinCounterOne = document.getElementById('copyCount')

const historyList = document.getElementById('historyList')

const clearHistoryBtn = document.getElementById('clearHistory')


let heartPlus = parseInt(heartCounterOne.textContent) || 0;
let coinCount = parseInt(copyCounterOne.textContent) || 0;
let copyCount = parseInt(coinCounterOne.textContent) || 0;


function updateNavbar() {
    heartCounterOne.textContent = heartPlus;
    copyCounterOne.textContent = coinCount;
    coinCounterOne.textContent = copyCount + " Copy";
}


function addHistory(serviceName, number) {

    if (historyList.firstElementChild && historyList.firstElementChild.tagName === "P") {
        historyList.innerHTML = "";
    }

    const now = new Date().toLocaleTimeString();
    const div = document.createElement("div");
    div.className = "flex justify-between items-center border-b pb-2";
    div.innerHTML = `<div>
            <p class="font-semibold">${serviceName}</p>
            <p class="text-sm text-gray-500">${number}</p>
        </div>
        <span class="text-xs text-gray-400">${now}</span>`;
    historyList.prepend(div);
}



clearHistoryBtn.addEventListener('click', () =>{
    historyList.innerHTML = `<p class='text-gray-500'>No history yet`
})


for (let i = 1; i <= 9; i++) {
    const heartBtn = document.getElementById("heartBtn" + i);
    const copyBtn = document.getElementById("copyBtn" + i);
    const callBtn = document.getElementById("callBtn" + i);
    const numberEl = document.getElementById("number" + i);
    const serviceNameEl = document.getElementById("number" + i).previousElementSibling.previousElementSibling;


    if (!heartBtn || !copyBtn || !callBtn || !numberEl) continue;


    heartBtn.addEventListener("click", () => {
        heartPlus++;
        updateNavbar();
        const icon = heartBtn.querySelector("i");
        if (icon) {
            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");
            icon.style.color = "red";
        }
    });



    copyBtn.addEventListener("click", () => {

        const num = numberEl.textContent.trim();

        const tempInput = document.createElement("input");
        tempInput.value = num;
        document.body.appendChild(tempInput);


        tempInput.select();
        tempInput.setSelectionRange(0, 99999);


        document.execCommand("copy");

        document.body.removeChild(tempInput);


        alert(`${num} copied to clipboard`);

        copyCount++;
        updateNavbar();
    });


    callBtn.addEventListener("click", () => {
        const num = numberEl.textContent.trim();
        const serviceName = serviceNameEl.textContent.trim();

        if (coinCount < 20) {
            alert("Not enough coins! Need at least 20.");
            return;
        }

        alert(`Calling ${serviceName} at ${num}`);
        coinCount -= 20;
        updateNavbar();
        addHistory(serviceName, num);
    });
}

updateNavbar();