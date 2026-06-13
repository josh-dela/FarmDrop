import React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Inject, Sort, Filter } from '@syncfusion/ej2-react-grids';

import { customersGrid } from '../data/dummy';
import { customersData } from '../data/farmData';
import { Header } from '../components';

const Customers = () => (
  <div className="m-2 md:m-10 mt-24 p-2 md:p-10 dark:bg-secondary-dark-bg rounded-3xl">
    <Header category="Page" title="Customers" />
    <GridComponent
      id="customers-grid"
      dataSource={customersData}
      enableHover={false}
      allowPaging
      pageSettings={{ pageSize: 10 }}
      allowSorting
    >
      <ColumnsDirective>
        {customersGrid.map((item, index) => (
          <ColumnDirective
            key={index}
            headerText={item.headerText}
            field={item.field}
            width={item.width}
            textAlign={item.textAlign}
            template={item.template}
            isPrimaryKey={item.isPrimaryKey}
          />
        ))}
      </ColumnsDirective>
      <Inject services={[Page, Sort, Filter]} />
    </GridComponent>
  </div>
);

export default Customers;
