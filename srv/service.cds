using { db } from '../db/schema';
using ZAPI_SALES_ORDER_SRV from './external/ZAPI_SALES_ORDER_SRV.cds';


service salesorderservice {

    entity SalesOrder1 as projection on db.SalesOrder1{
        *,
    }actions {
            action Accept() returns SalesOrder1;
            action Reject() returns SalesOrder1;
        };

    // test
 
    entity A_SalesOrder as projection on ZAPI_SALES_ORDER_SRV.A_SalesOrder
    {        key SalesOrder, SalesOrderType, SalesOrganization, DistributionChannel, OrganizationDivision, SoldToParty, PurchaseOrderByCustomer,
    to_Item 
    };
    

}



