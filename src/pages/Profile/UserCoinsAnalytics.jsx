import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Bar } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

export default function UserCoinsAnalytics() {

    const dispatch = useDispatch()
    const user_id = useSelector(store => store?.profileDetails?.id)
    const available_coins = useSelector(store => store?.profileDetails?.user_coins_data?.[0]?.['available-coins'])
    const [activityData, setActivityData] = useState({ activity: [], count: [], points: [] })
    const userCoinActivity = useSelector(store => store?.userActivity?.user_coin_activity)

    ChartJS.register(
        CategoryScale,
        LinearScale,
        BarElement,
        Title,
        Tooltip,
        Legend
    );


    useEffect(() => {

        userCoinActivity?.forEach(item => setActivityData(prev => ({
            activity: [...prev.activity, item.activity_type.replace(/_/g, " ")],
            count: [...prev.count, item?.activity_count],
            points: [...prev.points, item.awarded_coins]
        })))

        return () => {
            setActivityData({ activity: [], count: [], points: [] })
        }
    }, [])

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
            },
            title: {
                display: true,
                text: 'User Activity Analytics',
            },
        },
        tooltips: {
            callbacks: {
                label: function (tooltipItem) {
                    return tooltipItem.xLabel;
                }
            }
        }
    }

    return (
        <>
            <div className="w-full p-4 text-ellipse md:w-4/5 h-96">
                {activityData.activity.length > 0 && <Bar options={options} data={
                    {
                        labels: activityData?.activity,
                        datasets: [
                            {
                                label: ["Activity Count"],
                                data: activityData?.count,
                                backgroundColor: ["#26CBA7"],
                                minBarLength: 5
                            }
                        ]
                    }
                } />}
            </div>
            <div className="w-full md:w-4/5">
                <table className="w-full border border-black text-xs md:text-base">
                    <thead>
                        <tr className="grid md:grid-cols-4 grid-cols-3 border border-black w-full">
                            <th className="hidden md:block">
                                Serial No.
                            </th>
                            <th>
                                Activity type
                            </th>
                            <th>
                                Count
                            </th>
                            <th>
                                Points Earned
                            </th>
                        </tr>
                    </thead>
                    <tbody>

                        {activityData?.activity?.length > 0 &&
                            activityData.activity.map((item, index) => (
                                <tr className="grid md:grid-cols-4 grid-cols-3 w-full items-center justify-center">
                                    <td className="text-center border hidden md:block h-full border-black p-2">
                                        {index + 1}
                                    </td>
                                    <td className="text-center border border-black p-2 h-full">
                                        {activityData?.activity?.[index].replace(/_/g, " ")}
                                    </td>
                                    <td className="text-center border border-black p-2 h-full">
                                        {activityData?.count?.[index]}
                                    </td>
                                    <td className="text-center border border-black p-2 h-full">
                                        {activityData?.points?.[index]}
                                    </td>
                                </tr>
                            ))
                        }
                        <tr className="grid md:grid-cols-4 grid-cols-3 w-full items-center justify-center">
                            <td className="text-center md:col-span-3 col-span-2 border border-black p-2">Total</td>
                            <td className="text-center border border-black p-2">{available_coins}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}