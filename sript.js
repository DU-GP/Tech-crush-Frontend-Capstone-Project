/*--- Revenue Trend Chart Starts Here ---*/

const revenueChart = document.getElementById("revenueChart");

new Chart(revenueChart, {

    type: "line",

    data: {

        labels: [

            "Jul 22",

            "Jul 29",

            "Aug 5",

            "Aug 12",

            "Aug 19"

        ],

        datasets: [

            {

                label: "Revenue",

                data: [

                    450000,

                    900000,

                    700000,

                    1200000,

                    1500000

                ],

                borderColor: "#F4B400",

                backgroundColor: "rgba(244,180,0,0.15)",

                borderWidth: 3,

                fill: true,

                tension: 0.4,

                pointRadius: 5,

                pointBackgroundColor: "#F4B400"

            }

        ]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {

                display: false

            }

        },

        scales: {

            y: {

                beginAtZero: true,

                ticks: {

                    callback: function(value){

                        return "₦" + (value / 1000000).toFixed(1) + "M";

                    }

                }

            }

        }

    }

});

/*--- Revenue Trend Chart Ends Here ---*/