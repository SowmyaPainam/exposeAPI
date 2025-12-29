const cds = require('@sap/cds');

module.exports = async (srv) => 
{        
    // Using CDS API      
    const ZAPI_SALES_ORDER_SRV = await cds.connect.to("ZAPI_SALES_ORDER_SRV"); 
      srv.on('READ', 'A_SalesOrder', req => ZAPI_SALES_ORDER_SRV.run(req.query)); 
      srv.on('READ', 'A_SalesOrderBillingPlanItem', req => ZAPI_SALES_ORDER_SRV.run(req.query)); 
      srv.on('READ', 'A_SalesOrderBillingPlan', req => ZAPI_SALES_ORDER_SRV.run(req.query)); 
      srv.on('READ', 'A_SalesOrderHeaderPartner', req => ZAPI_SALES_ORDER_SRV.run(req.query)); 
      srv.on('READ', 'A_SalesOrderHeaderPrElement', req => ZAPI_SALES_ORDER_SRV.run(req.query)); 
      srv.on('CREATE', 'A_SalesOrder', async (req) => {
    return ZAPI_SALES_ORDER_SRV.send({
      method: 'POST',
      path: 'A_SalesOrder',
      data: req.data,
      headers: {
        'X-Requested-With': 'XMLHttpRequest'
      }
    })
  });
 
}