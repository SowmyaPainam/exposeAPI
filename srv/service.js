const cds = require('@sap/cds');


module.exports = async (srv) => {

    const extSrv = await cds.connect.to('ZAPI_SALES_ORDER_SRV');

    // Pass-through READs to external system
    // srv.on('READ', 'A_SalesOrder', req => extSrv.run(req.query));
    // srv.on('READ', 'A_SalesOrderBillingPlanItem', req => extSrv.run(req.query));
    // srv.on('READ', 'A_SalesOrderBillingPlan', req => extSrv.run(req.query));
    // srv.on('READ', 'A_SalesOrderHeaderPartner', req => extSrv.run(req.query));
    // srv.on('READ', 'A_SalesOrderHeaderPrElement', req => extSrv.run(req.query));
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
 

    // Your actions
    srv.on('Accept', async req => {
        const { salesorderID } = req.data;
        await UPDATE('db.SalesOrder1')
            .set({ Status: 'Approved' })
            .where({ salesorderID });
        return SELECT.one.from('db.SalesOrder1').where({ salesorderID });
    });

    

    srv.on('Reject', async req => {
        const { salesorderID } = req.data;
        await UPDATE('db.SalesOrder1')
            .set({ Status: 'Rejected' })
            .where({ salesorderID });
        return SELECT.one.from('db.SalesOrder1').where({ salesorderID });
    });
};














// const cds = require('@sap/cds');
 
// module.exports=cds.service.impl(function (){
//     const {SalesOrder} = this.entities

//     this.on('Accept',async (req)=>{
//         const {salesorderID} = req.params[0];
 
//         const query = await SELECT.one.from(SalesOrder).where({salesorderID});
//         if(!query){
//             req.error(404,'Did not find any salesorderID')
//         }
//         if(query.Status=='Pending'||query.Status=='Rejected' || query.Status ==='NEW'){
//             await UPDATE(SalesOrder)
//             .set({Status: 'Approved'})
//             .where({salesorderID})
//             }
 
//         return { salesorderID, Status: 'Approved' };
//     });
//     this.on('Reject',async (req)=>{
//         const {salesorderID} = req.params[0];
 
//         const query = await SELECT.one.from(SalesOrder).where({salesorderID});
//         if(!query){
//             req.error(404,'Did not find any salesorderID')
//         }
//         if(query.Status=='Pending'||query.Status=='Rejected'){
//             await UPDATE(SalesOrder)
//             .set({Status: 'Rejected'})
//             .where({salesorderID})
//             }
 
//         // return { salesorderID, Status: 'Rejected' };
//         return SELECT.one.from(SalesOrder).where({salesorderID})
//     })
// });
   
 
 