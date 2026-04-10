export interface IExpense{
    id:number;
    amount:number;
    category:string;
}
export type TransactionInfo=[string,string];
export class BasicExpense implements IExpense{
     id:number;
     amount:number;
     category:string;
     transaction:TransactionInfo;
     constructor(id:number, amount:number,category:string,transaction:TransactionInfo){
        this.id = id;
        this.amount = amount;
        this.category = category;
        this.transaction = transaction;
     }
      
     getSummary():string{
                return `ID: ${this.id}, Amount: ${this.amount}, Category: ${this.category}, Date: ${this.transaction[0]}, Desc: ${this.transaction[1]}`;

     }

}
        export class BusinessExpense extends BasicExpense {
    gst: number;

    constructor(id: number, amount: number, category: string, transaction: TransactionInfo, gst: number) {
        super(id, amount, category, transaction);
        this.gst = gst;
    }

    getSummary(): string {
        return `${super.getSummary()}, GST: ${this.gst}`;
    }
}