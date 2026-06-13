import React from 'react';
import { BsCurrencyDollar } from 'react-icons/bs';
import { GoPrimitiveDot } from 'react-icons/go';
import { IoIosMore } from 'react-icons/io';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';

import { Stacked, Pie, LineChart, SparkLine } from '../components';
import { earningData, medicalproBranding, recentTransactions, weeklyStats, dropdownData, SparklineAreaData, ecomPieChartData } from '../data/dummy';
import { useStateContext } from '../contexts/ContextProvider';
import product9 from '../data/product9.jpg';

const DropDown = () => (
  <div className="w-28 border-1 border-color px-2 py-1 rounded-md">
    <DropDownListComponent id="time" fields={{ text: 'Time', value: 'Id' }} style={{ border: 'none', color: 'white' }} value="1" dataSource={dropdownData} popupHeight="220px" popupWidth="120px" />
  </div>
);

const Ecommerce = () => {
  const { currentColor } = useStateContext();

  return (
    <div className="mt-24 px-4 pb-8 max-w-1400 mx-auto">
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-4">
        <div className="h-44 dark:text-gray-200 dark:bg-secondary-dark-bg p-4 pt-9 rounded-2xl">
          <button
            type="button"
            style={{ color: 'white', backgroundColor: currentColor }}
            className="text-2xl opacity-0.9 rounded-full p-4 hover:drop-shadow-xl"
          >
            <BsCurrencyDollar />
          </button>
          <p className="mt-3">
            <span className="text-lg font-semibold">₵4,280</span>
          </p>
          <p className="text-sm text-gray-400 mt-1">Today&apos;s Sales</p>
        </div>
        {earningData.map((item) => (
          <div key={item.title} className="h-44 dark:text-gray-200 dark:bg-secondary-dark-bg p-4 pt-9 rounded-2xl">
            <button
              type="button"
              style={{ color: item.iconColor, backgroundColor: item.iconBg }}
              className="text-2xl opacity-0.9 rounded-full p-4 hover:drop-shadow-xl"
            >
              {item.icon}
            </button>
            <p className="mt-3">
              <span className="text-lg font-semibold">{item.amount}</span>
              <span className={`text-sm text-${item.pcColor} ml-2`}>
                {item.percentage}
              </span>
            </p>
            <p className="text-sm text-gray-400 mt-1">{item.title}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        <div className="xl:col-span-2 bg-white dark:text-gray-200 dark:bg-secondary-dark-bg p-4 rounded-2xl">
          <div className="flex justify-between">
            <p className="font-semibold text-xl">Weekly Sales</p>
            <div className="flex items-center gap-4">
              <p className="flex items-center gap-2 text-gray-400 hover:drop-shadow-xl">
                <span>
                  <GoPrimitiveDot />
                </span>
                <span>Pre-orders</span>
              </p>
              <p className="flex items-center gap-2 text-green-400 hover:drop-shadow-xl">
                <span>
                  <GoPrimitiveDot />
                </span>
                <span>Direct Sales</span>
              </p>
            </div>
          </div>
          <div className="mt-10 flex gap-10 flex-wrap justify-center xl:justify-start">
            <div className="border-r-1 border-color pr-10">
              <div>
                <p>
                  <span className="text-3xl font-semibold">₵12,450</span>
                  <span className="p-1.5 hover:drop-shadow-xl cursor-pointer rounded-full text-white bg-green-400 ml-3 text-xs">
                    23%
                  </span>
                </p>
                <p className="text-gray-500 mt-1">Direct Sales</p>
              </div>
              <div className="mt-8">
                <p className="text-3xl font-semibold">₵3,840</p>
                <p className="text-gray-500 mt-1">Pre-orders</p>
              </div>
              <div className="mt-5">
                <SparkLine currentColor={currentColor} id="line-sparkLine" type="Line" height="80px" width="250px" data={SparklineAreaData} color={currentColor} />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <Stacked width="100%" height="360px" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div
            className="rounded-2xl p-4 flex-1"
            style={{ backgroundColor: currentColor }}
          >
            <div className="flex justify-between items-center">
              <p className="font-semibold text-white text-2xl">This Month</p>
              <div className="text-right">
                <p className="text-2xl text-white font-semibold">₵28,640</p>
                <p className="text-gray-200">Total farm sales</p>
              </div>
            </div>
            <div className="mt-4">
              <SparkLine currentColor={currentColor} id="column-sparkLine" height="100px" type="Column" data={SparklineAreaData} width="100%" color="rgb(242, 252, 253)" />
            </div>
          </div>
          <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg rounded-2xl p-8 flex justify-center items-center gap-10">
            <div>
              <p className="text-2xl font-semibold">₵16,320</p>
              <p className="text-gray-400">Produce vs groceries</p>
            </div>
            <div className="w-40">
              <Pie id="pie-chart" data={ecomPieChartData} legendVisiblity={false} height="160px" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-4">
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg p-6 rounded-2xl">
          <div className="flex justify-between items-center gap-2">
            <p className="text-xl font-semibold">Recent Orders</p>
            <DropDown />
          </div>
          <div className="mt-10">
            {recentTransactions.map((item) => (
              <div key={item.title} className="flex justify-between mt-4">
                <div className="flex gap-4">
                  <button
                    type="button"
                    style={{
                      color: item.iconColor,
                      backgroundColor: item.iconBg,
                    }}
                    className="text-2xl rounded-lg p-4 hover:drop-shadow-xl"
                  >
                    {item.icon}
                  </button>
                  <div>
                    <p className="text-md font-semibold">{item.title}</p>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </div>
                <p className={`text-${item.pcColor}`}>{item.amount}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-end items-center mt-5 border-t-1 border-color pt-3">
            <p className="text-gray-400 text-sm">5 recent orders today</p>
          </div>
        </div>
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg p-6 rounded-2xl">
          <div className="flex justify-between items-center gap-2 mb-10">
            <p className="text-xl font-semibold">Sales Overview</p>
            <DropDown />
          </div>
          <div className="w-full overflow-auto">
            <LineChart />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg rounded-2xl p-6">
          <div className="flex justify-between">
            <p className="text-xl font-semibold">Top Produce</p>
            <button type="button" className="text-xl font-semibold text-gray-500">
              <IoIosMore />
            </button>
          </div>
          <div className="mt-10">
            {weeklyStats.map((item) => (
              <div key={item.title} className="flex justify-between mt-4 w-full">
                <div className="flex gap-4">
                  <button
                    type="button"
                    style={{ background: item.iconBg }}
                    className="text-2xl hover:drop-shadow-xl text-white rounded-full p-3"
                  >
                    {item.icon}
                  </button>
                  <div>
                    <p className="text-md font-semibold">{item.title}</p>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </div>
                <p className={`text-${item.pcColor}`}>{item.amount}</p>
              </div>
            ))}
            <div className="mt-4">
              <SparkLine currentColor={currentColor} id="area-sparkLine" height="160px" type="Area" data={SparklineAreaData} width="100%" color="rgb(242, 252, 253)" />
            </div>
          </div>
        </div>
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg rounded-2xl p-6">
          <div className="flex justify-between">
            <p className="text-xl font-semibold">Upcoming Pre-orders</p>
            <button type="button" className="text-xl font-semibold text-gray-400">
              <IoIosMore />
            </button>
          </div>
          <p className="text-xs cursor-pointer hover:drop-shadow-xl font-semibold rounded-lg w-28 bg-orange-400 py-0.5 px-2 text-gray-200 mt-10">
            Tomorrow
          </p>
          <div className="flex gap-4 border-b-1 border-color mt-6">
            {medicalproBranding.data.map((item) => (
              <div key={item.title} className="border-r-1 border-color pr-4 pb-2">
                <p className="text-xs text-gray-400">{item.title}</p>
                <p className="text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="border-b-1 border-color pb-4 mt-2">
            <p className="text-md font-semibold mb-2">Delivery Areas</p>
            <div className="flex gap-4 flex-wrap">
              {medicalproBranding.teams.map((item) => (
                <p
                  key={item.name}
                  style={{ background: item.color }}
                  className="cursor-pointer hover:drop-shadow-xl text-white py-0.5 px-3 rounded-lg text-xs"
                >
                  {item.name}
                </p>
              ))}
            </div>
          </div>
          <div className="mt-2">
            <p className="text-md font-semibold mb-2">Customers</p>
            <div className="flex gap-4">
              {medicalproBranding.leaders.map((item, index) => (
                <img key={index} className="rounded-full w-8 h-8" src={item.image} alt="" />
              ))}
            </div>
          </div>
        </div>
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg rounded-2xl p-6 md:col-span-2 xl:col-span-1">
          <div className="flex justify-between">
            <p className="text-xl font-semibold">Farm Update</p>
            <button type="button" className="text-xl font-semibold text-gray-500">
              <IoIosMore />
            </button>
          </div>
          <div className="mt-10">
            <img
              className="w-full max-h-50 object-cover rounded-lg"
              src={product9}
              alt=""
            />
            <div className="mt-8">
              <p className="font-semibold text-lg">Fresh harvest ready tomorrow</p>
              <p className="text-gray-400">Tomatoes, plantain &amp; kontomire</p>
              <p className="mt-4 text-sm text-gray-400">
                34 pre-orders confirmed for Saturday pickup. Garden eggs running
                low — restock before the weekend rush.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ecommerce;
