const ctx = document.getElementById('myChart').getContext('2d');
const ctx2 = document.getElementById('myChart2').getContext('2d');


function formatDate(fechaISO) {
    const fecha = new Date(fechaISO);


    const opcionesFecha = {
        weekday: "long",
        day: "numeric",
        month: "long"
    };
    let fechaFormateada = fecha.toLocaleDateString("es-ES", opcionesFecha);

    fechaFormateada = fechaFormateada.charAt(0).toUpperCase() + fechaFormateada.slice(1);

    const hora = fecha.getHours().toString().padStart(2, "0");
    const minutos = fecha.getMinutes().toString().padStart(2, "0");

    return `${fechaFormateada}, ${hora}:${minutos}`;
}

function formatShortDate(fechaISO) {
    const fecha = new Date(fechaISO);


    const opcionesFecha = {
        day: "numeric",
        month: "numeric"
    };
    let fechaFormateada = fecha.toLocaleDateString("es-ES", opcionesFecha);

    fechaFormateada = fechaFormateada.charAt(0).toUpperCase() + fechaFormateada.slice(1);

    const hora = fecha.getHours().toString().padStart(2, "0");
    const minutos = fecha.getMinutes().toString().padStart(2, "0");

    return `${hora}:${minutos}`;
}

function formatOnlyDate(fechaISO) {
    const fecha = new Date(fechaISO);


    const opcionesFecha = {
        weekday: "long",
        day: "numeric",
        month: "long"
    };
    let fechaFormateada = fecha.toLocaleDateString("es-ES", opcionesFecha);

    fechaFormateada = fechaFormateada.charAt(0).toUpperCase() + fechaFormateada.slice(1);

    return `${fechaFormateada}`;
}

const getWeather = async (lat, long) => {
    const response2 = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&hourly=temperature_2m`
    );
    const jsonResponse2 = await response2.json();

    console.log("Pronóstico:", jsonResponse2.hourly);

    const dates = jsonResponse2.hourly.time;
    const temps = jsonResponse2.hourly.temperature_2m;
    let formatedDates = [];

    dates.forEach((date) => {
        formatedDates.push(formatShortDate(date));
    });

    console.log(formatOnlyDate(formatedDates[0]));

    drawChart1(formatedDates.slice(0, 24), temps.slice(0, 24), formatOnlyDate(dates[0]));
    drawChart2(formatedDates.slice(24, 48), temps.slice(24, 48), formatOnlyDate(dates[24]));


}

const drawChart1 = (labels, data, title) => {
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Temperatura',
                data: data,
                borderWidth: 1,
                backgroundColor: 'rgba(75, 124, 192, 0.5)',  // color de relleno semitransparente
                borderColor: 'rgba(17, 35, 155, 1)',          // color borde más opaco
                borderRadius: 5,                               // bordes redondeados
                hoverBackgroundColor: 'rgba(75, 192, 192, 0.8)',
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: title
                }
            }
        }
    });
}

const drawChart2 = (labels, data, title) => {
    new Chart(ctx2, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Temperatura',
                data: data,
                borderWidth: 1,
                backgroundColor: 'rgba(75, 192, 192, 0.5)',  // color de relleno semitransparente
                borderColor: 'rgba(75, 192, 192, 1)',          // color borde más opaco
                borderRadius: 5,                               // bordes redondeados
                hoverBackgroundColor: 'rgba(75, 122, 192, 0.8)',  // color al pasar mouse
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }, plugins: {
                title: {
                    display: true,
                    text: title
                }
            }

        }
    });
}




getWeather(38.3775747, -0.7844233);



