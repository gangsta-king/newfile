// Загружаем список водителей из localStorage
let drivers = JSON.parse(localStorage.getItem('drivers')) || [];

// Находим элементы на странице
const driverTableBody = document.querySelector('#driverTableBody');
const totalDebtElement = document.querySelector('#totalDebt');
const driverForm = document.querySelector('#driverForm');

// Показываем таблицу водителей и общую сумму
function renderDriverTable() {
    driverTableBody.innerHTML = '';
    let totalDuty = 0;

    for (const driver of drivers) {
        totalDuty += Number(driver.duty) || 0;

        driverTableBody.innerHTML += `
            <tr>
                <td>${driver.name}</td>
                <td>${driver.vehicleNumber}</td>
                <td>${driver.duty}</td>
                <td><button id="changebtn" onclick="editDriver(${drivers.indexOf(driver)})">редактировать</button></td>
                <td><button id="deletebtn" onclick="deleteDriver(${drivers.indexOf(driver)})">удалить</button></td> 
            </tr>`;
    }

    totalDebtElement.textContent = totalDuty;
}

// Добавляем нового водителя
function addDriver(event) {
    event.preventDefault();

    const name = document.querySelector('#name').value.trim();
    const vehicleNumber = document.querySelector('#vehicleNumber').value.trim();
    const duty = parseFloat(document.querySelector('#duty').value) || 0;

    const newDriver = {
        name: name,
        vehicleNumber: vehicleNumber,
        duty: duty
    };

    drivers.push(newDriver);
    localStorage.setItem('drivers', JSON.stringify(drivers));

    renderDriverTable();
    driverForm.reset();
}

// Слушатель отправки формы
driverForm.addEventListener('submit', addDriver);
renderDriverTable();

function deleteDriver(index) {
    drivers.splice(index, 1);
    localStorage.setItem('drivers', JSON.stringify(drivers));
    renderDriverTable();
}

function editDriver(index) {
    const driver = drivers[index];
    const newName = prompt('Введите новое имя водителя:', driver.name);
    const newVehicleNumber = prompt('Введите новый номер транспортного средства:', driver.vehicleNumber);
    const newDuty = parseFloat(prompt('Введите новую сумму долга:', driver.duty)) || 0;

    driver.name = newName;
    driver.vehicleNumber = newVehicleNumber;
    driver.duty = newDuty;

    localStorage.setItem('drivers', JSON.stringify(drivers));
    renderDriverTable();
}