let cars = [];

function addCar() {
  const name = document.getElementById("name").value;
  const buy = Number(document.getElementById("buy").value);
  const sell = Number(document.getElementById("sell").value);
  const spot = document.getElementById("spot").value;
  const estetica = document.getElementById("estetica").checked;
  const tuning = document.getElementById("tuning").checked;

  const car = {
    name,
    buy,
    sell,
    spot,
    estetica,
    tuning
  };

  cars.push(car);
  render();
}

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  let totalProfit = 0;

  cars.forEach((car) => {
    totalProfit += (car.sell - car.buy);

    list.innerHTML += `
      <div class="car">
        <h3>${car.name}</h3>
        <p>Compra: R$ ${car.buy}</p>
        <p>Venda: R$ ${car.sell}</p>
        <p>Vaga: ${car.spot}</p>
        <p>Estética: ${car.estetica ? "Sim" : "Não"}</p>
        <p>Tuning: ${car.tuning ? "Sim" : "Não"}</p>
      </div>
    `;
  });

  document.getElementById("totalCars").innerText = cars.length;
  document.getElementById("totalProfit").innerText = "R$ " + totalProfit;
}
