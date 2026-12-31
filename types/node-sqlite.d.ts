declare module 'node:sqlite' {
  type SQL = string | number | bigint | Uint8Array | null;
  export class StatementSync {
    run(...params: SQL[]): {changes:number|bigint;lastInsertRowid:number|bigint};
    get(...params: SQL[]): Record<string,unknown>|undefined;
    all(...params: SQL[]): Record<string,unknown>[];
  }
  export class DatabaseSync {
    constructor(path:string,options?:{readOnly?:boolean});
    exec(sql:string):void;
    prepare(sql:string):StatementSync;
    close():void;
  }
}
