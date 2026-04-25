function task1() {
  let dollars = [100, 150, 200, 250, 300, 350];
  let soms = [];

  for (let i = 0; i < dollars.length; i++) {
    soms.push(dollars[i] * 90);
  }

  document.getElementById("out1").innerText = soms;
}

function task2() {
  let numbers = [2, 4, 9, 14, 25, 17, 6];
  let squares = [];

  for (let i = 0; i < numbers.length; i++) {
    squares.push(numbers[i] * numbers[i]);
  }

  document.getElementById("out2").innerText = squares;
}

function task3() {
  let grades = [5,4,3,4,5,3,4,3,4,5,5];
  let result = [];

  for (let i = 0; i < grades.length; i++) {
    if (grades[i] === 5) {
      result.push("A");
    } else if (grades[i] === 4) {
      result.push("B");
    } else if (grades[i] === 3) {
      result.push("C");
    }
  }

  document.getElementById("out3").innerText = result;
}

function task4() {
  let cards = [
    "9128 4567 2301 5984",
    "9356 8821 4407 3219",
    "4789 2103 5568 7721",
    "9821 3345 6227 9032"
  ];

  let result = [];
  for (let i = 0; i < cards.length; i++) {
    if (cards[i][0] === "9") {
      result.push(cards[i]);
    } else {
      result.push(cards[i]);
    }
  }

  document.getElementById("out4").innerText = result;
}

function task5() {
  let phones = [
    "0700 123 456",
    "0770 234 567",
    "0550 345 678",
    "0551 456 789",
    "0555 567 890"
  ];

  let result = [];

  for (let i = 0; i < phones.length; i++) {
    if (phones[i].slice(0, 4) === "0550") {
      result.push(phones[i]);
    }
  }

  document.getElementById("out5").innerText = result;
}

function task6() {
  let plates = [
    "01 KG 123 ABC",
    "02 KG 456 DEF",
    "03 KG 789 GHI",
    "01 KG 321 JKL",
    "05 KG 654 MNO"
  ];

  let result = [];

  for (let i = 0; i < plates.length; i++) {
    if (plates[i].slice(0, 2) === "01") {
      result.push(plates[i]);
    }
  }

  document.getElementById("out6").innerText = result;
}