"use client";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const data = {
    labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
        {
            label: "in",
            data: [150, 273, 66, 205, 120, 245, 89, 176, 222, 144, 198],
            backgroundColor: "#000000",
            barThickness: 35,
        },
        {
            label: "Out",
            data: [78, 132, 289, 190, 115, 210, 140, 165, 260, 100, 180],
            backgroundColor: "#DEE0EC",
            barThickness: 35,

        },
        {
            label: "Saved",
            data: [45, 99, 140, 200, 120, 175, 190, 160, 110, 185, 135],
            backgroundColor: "#EDEDF7",
            barThickness: 35,
        },
    ],
};

const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: "top",
            display: false,
        },
    },
    scales: {
        x: {
            stacked: true,
            grid: {
                drawBorder: false,
                drawTicks: false,
                display: false,
            },
            barPercentage: 1,
            categoryPercentage: 1,
        },
        y: {
            stacked: true,
            grid: {
                drawBorder: false,
                drawTicks: false,
                display: false,
            },
            ticks: {
                maxTicksLimit: 6,
                callback: function (value) {
                    return value + "k";
                },
            },
        },
    },
};

export default function StackedBarChart() {
    return (
        <div style={{ width: "100%", height: "160px" }}>
            <Bar data={data} options={options} />
        </div>
    );
}
