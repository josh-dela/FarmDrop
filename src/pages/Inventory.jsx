import React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Sort, Filter, Inject } from '@syncfusion/ej2-react-grids';
import { BsBoxSeam, BsExclamationTriangle } from 'react-icons/bs';
import { FiTrendingUp } from 'react-icons/fi';

import { inventoryData, fastMovingProducts, restockAlerts } from '../data/farmData';
import { Header } from '../components';
import { useStateContext } from '../contexts/ContextProvider';

const gridInventoryImage = (props) => (
  <div>
    <img className="rounded-xl h-16 mx-auto" src={props.ProductImage} alt={props.ProductName} />
  </div>
);

const gridInventoryStatus = (props) => (
  <button
    type="button"
    style={{ background: props.StatusBg }}
    className="text-white py-1 px-3 capitalize rounded-2xl text-sm"
  >
    {props.Status}
  </button>
);

const inventoryGrid = [
  { headerText: 'Image', width: '100', textAlign: 'Center', template: gridInventoryImage },
  { field: 'ProductName', headerText: 'Product', width: '160', textAlign: 'Center' },
  { field: 'Category', headerText: 'Category', width: '120', textAlign: 'Center' },
  { field: 'StockLevel', headerText: 'In Stock', width: '100', textAlign: 'Center' },
  { field: 'Unit', headerText: 'Unit', width: '80', textAlign: 'Center' },
  { field: 'SoldThisWeek', headerText: 'Sold (Week)', width: '110', textAlign: 'Center' },
  { field: 'ReorderLevel', headerText: 'Reorder At', width: '110', textAlign: 'Center' },
  { field: 'Status', headerText: 'Status', width: '120', textAlign: 'Center', template: gridInventoryStatus },
];

const Inventory = () => {
  const { currentColor } = useStateContext();
  const lowStockCount = inventoryData.filter((item) => item.Status !== 'in stock').length;
  const totalSold = inventoryData.reduce((sum, item) => sum + item.SoldThisWeek, 0);

  return (
    <div className="m-2 md:m-10 mt-24 p-2 md:p-10 dark:bg-secondary-dark-bg rounded-3xl">
      <Header category="Page" title="Inventory" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="dark:bg-main-dark-bg p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <span style={{ backgroundColor: currentColor }} className="text-white text-xl p-3 rounded-full">
              <BsBoxSeam />
            </span>
            <div>
              <p className="text-gray-400 text-sm">Total Products</p>
              <p className="text-xl font-semibold dark:text-white">{inventoryData.length}</p>
            </div>
          </div>
        </div>
        <div className="dark:bg-main-dark-bg p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <span className="text-white text-xl p-3 rounded-full bg-orange-400">
              <BsExclamationTriangle />
            </span>
            <div>
              <p className="text-gray-400 text-sm">Needs Restocking</p>
              <p className="text-xl font-semibold dark:text-white">{lowStockCount}</p>
            </div>
          </div>
        </div>
        <div className="dark:bg-main-dark-bg p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <span className="text-white text-xl p-3 rounded-full bg-green-500">
              <FiTrendingUp />
            </span>
            <div>
              <p className="text-gray-400 text-sm">Sold This Week</p>
              <p className="text-xl font-semibold dark:text-white">{totalSold}</p>
            </div>
          </div>
        </div>
        <div className="dark:bg-main-dark-bg p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <span style={{ backgroundColor: currentColor }} className="text-white text-xl p-3 rounded-full">
              <FiTrendingUp />
            </span>
            <div>
              <p className="text-gray-400 text-sm">Fast Movers</p>
              <p className="text-xl font-semibold dark:text-white">{fastMovingProducts.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-8">
        <div className="dark:bg-main-dark-bg p-6 rounded-2xl">
          <p className="text-lg font-semibold dark:text-white mb-4">Fast Selling This Week</p>
          {fastMovingProducts.map((item) => (
            <div key={item.name} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0">
              <div className="flex items-center gap-3">
                <img className="rounded-lg h-12 w-12 object-cover" src={item.image} alt={item.name} />
                <div>
                  <p className="font-semibold dark:text-white">{item.name}</p>
                  <p className="text-sm text-gray-400">{item.sold} units sold</p>
                </div>
              </div>
              <span className="text-green-400 text-sm font-semibold">{item.trend}</span>
            </div>
          ))}
        </div>
        <div className="dark:bg-main-dark-bg p-6 rounded-2xl">
          <p className="text-lg font-semibold dark:text-white mb-4">Restock Alerts</p>
          {restockAlerts.map((item) => (
            <div key={item.name} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0">
              <div className="flex items-center gap-3">
                <img className="rounded-lg h-12 w-12 object-cover" src={item.image} alt={item.name} />
                <div>
                  <p className="font-semibold dark:text-white">{item.name}</p>
                  <p className="text-sm text-gray-400">{item.stock} left · reorder at {item.reorderAt}</p>
                </div>
              </div>
              <span className={`text-sm font-semibold ${item.urgency === 'Critical' ? 'text-red-400' : 'text-orange-400'}`}>
                {item.urgency}
              </span>
            </div>
          ))}
        </div>
      </div>

      <GridComponent
        id="inventory-grid"
        dataSource={inventoryData}
        allowPaging
        allowSorting
        pageSettings={{ pageSize: 10 }}
      >
        <ColumnsDirective>
          {inventoryGrid.map((item, index) => (
            <ColumnDirective
              key={index}
              headerText={item.headerText}
              field={item.field}
              width={item.width}
              textAlign={item.textAlign}
              template={item.template}
            />
          ))}
        </ColumnsDirective>
        <Inject services={[Page, Sort, Filter]} />
      </GridComponent>
    </div>
  );
};

export default Inventory;
