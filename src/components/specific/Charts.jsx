import { Line, Doughnut } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    ArcElement,
    CategoryScale,
    Filler,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    Tooltip,
    scales,
} from "chart.js";
import { orange, orangeLight, purple, purpleLight } from '../../constants/color';
import { getLast7Days } from '../../lib/features';

ChartJS.register(ArcElement,
    CategoryScale,
    Filler,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    Tooltip,);

const labels = getLast7Days();

const lineChartOptions = {
    responsive: true,
    plugins: {
        legend: {
            display: false,
        }
    },
    scales: {
        x: {
            grid: {
                display: false
            }
        },
        y: {
            beginAtZero: true,
            grid: {
                display: false
            }
        }
    }
};


const LineChart = ({ value = [] }) => {
    const data = {
        labels,
        datasets: [
            {
                label: 'Chats',
                data: value,
                fill: true,
                backgroundColor: purpleLight,
                borderColor: purple,
            }
        ]
    };

    return <Line data={data} options={lineChartOptions} />
}


const doughnutChartOptions = {
    responsive: true,
    plugins: {
        legend: {
            display: false,
        },
    },
    cutout: 120,

};



const DoughnutChart = ({ value = [], labels = [] }) => {
    const data = {
        labels,
        datasets: [
            {
                label: 'Total Chats vs Group Chats',
                data: value,
                backgroundColor: [purpleLight, orangeLight],
               hoverBackgroundColor: [purple, orange],
                borderColor: [purple, orange],
                offset: 8
            }
        ]
    };
    return <Doughnut style={{zIndex:5}} data={data} options={doughnutChartOptions}/>
}

export { LineChart, DoughnutChart };