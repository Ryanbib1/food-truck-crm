
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model account_user
 * 
 */
export type account_user = $Result.DefaultSelection<Prisma.$account_userPayload>
/**
 * Model customer
 * 
 */
export type customer = $Result.DefaultSelection<Prisma.$customerPayload>
/**
 * Model sale_order
 * 
 */
export type sale_order = $Result.DefaultSelection<Prisma.$sale_orderPayload>
/**
 * Model sale_order_item
 * 
 */
export type sale_order_item = $Result.DefaultSelection<Prisma.$sale_order_itemPayload>
/**
 * Model menu_item
 * 
 */
export type menu_item = $Result.DefaultSelection<Prisma.$menu_itemPayload>
/**
 * Model loyalty_programme
 * 
 */
export type loyalty_programme = $Result.DefaultSelection<Prisma.$loyalty_programmePayload>
/**
 * Model loyalty_ledger
 * 
 */
export type loyalty_ledger = $Result.DefaultSelection<Prisma.$loyalty_ledgerPayload>
/**
 * Model location_context
 * 
 */
export type location_context = $Result.DefaultSelection<Prisma.$location_contextPayload>
/**
 * Model sms_feedback
 * 
 */
export type sms_feedback = $Result.DefaultSelection<Prisma.$sms_feedbackPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const user_role: {
  STAFF: 'STAFF',
  ADMIN: 'ADMIN'
};

export type user_role = (typeof user_role)[keyof typeof user_role]


export const payment_method: {
  CASH: 'CASH',
  CREDIT_CARD: 'CREDIT_CARD',
  ZELLE: 'ZELLE'
};

export type payment_method = (typeof payment_method)[keyof typeof payment_method]


export const order_status: {
  TODO: 'TODO',
  IN_PROGRESS: 'IN_PROGRESS',
  DONE: 'DONE',
  CANCELLED: 'CANCELLED'
};

export type order_status = (typeof order_status)[keyof typeof order_status]


export const menu_item_category: {
  BASE: 'BASE',
  TOPPING: 'TOPPING'
};

export type menu_item_category = (typeof menu_item_category)[keyof typeof menu_item_category]


export const stock_state: {
  IN_STOCK: 'IN_STOCK',
  OUT_OF_STOCK: 'OUT_OF_STOCK'
};

export type stock_state = (typeof stock_state)[keyof typeof stock_state]

}

export type user_role = $Enums.user_role

export const user_role: typeof $Enums.user_role

export type payment_method = $Enums.payment_method

export const payment_method: typeof $Enums.payment_method

export type order_status = $Enums.order_status

export const order_status: typeof $Enums.order_status

export type menu_item_category = $Enums.menu_item_category

export const menu_item_category: typeof $Enums.menu_item_category

export type stock_state = $Enums.stock_state

export const stock_state: typeof $Enums.stock_state

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Account_users
 * const account_users = await prisma.account_user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Account_users
   * const account_users = await prisma.account_user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.account_user`: Exposes CRUD operations for the **account_user** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Account_users
    * const account_users = await prisma.account_user.findMany()
    * ```
    */
  get account_user(): Prisma.account_userDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.customer`: Exposes CRUD operations for the **customer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Customers
    * const customers = await prisma.customer.findMany()
    * ```
    */
  get customer(): Prisma.customerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sale_order`: Exposes CRUD operations for the **sale_order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sale_orders
    * const sale_orders = await prisma.sale_order.findMany()
    * ```
    */
  get sale_order(): Prisma.sale_orderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sale_order_item`: Exposes CRUD operations for the **sale_order_item** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sale_order_items
    * const sale_order_items = await prisma.sale_order_item.findMany()
    * ```
    */
  get sale_order_item(): Prisma.sale_order_itemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.menu_item`: Exposes CRUD operations for the **menu_item** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Menu_items
    * const menu_items = await prisma.menu_item.findMany()
    * ```
    */
  get menu_item(): Prisma.menu_itemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.loyalty_programme`: Exposes CRUD operations for the **loyalty_programme** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Loyalty_programmes
    * const loyalty_programmes = await prisma.loyalty_programme.findMany()
    * ```
    */
  get loyalty_programme(): Prisma.loyalty_programmeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.loyalty_ledger`: Exposes CRUD operations for the **loyalty_ledger** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Loyalty_ledgers
    * const loyalty_ledgers = await prisma.loyalty_ledger.findMany()
    * ```
    */
  get loyalty_ledger(): Prisma.loyalty_ledgerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.location_context`: Exposes CRUD operations for the **location_context** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Location_contexts
    * const location_contexts = await prisma.location_context.findMany()
    * ```
    */
  get location_context(): Prisma.location_contextDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sms_feedback`: Exposes CRUD operations for the **sms_feedback** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sms_feedbacks
    * const sms_feedbacks = await prisma.sms_feedback.findMany()
    * ```
    */
  get sms_feedback(): Prisma.sms_feedbackDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    account_user: 'account_user',
    customer: 'customer',
    sale_order: 'sale_order',
    sale_order_item: 'sale_order_item',
    menu_item: 'menu_item',
    loyalty_programme: 'loyalty_programme',
    loyalty_ledger: 'loyalty_ledger',
    location_context: 'location_context',
    sms_feedback: 'sms_feedback'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "account_user" | "customer" | "sale_order" | "sale_order_item" | "menu_item" | "loyalty_programme" | "loyalty_ledger" | "location_context" | "sms_feedback"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      account_user: {
        payload: Prisma.$account_userPayload<ExtArgs>
        fields: Prisma.account_userFieldRefs
        operations: {
          findUnique: {
            args: Prisma.account_userFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$account_userPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.account_userFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$account_userPayload>
          }
          findFirst: {
            args: Prisma.account_userFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$account_userPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.account_userFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$account_userPayload>
          }
          findMany: {
            args: Prisma.account_userFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$account_userPayload>[]
          }
          create: {
            args: Prisma.account_userCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$account_userPayload>
          }
          createMany: {
            args: Prisma.account_userCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.account_userDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$account_userPayload>
          }
          update: {
            args: Prisma.account_userUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$account_userPayload>
          }
          deleteMany: {
            args: Prisma.account_userDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.account_userUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.account_userUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$account_userPayload>
          }
          aggregate: {
            args: Prisma.Account_userAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAccount_user>
          }
          groupBy: {
            args: Prisma.account_userGroupByArgs<ExtArgs>
            result: $Utils.Optional<Account_userGroupByOutputType>[]
          }
          count: {
            args: Prisma.account_userCountArgs<ExtArgs>
            result: $Utils.Optional<Account_userCountAggregateOutputType> | number
          }
        }
      }
      customer: {
        payload: Prisma.$customerPayload<ExtArgs>
        fields: Prisma.customerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.customerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.customerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          findFirst: {
            args: Prisma.customerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.customerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          findMany: {
            args: Prisma.customerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>[]
          }
          create: {
            args: Prisma.customerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          createMany: {
            args: Prisma.customerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.customerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          update: {
            args: Prisma.customerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          deleteMany: {
            args: Prisma.customerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.customerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.customerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$customerPayload>
          }
          aggregate: {
            args: Prisma.CustomerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCustomer>
          }
          groupBy: {
            args: Prisma.customerGroupByArgs<ExtArgs>
            result: $Utils.Optional<CustomerGroupByOutputType>[]
          }
          count: {
            args: Prisma.customerCountArgs<ExtArgs>
            result: $Utils.Optional<CustomerCountAggregateOutputType> | number
          }
        }
      }
      sale_order: {
        payload: Prisma.$sale_orderPayload<ExtArgs>
        fields: Prisma.sale_orderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.sale_orderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_orderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.sale_orderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_orderPayload>
          }
          findFirst: {
            args: Prisma.sale_orderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_orderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.sale_orderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_orderPayload>
          }
          findMany: {
            args: Prisma.sale_orderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_orderPayload>[]
          }
          create: {
            args: Prisma.sale_orderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_orderPayload>
          }
          createMany: {
            args: Prisma.sale_orderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.sale_orderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_orderPayload>
          }
          update: {
            args: Prisma.sale_orderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_orderPayload>
          }
          deleteMany: {
            args: Prisma.sale_orderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.sale_orderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.sale_orderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_orderPayload>
          }
          aggregate: {
            args: Prisma.Sale_orderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSale_order>
          }
          groupBy: {
            args: Prisma.sale_orderGroupByArgs<ExtArgs>
            result: $Utils.Optional<Sale_orderGroupByOutputType>[]
          }
          count: {
            args: Prisma.sale_orderCountArgs<ExtArgs>
            result: $Utils.Optional<Sale_orderCountAggregateOutputType> | number
          }
        }
      }
      sale_order_item: {
        payload: Prisma.$sale_order_itemPayload<ExtArgs>
        fields: Prisma.sale_order_itemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.sale_order_itemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_order_itemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.sale_order_itemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_order_itemPayload>
          }
          findFirst: {
            args: Prisma.sale_order_itemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_order_itemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.sale_order_itemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_order_itemPayload>
          }
          findMany: {
            args: Prisma.sale_order_itemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_order_itemPayload>[]
          }
          create: {
            args: Prisma.sale_order_itemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_order_itemPayload>
          }
          createMany: {
            args: Prisma.sale_order_itemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.sale_order_itemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_order_itemPayload>
          }
          update: {
            args: Prisma.sale_order_itemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_order_itemPayload>
          }
          deleteMany: {
            args: Prisma.sale_order_itemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.sale_order_itemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.sale_order_itemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sale_order_itemPayload>
          }
          aggregate: {
            args: Prisma.Sale_order_itemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSale_order_item>
          }
          groupBy: {
            args: Prisma.sale_order_itemGroupByArgs<ExtArgs>
            result: $Utils.Optional<Sale_order_itemGroupByOutputType>[]
          }
          count: {
            args: Prisma.sale_order_itemCountArgs<ExtArgs>
            result: $Utils.Optional<Sale_order_itemCountAggregateOutputType> | number
          }
        }
      }
      menu_item: {
        payload: Prisma.$menu_itemPayload<ExtArgs>
        fields: Prisma.menu_itemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.menu_itemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$menu_itemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.menu_itemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$menu_itemPayload>
          }
          findFirst: {
            args: Prisma.menu_itemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$menu_itemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.menu_itemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$menu_itemPayload>
          }
          findMany: {
            args: Prisma.menu_itemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$menu_itemPayload>[]
          }
          create: {
            args: Prisma.menu_itemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$menu_itemPayload>
          }
          createMany: {
            args: Prisma.menu_itemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.menu_itemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$menu_itemPayload>
          }
          update: {
            args: Prisma.menu_itemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$menu_itemPayload>
          }
          deleteMany: {
            args: Prisma.menu_itemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.menu_itemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.menu_itemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$menu_itemPayload>
          }
          aggregate: {
            args: Prisma.Menu_itemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMenu_item>
          }
          groupBy: {
            args: Prisma.menu_itemGroupByArgs<ExtArgs>
            result: $Utils.Optional<Menu_itemGroupByOutputType>[]
          }
          count: {
            args: Prisma.menu_itemCountArgs<ExtArgs>
            result: $Utils.Optional<Menu_itemCountAggregateOutputType> | number
          }
        }
      }
      loyalty_programme: {
        payload: Prisma.$loyalty_programmePayload<ExtArgs>
        fields: Prisma.loyalty_programmeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.loyalty_programmeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_programmePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.loyalty_programmeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_programmePayload>
          }
          findFirst: {
            args: Prisma.loyalty_programmeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_programmePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.loyalty_programmeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_programmePayload>
          }
          findMany: {
            args: Prisma.loyalty_programmeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_programmePayload>[]
          }
          create: {
            args: Prisma.loyalty_programmeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_programmePayload>
          }
          createMany: {
            args: Prisma.loyalty_programmeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.loyalty_programmeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_programmePayload>
          }
          update: {
            args: Prisma.loyalty_programmeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_programmePayload>
          }
          deleteMany: {
            args: Prisma.loyalty_programmeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.loyalty_programmeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.loyalty_programmeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_programmePayload>
          }
          aggregate: {
            args: Prisma.Loyalty_programmeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLoyalty_programme>
          }
          groupBy: {
            args: Prisma.loyalty_programmeGroupByArgs<ExtArgs>
            result: $Utils.Optional<Loyalty_programmeGroupByOutputType>[]
          }
          count: {
            args: Prisma.loyalty_programmeCountArgs<ExtArgs>
            result: $Utils.Optional<Loyalty_programmeCountAggregateOutputType> | number
          }
        }
      }
      loyalty_ledger: {
        payload: Prisma.$loyalty_ledgerPayload<ExtArgs>
        fields: Prisma.loyalty_ledgerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.loyalty_ledgerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_ledgerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.loyalty_ledgerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_ledgerPayload>
          }
          findFirst: {
            args: Prisma.loyalty_ledgerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_ledgerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.loyalty_ledgerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_ledgerPayload>
          }
          findMany: {
            args: Prisma.loyalty_ledgerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_ledgerPayload>[]
          }
          create: {
            args: Prisma.loyalty_ledgerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_ledgerPayload>
          }
          createMany: {
            args: Prisma.loyalty_ledgerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.loyalty_ledgerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_ledgerPayload>
          }
          update: {
            args: Prisma.loyalty_ledgerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_ledgerPayload>
          }
          deleteMany: {
            args: Prisma.loyalty_ledgerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.loyalty_ledgerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.loyalty_ledgerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$loyalty_ledgerPayload>
          }
          aggregate: {
            args: Prisma.Loyalty_ledgerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLoyalty_ledger>
          }
          groupBy: {
            args: Prisma.loyalty_ledgerGroupByArgs<ExtArgs>
            result: $Utils.Optional<Loyalty_ledgerGroupByOutputType>[]
          }
          count: {
            args: Prisma.loyalty_ledgerCountArgs<ExtArgs>
            result: $Utils.Optional<Loyalty_ledgerCountAggregateOutputType> | number
          }
        }
      }
      location_context: {
        payload: Prisma.$location_contextPayload<ExtArgs>
        fields: Prisma.location_contextFieldRefs
        operations: {
          findUnique: {
            args: Prisma.location_contextFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$location_contextPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.location_contextFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$location_contextPayload>
          }
          findFirst: {
            args: Prisma.location_contextFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$location_contextPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.location_contextFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$location_contextPayload>
          }
          findMany: {
            args: Prisma.location_contextFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$location_contextPayload>[]
          }
          create: {
            args: Prisma.location_contextCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$location_contextPayload>
          }
          createMany: {
            args: Prisma.location_contextCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.location_contextDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$location_contextPayload>
          }
          update: {
            args: Prisma.location_contextUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$location_contextPayload>
          }
          deleteMany: {
            args: Prisma.location_contextDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.location_contextUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.location_contextUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$location_contextPayload>
          }
          aggregate: {
            args: Prisma.Location_contextAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLocation_context>
          }
          groupBy: {
            args: Prisma.location_contextGroupByArgs<ExtArgs>
            result: $Utils.Optional<Location_contextGroupByOutputType>[]
          }
          count: {
            args: Prisma.location_contextCountArgs<ExtArgs>
            result: $Utils.Optional<Location_contextCountAggregateOutputType> | number
          }
        }
      }
      sms_feedback: {
        payload: Prisma.$sms_feedbackPayload<ExtArgs>
        fields: Prisma.sms_feedbackFieldRefs
        operations: {
          findUnique: {
            args: Prisma.sms_feedbackFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sms_feedbackPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.sms_feedbackFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sms_feedbackPayload>
          }
          findFirst: {
            args: Prisma.sms_feedbackFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sms_feedbackPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.sms_feedbackFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sms_feedbackPayload>
          }
          findMany: {
            args: Prisma.sms_feedbackFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sms_feedbackPayload>[]
          }
          create: {
            args: Prisma.sms_feedbackCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sms_feedbackPayload>
          }
          createMany: {
            args: Prisma.sms_feedbackCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.sms_feedbackDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sms_feedbackPayload>
          }
          update: {
            args: Prisma.sms_feedbackUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sms_feedbackPayload>
          }
          deleteMany: {
            args: Prisma.sms_feedbackDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.sms_feedbackUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.sms_feedbackUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sms_feedbackPayload>
          }
          aggregate: {
            args: Prisma.Sms_feedbackAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSms_feedback>
          }
          groupBy: {
            args: Prisma.sms_feedbackGroupByArgs<ExtArgs>
            result: $Utils.Optional<Sms_feedbackGroupByOutputType>[]
          }
          count: {
            args: Prisma.sms_feedbackCountArgs<ExtArgs>
            result: $Utils.Optional<Sms_feedbackCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    account_user?: account_userOmit
    customer?: customerOmit
    sale_order?: sale_orderOmit
    sale_order_item?: sale_order_itemOmit
    menu_item?: menu_itemOmit
    loyalty_programme?: loyalty_programmeOmit
    loyalty_ledger?: loyalty_ledgerOmit
    location_context?: location_contextOmit
    sms_feedback?: sms_feedbackOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type Account_userCountOutputType
   */

  export type Account_userCountOutputType = {
    createdOrders: number
  }

  export type Account_userCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdOrders?: boolean | Account_userCountOutputTypeCountCreatedOrdersArgs
  }

  // Custom InputTypes
  /**
   * Account_userCountOutputType without action
   */
  export type Account_userCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account_userCountOutputType
     */
    select?: Account_userCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Account_userCountOutputType without action
   */
  export type Account_userCountOutputTypeCountCreatedOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: sale_orderWhereInput
  }


  /**
   * Count Type CustomerCountOutputType
   */

  export type CustomerCountOutputType = {
    orders: number
    loyaltyLedgers: number
    smsFeedbacks: number
  }

  export type CustomerCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | CustomerCountOutputTypeCountOrdersArgs
    loyaltyLedgers?: boolean | CustomerCountOutputTypeCountLoyaltyLedgersArgs
    smsFeedbacks?: boolean | CustomerCountOutputTypeCountSmsFeedbacksArgs
  }

  // Custom InputTypes
  /**
   * CustomerCountOutputType without action
   */
  export type CustomerCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerCountOutputType
     */
    select?: CustomerCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CustomerCountOutputType without action
   */
  export type CustomerCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: sale_orderWhereInput
  }

  /**
   * CustomerCountOutputType without action
   */
  export type CustomerCountOutputTypeCountLoyaltyLedgersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: loyalty_ledgerWhereInput
  }

  /**
   * CustomerCountOutputType without action
   */
  export type CustomerCountOutputTypeCountSmsFeedbacksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: sms_feedbackWhereInput
  }


  /**
   * Count Type Sale_orderCountOutputType
   */

  export type Sale_orderCountOutputType = {
    items: number
    loyaltyLedgers: number
    locationContexts: number
  }

  export type Sale_orderCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | Sale_orderCountOutputTypeCountItemsArgs
    loyaltyLedgers?: boolean | Sale_orderCountOutputTypeCountLoyaltyLedgersArgs
    locationContexts?: boolean | Sale_orderCountOutputTypeCountLocationContextsArgs
  }

  // Custom InputTypes
  /**
   * Sale_orderCountOutputType without action
   */
  export type Sale_orderCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sale_orderCountOutputType
     */
    select?: Sale_orderCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Sale_orderCountOutputType without action
   */
  export type Sale_orderCountOutputTypeCountItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: sale_order_itemWhereInput
  }

  /**
   * Sale_orderCountOutputType without action
   */
  export type Sale_orderCountOutputTypeCountLoyaltyLedgersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: loyalty_ledgerWhereInput
  }

  /**
   * Sale_orderCountOutputType without action
   */
  export type Sale_orderCountOutputTypeCountLocationContextsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: location_contextWhereInput
  }


  /**
   * Count Type Menu_itemCountOutputType
   */

  export type Menu_itemCountOutputType = {
    orderItems: number
  }

  export type Menu_itemCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orderItems?: boolean | Menu_itemCountOutputTypeCountOrderItemsArgs
  }

  // Custom InputTypes
  /**
   * Menu_itemCountOutputType without action
   */
  export type Menu_itemCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Menu_itemCountOutputType
     */
    select?: Menu_itemCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Menu_itemCountOutputType without action
   */
  export type Menu_itemCountOutputTypeCountOrderItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: sale_order_itemWhereInput
  }


  /**
   * Models
   */

  /**
   * Model account_user
   */

  export type AggregateAccount_user = {
    _count: Account_userCountAggregateOutputType | null
    _min: Account_userMinAggregateOutputType | null
    _max: Account_userMaxAggregateOutputType | null
  }

  export type Account_userMinAggregateOutputType = {
    id: string | null
    account: string | null
    password: string | null
    email: string | null
    role: $Enums.user_role | null
    displayName: string | null
    phone: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type Account_userMaxAggregateOutputType = {
    id: string | null
    account: string | null
    password: string | null
    email: string | null
    role: $Enums.user_role | null
    displayName: string | null
    phone: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type Account_userCountAggregateOutputType = {
    id: number
    account: number
    password: number
    email: number
    role: number
    displayName: number
    phone: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type Account_userMinAggregateInputType = {
    id?: true
    account?: true
    password?: true
    email?: true
    role?: true
    displayName?: true
    phone?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type Account_userMaxAggregateInputType = {
    id?: true
    account?: true
    password?: true
    email?: true
    role?: true
    displayName?: true
    phone?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type Account_userCountAggregateInputType = {
    id?: true
    account?: true
    password?: true
    email?: true
    role?: true
    displayName?: true
    phone?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type Account_userAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which account_user to aggregate.
     */
    where?: account_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of account_users to fetch.
     */
    orderBy?: account_userOrderByWithRelationInput | account_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: account_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` account_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` account_users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned account_users
    **/
    _count?: true | Account_userCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Account_userMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Account_userMaxAggregateInputType
  }

  export type GetAccount_userAggregateType<T extends Account_userAggregateArgs> = {
        [P in keyof T & keyof AggregateAccount_user]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAccount_user[P]>
      : GetScalarType<T[P], AggregateAccount_user[P]>
  }




  export type account_userGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: account_userWhereInput
    orderBy?: account_userOrderByWithAggregationInput | account_userOrderByWithAggregationInput[]
    by: Account_userScalarFieldEnum[] | Account_userScalarFieldEnum
    having?: account_userScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Account_userCountAggregateInputType | true
    _min?: Account_userMinAggregateInputType
    _max?: Account_userMaxAggregateInputType
  }

  export type Account_userGroupByOutputType = {
    id: string
    account: string
    password: string
    email: string
    role: $Enums.user_role
    displayName: string
    phone: string | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: Account_userCountAggregateOutputType | null
    _min: Account_userMinAggregateOutputType | null
    _max: Account_userMaxAggregateOutputType | null
  }

  type GetAccount_userGroupByPayload<T extends account_userGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Account_userGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Account_userGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Account_userGroupByOutputType[P]>
            : GetScalarType<T[P], Account_userGroupByOutputType[P]>
        }
      >
    >


  export type account_userSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    account?: boolean
    password?: boolean
    email?: boolean
    role?: boolean
    displayName?: boolean
    phone?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdOrders?: boolean | account_user$createdOrdersArgs<ExtArgs>
    _count?: boolean | Account_userCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account_user"]>



  export type account_userSelectScalar = {
    id?: boolean
    account?: boolean
    password?: boolean
    email?: boolean
    role?: boolean
    displayName?: boolean
    phone?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type account_userOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "account" | "password" | "email" | "role" | "displayName" | "phone" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["account_user"]>
  export type account_userInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdOrders?: boolean | account_user$createdOrdersArgs<ExtArgs>
    _count?: boolean | Account_userCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $account_userPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "account_user"
    objects: {
      createdOrders: Prisma.$sale_orderPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      account: string
      password: string
      email: string
      role: $Enums.user_role
      displayName: string
      phone: string | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["account_user"]>
    composites: {}
  }

  type account_userGetPayload<S extends boolean | null | undefined | account_userDefaultArgs> = $Result.GetResult<Prisma.$account_userPayload, S>

  type account_userCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<account_userFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Account_userCountAggregateInputType | true
    }

  export interface account_userDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['account_user'], meta: { name: 'account_user' } }
    /**
     * Find zero or one Account_user that matches the filter.
     * @param {account_userFindUniqueArgs} args - Arguments to find a Account_user
     * @example
     * // Get one Account_user
     * const account_user = await prisma.account_user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends account_userFindUniqueArgs>(args: SelectSubset<T, account_userFindUniqueArgs<ExtArgs>>): Prisma__account_userClient<$Result.GetResult<Prisma.$account_userPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Account_user that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {account_userFindUniqueOrThrowArgs} args - Arguments to find a Account_user
     * @example
     * // Get one Account_user
     * const account_user = await prisma.account_user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends account_userFindUniqueOrThrowArgs>(args: SelectSubset<T, account_userFindUniqueOrThrowArgs<ExtArgs>>): Prisma__account_userClient<$Result.GetResult<Prisma.$account_userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account_user that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {account_userFindFirstArgs} args - Arguments to find a Account_user
     * @example
     * // Get one Account_user
     * const account_user = await prisma.account_user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends account_userFindFirstArgs>(args?: SelectSubset<T, account_userFindFirstArgs<ExtArgs>>): Prisma__account_userClient<$Result.GetResult<Prisma.$account_userPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account_user that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {account_userFindFirstOrThrowArgs} args - Arguments to find a Account_user
     * @example
     * // Get one Account_user
     * const account_user = await prisma.account_user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends account_userFindFirstOrThrowArgs>(args?: SelectSubset<T, account_userFindFirstOrThrowArgs<ExtArgs>>): Prisma__account_userClient<$Result.GetResult<Prisma.$account_userPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Account_users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {account_userFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Account_users
     * const account_users = await prisma.account_user.findMany()
     * 
     * // Get first 10 Account_users
     * const account_users = await prisma.account_user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const account_userWithIdOnly = await prisma.account_user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends account_userFindManyArgs>(args?: SelectSubset<T, account_userFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$account_userPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Account_user.
     * @param {account_userCreateArgs} args - Arguments to create a Account_user.
     * @example
     * // Create one Account_user
     * const Account_user = await prisma.account_user.create({
     *   data: {
     *     // ... data to create a Account_user
     *   }
     * })
     * 
     */
    create<T extends account_userCreateArgs>(args: SelectSubset<T, account_userCreateArgs<ExtArgs>>): Prisma__account_userClient<$Result.GetResult<Prisma.$account_userPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Account_users.
     * @param {account_userCreateManyArgs} args - Arguments to create many Account_users.
     * @example
     * // Create many Account_users
     * const account_user = await prisma.account_user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends account_userCreateManyArgs>(args?: SelectSubset<T, account_userCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Account_user.
     * @param {account_userDeleteArgs} args - Arguments to delete one Account_user.
     * @example
     * // Delete one Account_user
     * const Account_user = await prisma.account_user.delete({
     *   where: {
     *     // ... filter to delete one Account_user
     *   }
     * })
     * 
     */
    delete<T extends account_userDeleteArgs>(args: SelectSubset<T, account_userDeleteArgs<ExtArgs>>): Prisma__account_userClient<$Result.GetResult<Prisma.$account_userPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Account_user.
     * @param {account_userUpdateArgs} args - Arguments to update one Account_user.
     * @example
     * // Update one Account_user
     * const account_user = await prisma.account_user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends account_userUpdateArgs>(args: SelectSubset<T, account_userUpdateArgs<ExtArgs>>): Prisma__account_userClient<$Result.GetResult<Prisma.$account_userPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Account_users.
     * @param {account_userDeleteManyArgs} args - Arguments to filter Account_users to delete.
     * @example
     * // Delete a few Account_users
     * const { count } = await prisma.account_user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends account_userDeleteManyArgs>(args?: SelectSubset<T, account_userDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Account_users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {account_userUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Account_users
     * const account_user = await prisma.account_user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends account_userUpdateManyArgs>(args: SelectSubset<T, account_userUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Account_user.
     * @param {account_userUpsertArgs} args - Arguments to update or create a Account_user.
     * @example
     * // Update or create a Account_user
     * const account_user = await prisma.account_user.upsert({
     *   create: {
     *     // ... data to create a Account_user
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Account_user we want to update
     *   }
     * })
     */
    upsert<T extends account_userUpsertArgs>(args: SelectSubset<T, account_userUpsertArgs<ExtArgs>>): Prisma__account_userClient<$Result.GetResult<Prisma.$account_userPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Account_users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {account_userCountArgs} args - Arguments to filter Account_users to count.
     * @example
     * // Count the number of Account_users
     * const count = await prisma.account_user.count({
     *   where: {
     *     // ... the filter for the Account_users we want to count
     *   }
     * })
    **/
    count<T extends account_userCountArgs>(
      args?: Subset<T, account_userCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Account_userCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Account_user.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Account_userAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Account_userAggregateArgs>(args: Subset<T, Account_userAggregateArgs>): Prisma.PrismaPromise<GetAccount_userAggregateType<T>>

    /**
     * Group by Account_user.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {account_userGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends account_userGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: account_userGroupByArgs['orderBy'] }
        : { orderBy?: account_userGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, account_userGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccount_userGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the account_user model
   */
  readonly fields: account_userFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for account_user.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__account_userClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    createdOrders<T extends account_user$createdOrdersArgs<ExtArgs> = {}>(args?: Subset<T, account_user$createdOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the account_user model
   */
  interface account_userFieldRefs {
    readonly id: FieldRef<"account_user", 'String'>
    readonly account: FieldRef<"account_user", 'String'>
    readonly password: FieldRef<"account_user", 'String'>
    readonly email: FieldRef<"account_user", 'String'>
    readonly role: FieldRef<"account_user", 'user_role'>
    readonly displayName: FieldRef<"account_user", 'String'>
    readonly phone: FieldRef<"account_user", 'String'>
    readonly isActive: FieldRef<"account_user", 'Boolean'>
    readonly createdAt: FieldRef<"account_user", 'DateTime'>
    readonly updatedAt: FieldRef<"account_user", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * account_user findUnique
   */
  export type account_userFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the account_user
     */
    select?: account_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the account_user
     */
    omit?: account_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: account_userInclude<ExtArgs> | null
    /**
     * Filter, which account_user to fetch.
     */
    where: account_userWhereUniqueInput
  }

  /**
   * account_user findUniqueOrThrow
   */
  export type account_userFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the account_user
     */
    select?: account_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the account_user
     */
    omit?: account_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: account_userInclude<ExtArgs> | null
    /**
     * Filter, which account_user to fetch.
     */
    where: account_userWhereUniqueInput
  }

  /**
   * account_user findFirst
   */
  export type account_userFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the account_user
     */
    select?: account_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the account_user
     */
    omit?: account_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: account_userInclude<ExtArgs> | null
    /**
     * Filter, which account_user to fetch.
     */
    where?: account_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of account_users to fetch.
     */
    orderBy?: account_userOrderByWithRelationInput | account_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for account_users.
     */
    cursor?: account_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` account_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` account_users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of account_users.
     */
    distinct?: Account_userScalarFieldEnum | Account_userScalarFieldEnum[]
  }

  /**
   * account_user findFirstOrThrow
   */
  export type account_userFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the account_user
     */
    select?: account_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the account_user
     */
    omit?: account_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: account_userInclude<ExtArgs> | null
    /**
     * Filter, which account_user to fetch.
     */
    where?: account_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of account_users to fetch.
     */
    orderBy?: account_userOrderByWithRelationInput | account_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for account_users.
     */
    cursor?: account_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` account_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` account_users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of account_users.
     */
    distinct?: Account_userScalarFieldEnum | Account_userScalarFieldEnum[]
  }

  /**
   * account_user findMany
   */
  export type account_userFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the account_user
     */
    select?: account_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the account_user
     */
    omit?: account_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: account_userInclude<ExtArgs> | null
    /**
     * Filter, which account_users to fetch.
     */
    where?: account_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of account_users to fetch.
     */
    orderBy?: account_userOrderByWithRelationInput | account_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing account_users.
     */
    cursor?: account_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` account_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` account_users.
     */
    skip?: number
    distinct?: Account_userScalarFieldEnum | Account_userScalarFieldEnum[]
  }

  /**
   * account_user create
   */
  export type account_userCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the account_user
     */
    select?: account_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the account_user
     */
    omit?: account_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: account_userInclude<ExtArgs> | null
    /**
     * The data needed to create a account_user.
     */
    data: XOR<account_userCreateInput, account_userUncheckedCreateInput>
  }

  /**
   * account_user createMany
   */
  export type account_userCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many account_users.
     */
    data: account_userCreateManyInput | account_userCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * account_user update
   */
  export type account_userUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the account_user
     */
    select?: account_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the account_user
     */
    omit?: account_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: account_userInclude<ExtArgs> | null
    /**
     * The data needed to update a account_user.
     */
    data: XOR<account_userUpdateInput, account_userUncheckedUpdateInput>
    /**
     * Choose, which account_user to update.
     */
    where: account_userWhereUniqueInput
  }

  /**
   * account_user updateMany
   */
  export type account_userUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update account_users.
     */
    data: XOR<account_userUpdateManyMutationInput, account_userUncheckedUpdateManyInput>
    /**
     * Filter which account_users to update
     */
    where?: account_userWhereInput
    /**
     * Limit how many account_users to update.
     */
    limit?: number
  }

  /**
   * account_user upsert
   */
  export type account_userUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the account_user
     */
    select?: account_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the account_user
     */
    omit?: account_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: account_userInclude<ExtArgs> | null
    /**
     * The filter to search for the account_user to update in case it exists.
     */
    where: account_userWhereUniqueInput
    /**
     * In case the account_user found by the `where` argument doesn't exist, create a new account_user with this data.
     */
    create: XOR<account_userCreateInput, account_userUncheckedCreateInput>
    /**
     * In case the account_user was found with the provided `where` argument, update it with this data.
     */
    update: XOR<account_userUpdateInput, account_userUncheckedUpdateInput>
  }

  /**
   * account_user delete
   */
  export type account_userDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the account_user
     */
    select?: account_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the account_user
     */
    omit?: account_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: account_userInclude<ExtArgs> | null
    /**
     * Filter which account_user to delete.
     */
    where: account_userWhereUniqueInput
  }

  /**
   * account_user deleteMany
   */
  export type account_userDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which account_users to delete
     */
    where?: account_userWhereInput
    /**
     * Limit how many account_users to delete.
     */
    limit?: number
  }

  /**
   * account_user.createdOrders
   */
  export type account_user$createdOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    where?: sale_orderWhereInput
    orderBy?: sale_orderOrderByWithRelationInput | sale_orderOrderByWithRelationInput[]
    cursor?: sale_orderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Sale_orderScalarFieldEnum | Sale_orderScalarFieldEnum[]
  }

  /**
   * account_user without action
   */
  export type account_userDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the account_user
     */
    select?: account_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the account_user
     */
    omit?: account_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: account_userInclude<ExtArgs> | null
  }


  /**
   * Model customer
   */

  export type AggregateCustomer = {
    _count: CustomerCountAggregateOutputType | null
    _avg: CustomerAvgAggregateOutputType | null
    _sum: CustomerSumAggregateOutputType | null
    _min: CustomerMinAggregateOutputType | null
    _max: CustomerMaxAggregateOutputType | null
  }

  export type CustomerAvgAggregateOutputType = {
    loyaltyPoints: number | null
    visitCount: number | null
  }

  export type CustomerSumAggregateOutputType = {
    loyaltyPoints: number | null
    visitCount: number | null
  }

  export type CustomerMinAggregateOutputType = {
    id: string | null
    name: string | null
    phone: string | null
    email: string | null
    dietaryNotesText: string | null
    paymentPreference: $Enums.payment_method | null
    loyaltyPoints: number | null
    visitCount: number | null
    lastVisitAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CustomerMaxAggregateOutputType = {
    id: string | null
    name: string | null
    phone: string | null
    email: string | null
    dietaryNotesText: string | null
    paymentPreference: $Enums.payment_method | null
    loyaltyPoints: number | null
    visitCount: number | null
    lastVisitAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CustomerCountAggregateOutputType = {
    id: number
    name: number
    phone: number
    email: number
    dietaryNotesText: number
    dietaryTags: number
    paymentPreference: number
    loyaltyPoints: number
    visitCount: number
    lastVisitAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CustomerAvgAggregateInputType = {
    loyaltyPoints?: true
    visitCount?: true
  }

  export type CustomerSumAggregateInputType = {
    loyaltyPoints?: true
    visitCount?: true
  }

  export type CustomerMinAggregateInputType = {
    id?: true
    name?: true
    phone?: true
    email?: true
    dietaryNotesText?: true
    paymentPreference?: true
    loyaltyPoints?: true
    visitCount?: true
    lastVisitAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CustomerMaxAggregateInputType = {
    id?: true
    name?: true
    phone?: true
    email?: true
    dietaryNotesText?: true
    paymentPreference?: true
    loyaltyPoints?: true
    visitCount?: true
    lastVisitAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CustomerCountAggregateInputType = {
    id?: true
    name?: true
    phone?: true
    email?: true
    dietaryNotesText?: true
    dietaryTags?: true
    paymentPreference?: true
    loyaltyPoints?: true
    visitCount?: true
    lastVisitAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CustomerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which customer to aggregate.
     */
    where?: customerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customers to fetch.
     */
    orderBy?: customerOrderByWithRelationInput | customerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: customerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned customers
    **/
    _count?: true | CustomerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CustomerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CustomerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CustomerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CustomerMaxAggregateInputType
  }

  export type GetCustomerAggregateType<T extends CustomerAggregateArgs> = {
        [P in keyof T & keyof AggregateCustomer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCustomer[P]>
      : GetScalarType<T[P], AggregateCustomer[P]>
  }




  export type customerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: customerWhereInput
    orderBy?: customerOrderByWithAggregationInput | customerOrderByWithAggregationInput[]
    by: CustomerScalarFieldEnum[] | CustomerScalarFieldEnum
    having?: customerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CustomerCountAggregateInputType | true
    _avg?: CustomerAvgAggregateInputType
    _sum?: CustomerSumAggregateInputType
    _min?: CustomerMinAggregateInputType
    _max?: CustomerMaxAggregateInputType
  }

  export type CustomerGroupByOutputType = {
    id: string
    name: string
    phone: string
    email: string | null
    dietaryNotesText: string | null
    dietaryTags: JsonValue | null
    paymentPreference: $Enums.payment_method | null
    loyaltyPoints: number
    visitCount: number
    lastVisitAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: CustomerCountAggregateOutputType | null
    _avg: CustomerAvgAggregateOutputType | null
    _sum: CustomerSumAggregateOutputType | null
    _min: CustomerMinAggregateOutputType | null
    _max: CustomerMaxAggregateOutputType | null
  }

  type GetCustomerGroupByPayload<T extends customerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CustomerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CustomerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CustomerGroupByOutputType[P]>
            : GetScalarType<T[P], CustomerGroupByOutputType[P]>
        }
      >
    >


  export type customerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    phone?: boolean
    email?: boolean
    dietaryNotesText?: boolean
    dietaryTags?: boolean
    paymentPreference?: boolean
    loyaltyPoints?: boolean
    visitCount?: boolean
    lastVisitAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    orders?: boolean | customer$ordersArgs<ExtArgs>
    loyaltyLedgers?: boolean | customer$loyaltyLedgersArgs<ExtArgs>
    smsFeedbacks?: boolean | customer$smsFeedbacksArgs<ExtArgs>
    _count?: boolean | CustomerCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["customer"]>



  export type customerSelectScalar = {
    id?: boolean
    name?: boolean
    phone?: boolean
    email?: boolean
    dietaryNotesText?: boolean
    dietaryTags?: boolean
    paymentPreference?: boolean
    loyaltyPoints?: boolean
    visitCount?: boolean
    lastVisitAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type customerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "phone" | "email" | "dietaryNotesText" | "dietaryTags" | "paymentPreference" | "loyaltyPoints" | "visitCount" | "lastVisitAt" | "createdAt" | "updatedAt", ExtArgs["result"]["customer"]>
  export type customerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | customer$ordersArgs<ExtArgs>
    loyaltyLedgers?: boolean | customer$loyaltyLedgersArgs<ExtArgs>
    smsFeedbacks?: boolean | customer$smsFeedbacksArgs<ExtArgs>
    _count?: boolean | CustomerCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $customerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "customer"
    objects: {
      orders: Prisma.$sale_orderPayload<ExtArgs>[]
      loyaltyLedgers: Prisma.$loyalty_ledgerPayload<ExtArgs>[]
      smsFeedbacks: Prisma.$sms_feedbackPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      phone: string
      email: string | null
      dietaryNotesText: string | null
      dietaryTags: Prisma.JsonValue | null
      paymentPreference: $Enums.payment_method | null
      loyaltyPoints: number
      visitCount: number
      lastVisitAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["customer"]>
    composites: {}
  }

  type customerGetPayload<S extends boolean | null | undefined | customerDefaultArgs> = $Result.GetResult<Prisma.$customerPayload, S>

  type customerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<customerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CustomerCountAggregateInputType | true
    }

  export interface customerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['customer'], meta: { name: 'customer' } }
    /**
     * Find zero or one Customer that matches the filter.
     * @param {customerFindUniqueArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends customerFindUniqueArgs>(args: SelectSubset<T, customerFindUniqueArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Customer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {customerFindUniqueOrThrowArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends customerFindUniqueOrThrowArgs>(args: SelectSubset<T, customerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerFindFirstArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends customerFindFirstArgs>(args?: SelectSubset<T, customerFindFirstArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerFindFirstOrThrowArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends customerFindFirstOrThrowArgs>(args?: SelectSubset<T, customerFindFirstOrThrowArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Customers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Customers
     * const customers = await prisma.customer.findMany()
     * 
     * // Get first 10 Customers
     * const customers = await prisma.customer.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const customerWithIdOnly = await prisma.customer.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends customerFindManyArgs>(args?: SelectSubset<T, customerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Customer.
     * @param {customerCreateArgs} args - Arguments to create a Customer.
     * @example
     * // Create one Customer
     * const Customer = await prisma.customer.create({
     *   data: {
     *     // ... data to create a Customer
     *   }
     * })
     * 
     */
    create<T extends customerCreateArgs>(args: SelectSubset<T, customerCreateArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Customers.
     * @param {customerCreateManyArgs} args - Arguments to create many Customers.
     * @example
     * // Create many Customers
     * const customer = await prisma.customer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends customerCreateManyArgs>(args?: SelectSubset<T, customerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Customer.
     * @param {customerDeleteArgs} args - Arguments to delete one Customer.
     * @example
     * // Delete one Customer
     * const Customer = await prisma.customer.delete({
     *   where: {
     *     // ... filter to delete one Customer
     *   }
     * })
     * 
     */
    delete<T extends customerDeleteArgs>(args: SelectSubset<T, customerDeleteArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Customer.
     * @param {customerUpdateArgs} args - Arguments to update one Customer.
     * @example
     * // Update one Customer
     * const customer = await prisma.customer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends customerUpdateArgs>(args: SelectSubset<T, customerUpdateArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Customers.
     * @param {customerDeleteManyArgs} args - Arguments to filter Customers to delete.
     * @example
     * // Delete a few Customers
     * const { count } = await prisma.customer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends customerDeleteManyArgs>(args?: SelectSubset<T, customerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Customers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Customers
     * const customer = await prisma.customer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends customerUpdateManyArgs>(args: SelectSubset<T, customerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Customer.
     * @param {customerUpsertArgs} args - Arguments to update or create a Customer.
     * @example
     * // Update or create a Customer
     * const customer = await prisma.customer.upsert({
     *   create: {
     *     // ... data to create a Customer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Customer we want to update
     *   }
     * })
     */
    upsert<T extends customerUpsertArgs>(args: SelectSubset<T, customerUpsertArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Customers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerCountArgs} args - Arguments to filter Customers to count.
     * @example
     * // Count the number of Customers
     * const count = await prisma.customer.count({
     *   where: {
     *     // ... the filter for the Customers we want to count
     *   }
     * })
    **/
    count<T extends customerCountArgs>(
      args?: Subset<T, customerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CustomerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Customer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CustomerAggregateArgs>(args: Subset<T, CustomerAggregateArgs>): Prisma.PrismaPromise<GetCustomerAggregateType<T>>

    /**
     * Group by Customer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {customerGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends customerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: customerGroupByArgs['orderBy'] }
        : { orderBy?: customerGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, customerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCustomerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the customer model
   */
  readonly fields: customerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for customer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__customerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    orders<T extends customer$ordersArgs<ExtArgs> = {}>(args?: Subset<T, customer$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    loyaltyLedgers<T extends customer$loyaltyLedgersArgs<ExtArgs> = {}>(args?: Subset<T, customer$loyaltyLedgersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    smsFeedbacks<T extends customer$smsFeedbacksArgs<ExtArgs> = {}>(args?: Subset<T, customer$smsFeedbacksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sms_feedbackPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the customer model
   */
  interface customerFieldRefs {
    readonly id: FieldRef<"customer", 'String'>
    readonly name: FieldRef<"customer", 'String'>
    readonly phone: FieldRef<"customer", 'String'>
    readonly email: FieldRef<"customer", 'String'>
    readonly dietaryNotesText: FieldRef<"customer", 'String'>
    readonly dietaryTags: FieldRef<"customer", 'Json'>
    readonly paymentPreference: FieldRef<"customer", 'payment_method'>
    readonly loyaltyPoints: FieldRef<"customer", 'Int'>
    readonly visitCount: FieldRef<"customer", 'Int'>
    readonly lastVisitAt: FieldRef<"customer", 'DateTime'>
    readonly createdAt: FieldRef<"customer", 'DateTime'>
    readonly updatedAt: FieldRef<"customer", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * customer findUnique
   */
  export type customerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter, which customer to fetch.
     */
    where: customerWhereUniqueInput
  }

  /**
   * customer findUniqueOrThrow
   */
  export type customerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter, which customer to fetch.
     */
    where: customerWhereUniqueInput
  }

  /**
   * customer findFirst
   */
  export type customerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter, which customer to fetch.
     */
    where?: customerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customers to fetch.
     */
    orderBy?: customerOrderByWithRelationInput | customerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for customers.
     */
    cursor?: customerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of customers.
     */
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * customer findFirstOrThrow
   */
  export type customerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter, which customer to fetch.
     */
    where?: customerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customers to fetch.
     */
    orderBy?: customerOrderByWithRelationInput | customerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for customers.
     */
    cursor?: customerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of customers.
     */
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * customer findMany
   */
  export type customerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter, which customers to fetch.
     */
    where?: customerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of customers to fetch.
     */
    orderBy?: customerOrderByWithRelationInput | customerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing customers.
     */
    cursor?: customerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` customers.
     */
    skip?: number
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * customer create
   */
  export type customerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * The data needed to create a customer.
     */
    data: XOR<customerCreateInput, customerUncheckedCreateInput>
  }

  /**
   * customer createMany
   */
  export type customerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many customers.
     */
    data: customerCreateManyInput | customerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * customer update
   */
  export type customerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * The data needed to update a customer.
     */
    data: XOR<customerUpdateInput, customerUncheckedUpdateInput>
    /**
     * Choose, which customer to update.
     */
    where: customerWhereUniqueInput
  }

  /**
   * customer updateMany
   */
  export type customerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update customers.
     */
    data: XOR<customerUpdateManyMutationInput, customerUncheckedUpdateManyInput>
    /**
     * Filter which customers to update
     */
    where?: customerWhereInput
    /**
     * Limit how many customers to update.
     */
    limit?: number
  }

  /**
   * customer upsert
   */
  export type customerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * The filter to search for the customer to update in case it exists.
     */
    where: customerWhereUniqueInput
    /**
     * In case the customer found by the `where` argument doesn't exist, create a new customer with this data.
     */
    create: XOR<customerCreateInput, customerUncheckedCreateInput>
    /**
     * In case the customer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<customerUpdateInput, customerUncheckedUpdateInput>
  }

  /**
   * customer delete
   */
  export type customerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    /**
     * Filter which customer to delete.
     */
    where: customerWhereUniqueInput
  }

  /**
   * customer deleteMany
   */
  export type customerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which customers to delete
     */
    where?: customerWhereInput
    /**
     * Limit how many customers to delete.
     */
    limit?: number
  }

  /**
   * customer.orders
   */
  export type customer$ordersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    where?: sale_orderWhereInput
    orderBy?: sale_orderOrderByWithRelationInput | sale_orderOrderByWithRelationInput[]
    cursor?: sale_orderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Sale_orderScalarFieldEnum | Sale_orderScalarFieldEnum[]
  }

  /**
   * customer.loyaltyLedgers
   */
  export type customer$loyaltyLedgersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    where?: loyalty_ledgerWhereInput
    orderBy?: loyalty_ledgerOrderByWithRelationInput | loyalty_ledgerOrderByWithRelationInput[]
    cursor?: loyalty_ledgerWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Loyalty_ledgerScalarFieldEnum | Loyalty_ledgerScalarFieldEnum[]
  }

  /**
   * customer.smsFeedbacks
   */
  export type customer$smsFeedbacksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
    where?: sms_feedbackWhereInput
    orderBy?: sms_feedbackOrderByWithRelationInput | sms_feedbackOrderByWithRelationInput[]
    cursor?: sms_feedbackWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Sms_feedbackScalarFieldEnum | Sms_feedbackScalarFieldEnum[]
  }

  /**
   * customer without action
   */
  export type customerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
  }


  /**
   * Model sale_order
   */

  export type AggregateSale_order = {
    _count: Sale_orderCountAggregateOutputType | null
    _avg: Sale_orderAvgAggregateOutputType | null
    _sum: Sale_orderSumAggregateOutputType | null
    _min: Sale_orderMinAggregateOutputType | null
    _max: Sale_orderMaxAggregateOutputType | null
  }

  export type Sale_orderAvgAggregateOutputType = {
    subtotalPrice: Decimal | null
    rewardDiscountPrice: Decimal | null
    totalPrice: Decimal | null
    loyaltyPointsEarned: number | null
    loyaltyPointsRedeemed: number | null
  }

  export type Sale_orderSumAggregateOutputType = {
    subtotalPrice: Decimal | null
    rewardDiscountPrice: Decimal | null
    totalPrice: Decimal | null
    loyaltyPointsEarned: number | null
    loyaltyPointsRedeemed: number | null
  }

  export type Sale_orderMinAggregateOutputType = {
    id: string | null
    orderNumber: string | null
    customerId: string | null
    createdById: string | null
    status: $Enums.order_status | null
    paymentMethod: $Enums.payment_method | null
    subtotalPrice: Decimal | null
    rewardDiscountPrice: Decimal | null
    totalPrice: Decimal | null
    rewardApplied: boolean | null
    loyaltyPointsEarned: number | null
    loyaltyPointsRedeemed: number | null
    buildTitle: string | null
    createdAt: Date | null
    updatedAt: Date | null
    completedAt: Date | null
    cancelledAt: Date | null
  }

  export type Sale_orderMaxAggregateOutputType = {
    id: string | null
    orderNumber: string | null
    customerId: string | null
    createdById: string | null
    status: $Enums.order_status | null
    paymentMethod: $Enums.payment_method | null
    subtotalPrice: Decimal | null
    rewardDiscountPrice: Decimal | null
    totalPrice: Decimal | null
    rewardApplied: boolean | null
    loyaltyPointsEarned: number | null
    loyaltyPointsRedeemed: number | null
    buildTitle: string | null
    createdAt: Date | null
    updatedAt: Date | null
    completedAt: Date | null
    cancelledAt: Date | null
  }

  export type Sale_orderCountAggregateOutputType = {
    id: number
    orderNumber: number
    customerId: number
    createdById: number
    status: number
    paymentMethod: number
    subtotalPrice: number
    rewardDiscountPrice: number
    totalPrice: number
    rewardApplied: number
    loyaltyPointsEarned: number
    loyaltyPointsRedeemed: number
    buildTitle: number
    customerSnapshot: number
    pricingSnapshot: number
    createdAt: number
    updatedAt: number
    completedAt: number
    cancelledAt: number
    _all: number
  }


  export type Sale_orderAvgAggregateInputType = {
    subtotalPrice?: true
    rewardDiscountPrice?: true
    totalPrice?: true
    loyaltyPointsEarned?: true
    loyaltyPointsRedeemed?: true
  }

  export type Sale_orderSumAggregateInputType = {
    subtotalPrice?: true
    rewardDiscountPrice?: true
    totalPrice?: true
    loyaltyPointsEarned?: true
    loyaltyPointsRedeemed?: true
  }

  export type Sale_orderMinAggregateInputType = {
    id?: true
    orderNumber?: true
    customerId?: true
    createdById?: true
    status?: true
    paymentMethod?: true
    subtotalPrice?: true
    rewardDiscountPrice?: true
    totalPrice?: true
    rewardApplied?: true
    loyaltyPointsEarned?: true
    loyaltyPointsRedeemed?: true
    buildTitle?: true
    createdAt?: true
    updatedAt?: true
    completedAt?: true
    cancelledAt?: true
  }

  export type Sale_orderMaxAggregateInputType = {
    id?: true
    orderNumber?: true
    customerId?: true
    createdById?: true
    status?: true
    paymentMethod?: true
    subtotalPrice?: true
    rewardDiscountPrice?: true
    totalPrice?: true
    rewardApplied?: true
    loyaltyPointsEarned?: true
    loyaltyPointsRedeemed?: true
    buildTitle?: true
    createdAt?: true
    updatedAt?: true
    completedAt?: true
    cancelledAt?: true
  }

  export type Sale_orderCountAggregateInputType = {
    id?: true
    orderNumber?: true
    customerId?: true
    createdById?: true
    status?: true
    paymentMethod?: true
    subtotalPrice?: true
    rewardDiscountPrice?: true
    totalPrice?: true
    rewardApplied?: true
    loyaltyPointsEarned?: true
    loyaltyPointsRedeemed?: true
    buildTitle?: true
    customerSnapshot?: true
    pricingSnapshot?: true
    createdAt?: true
    updatedAt?: true
    completedAt?: true
    cancelledAt?: true
    _all?: true
  }

  export type Sale_orderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which sale_order to aggregate.
     */
    where?: sale_orderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sale_orders to fetch.
     */
    orderBy?: sale_orderOrderByWithRelationInput | sale_orderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: sale_orderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sale_orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sale_orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned sale_orders
    **/
    _count?: true | Sale_orderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Sale_orderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Sale_orderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Sale_orderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Sale_orderMaxAggregateInputType
  }

  export type GetSale_orderAggregateType<T extends Sale_orderAggregateArgs> = {
        [P in keyof T & keyof AggregateSale_order]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSale_order[P]>
      : GetScalarType<T[P], AggregateSale_order[P]>
  }




  export type sale_orderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: sale_orderWhereInput
    orderBy?: sale_orderOrderByWithAggregationInput | sale_orderOrderByWithAggregationInput[]
    by: Sale_orderScalarFieldEnum[] | Sale_orderScalarFieldEnum
    having?: sale_orderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Sale_orderCountAggregateInputType | true
    _avg?: Sale_orderAvgAggregateInputType
    _sum?: Sale_orderSumAggregateInputType
    _min?: Sale_orderMinAggregateInputType
    _max?: Sale_orderMaxAggregateInputType
  }

  export type Sale_orderGroupByOutputType = {
    id: string
    orderNumber: string
    customerId: string | null
    createdById: string
    status: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal
    rewardDiscountPrice: Decimal
    totalPrice: Decimal
    rewardApplied: boolean
    loyaltyPointsEarned: number
    loyaltyPointsRedeemed: number
    buildTitle: string
    customerSnapshot: JsonValue | null
    pricingSnapshot: JsonValue
    createdAt: Date
    updatedAt: Date
    completedAt: Date | null
    cancelledAt: Date | null
    _count: Sale_orderCountAggregateOutputType | null
    _avg: Sale_orderAvgAggregateOutputType | null
    _sum: Sale_orderSumAggregateOutputType | null
    _min: Sale_orderMinAggregateOutputType | null
    _max: Sale_orderMaxAggregateOutputType | null
  }

  type GetSale_orderGroupByPayload<T extends sale_orderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Sale_orderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Sale_orderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Sale_orderGroupByOutputType[P]>
            : GetScalarType<T[P], Sale_orderGroupByOutputType[P]>
        }
      >
    >


  export type sale_orderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderNumber?: boolean
    customerId?: boolean
    createdById?: boolean
    status?: boolean
    paymentMethod?: boolean
    subtotalPrice?: boolean
    rewardDiscountPrice?: boolean
    totalPrice?: boolean
    rewardApplied?: boolean
    loyaltyPointsEarned?: boolean
    loyaltyPointsRedeemed?: boolean
    buildTitle?: boolean
    customerSnapshot?: boolean
    pricingSnapshot?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    completedAt?: boolean
    cancelledAt?: boolean
    customer?: boolean | sale_order$customerArgs<ExtArgs>
    createdBy?: boolean | account_userDefaultArgs<ExtArgs>
    items?: boolean | sale_order$itemsArgs<ExtArgs>
    loyaltyLedgers?: boolean | sale_order$loyaltyLedgersArgs<ExtArgs>
    locationContexts?: boolean | sale_order$locationContextsArgs<ExtArgs>
    _count?: boolean | Sale_orderCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sale_order"]>



  export type sale_orderSelectScalar = {
    id?: boolean
    orderNumber?: boolean
    customerId?: boolean
    createdById?: boolean
    status?: boolean
    paymentMethod?: boolean
    subtotalPrice?: boolean
    rewardDiscountPrice?: boolean
    totalPrice?: boolean
    rewardApplied?: boolean
    loyaltyPointsEarned?: boolean
    loyaltyPointsRedeemed?: boolean
    buildTitle?: boolean
    customerSnapshot?: boolean
    pricingSnapshot?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    completedAt?: boolean
    cancelledAt?: boolean
  }

  export type sale_orderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderNumber" | "customerId" | "createdById" | "status" | "paymentMethod" | "subtotalPrice" | "rewardDiscountPrice" | "totalPrice" | "rewardApplied" | "loyaltyPointsEarned" | "loyaltyPointsRedeemed" | "buildTitle" | "customerSnapshot" | "pricingSnapshot" | "createdAt" | "updatedAt" | "completedAt" | "cancelledAt", ExtArgs["result"]["sale_order"]>
  export type sale_orderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | sale_order$customerArgs<ExtArgs>
    createdBy?: boolean | account_userDefaultArgs<ExtArgs>
    items?: boolean | sale_order$itemsArgs<ExtArgs>
    loyaltyLedgers?: boolean | sale_order$loyaltyLedgersArgs<ExtArgs>
    locationContexts?: boolean | sale_order$locationContextsArgs<ExtArgs>
    _count?: boolean | Sale_orderCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $sale_orderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "sale_order"
    objects: {
      customer: Prisma.$customerPayload<ExtArgs> | null
      createdBy: Prisma.$account_userPayload<ExtArgs>
      items: Prisma.$sale_order_itemPayload<ExtArgs>[]
      loyaltyLedgers: Prisma.$loyalty_ledgerPayload<ExtArgs>[]
      locationContexts: Prisma.$location_contextPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderNumber: string
      customerId: string | null
      createdById: string
      status: $Enums.order_status
      paymentMethod: $Enums.payment_method
      subtotalPrice: Prisma.Decimal
      rewardDiscountPrice: Prisma.Decimal
      totalPrice: Prisma.Decimal
      rewardApplied: boolean
      loyaltyPointsEarned: number
      loyaltyPointsRedeemed: number
      buildTitle: string
      customerSnapshot: Prisma.JsonValue | null
      pricingSnapshot: Prisma.JsonValue
      createdAt: Date
      updatedAt: Date
      completedAt: Date | null
      cancelledAt: Date | null
    }, ExtArgs["result"]["sale_order"]>
    composites: {}
  }

  type sale_orderGetPayload<S extends boolean | null | undefined | sale_orderDefaultArgs> = $Result.GetResult<Prisma.$sale_orderPayload, S>

  type sale_orderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<sale_orderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Sale_orderCountAggregateInputType | true
    }

  export interface sale_orderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['sale_order'], meta: { name: 'sale_order' } }
    /**
     * Find zero or one Sale_order that matches the filter.
     * @param {sale_orderFindUniqueArgs} args - Arguments to find a Sale_order
     * @example
     * // Get one Sale_order
     * const sale_order = await prisma.sale_order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends sale_orderFindUniqueArgs>(args: SelectSubset<T, sale_orderFindUniqueArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Sale_order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {sale_orderFindUniqueOrThrowArgs} args - Arguments to find a Sale_order
     * @example
     * // Get one Sale_order
     * const sale_order = await prisma.sale_order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends sale_orderFindUniqueOrThrowArgs>(args: SelectSubset<T, sale_orderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sale_order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_orderFindFirstArgs} args - Arguments to find a Sale_order
     * @example
     * // Get one Sale_order
     * const sale_order = await prisma.sale_order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends sale_orderFindFirstArgs>(args?: SelectSubset<T, sale_orderFindFirstArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sale_order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_orderFindFirstOrThrowArgs} args - Arguments to find a Sale_order
     * @example
     * // Get one Sale_order
     * const sale_order = await prisma.sale_order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends sale_orderFindFirstOrThrowArgs>(args?: SelectSubset<T, sale_orderFindFirstOrThrowArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sale_orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_orderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sale_orders
     * const sale_orders = await prisma.sale_order.findMany()
     * 
     * // Get first 10 Sale_orders
     * const sale_orders = await prisma.sale_order.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sale_orderWithIdOnly = await prisma.sale_order.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends sale_orderFindManyArgs>(args?: SelectSubset<T, sale_orderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Sale_order.
     * @param {sale_orderCreateArgs} args - Arguments to create a Sale_order.
     * @example
     * // Create one Sale_order
     * const Sale_order = await prisma.sale_order.create({
     *   data: {
     *     // ... data to create a Sale_order
     *   }
     * })
     * 
     */
    create<T extends sale_orderCreateArgs>(args: SelectSubset<T, sale_orderCreateArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sale_orders.
     * @param {sale_orderCreateManyArgs} args - Arguments to create many Sale_orders.
     * @example
     * // Create many Sale_orders
     * const sale_order = await prisma.sale_order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends sale_orderCreateManyArgs>(args?: SelectSubset<T, sale_orderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Sale_order.
     * @param {sale_orderDeleteArgs} args - Arguments to delete one Sale_order.
     * @example
     * // Delete one Sale_order
     * const Sale_order = await prisma.sale_order.delete({
     *   where: {
     *     // ... filter to delete one Sale_order
     *   }
     * })
     * 
     */
    delete<T extends sale_orderDeleteArgs>(args: SelectSubset<T, sale_orderDeleteArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Sale_order.
     * @param {sale_orderUpdateArgs} args - Arguments to update one Sale_order.
     * @example
     * // Update one Sale_order
     * const sale_order = await prisma.sale_order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends sale_orderUpdateArgs>(args: SelectSubset<T, sale_orderUpdateArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sale_orders.
     * @param {sale_orderDeleteManyArgs} args - Arguments to filter Sale_orders to delete.
     * @example
     * // Delete a few Sale_orders
     * const { count } = await prisma.sale_order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends sale_orderDeleteManyArgs>(args?: SelectSubset<T, sale_orderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sale_orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_orderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sale_orders
     * const sale_order = await prisma.sale_order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends sale_orderUpdateManyArgs>(args: SelectSubset<T, sale_orderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Sale_order.
     * @param {sale_orderUpsertArgs} args - Arguments to update or create a Sale_order.
     * @example
     * // Update or create a Sale_order
     * const sale_order = await prisma.sale_order.upsert({
     *   create: {
     *     // ... data to create a Sale_order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Sale_order we want to update
     *   }
     * })
     */
    upsert<T extends sale_orderUpsertArgs>(args: SelectSubset<T, sale_orderUpsertArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sale_orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_orderCountArgs} args - Arguments to filter Sale_orders to count.
     * @example
     * // Count the number of Sale_orders
     * const count = await prisma.sale_order.count({
     *   where: {
     *     // ... the filter for the Sale_orders we want to count
     *   }
     * })
    **/
    count<T extends sale_orderCountArgs>(
      args?: Subset<T, sale_orderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Sale_orderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Sale_order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Sale_orderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Sale_orderAggregateArgs>(args: Subset<T, Sale_orderAggregateArgs>): Prisma.PrismaPromise<GetSale_orderAggregateType<T>>

    /**
     * Group by Sale_order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_orderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends sale_orderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: sale_orderGroupByArgs['orderBy'] }
        : { orderBy?: sale_orderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, sale_orderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSale_orderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the sale_order model
   */
  readonly fields: sale_orderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for sale_order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__sale_orderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    customer<T extends sale_order$customerArgs<ExtArgs> = {}>(args?: Subset<T, sale_order$customerArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    createdBy<T extends account_userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, account_userDefaultArgs<ExtArgs>>): Prisma__account_userClient<$Result.GetResult<Prisma.$account_userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    items<T extends sale_order$itemsArgs<ExtArgs> = {}>(args?: Subset<T, sale_order$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    loyaltyLedgers<T extends sale_order$loyaltyLedgersArgs<ExtArgs> = {}>(args?: Subset<T, sale_order$loyaltyLedgersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    locationContexts<T extends sale_order$locationContextsArgs<ExtArgs> = {}>(args?: Subset<T, sale_order$locationContextsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$location_contextPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the sale_order model
   */
  interface sale_orderFieldRefs {
    readonly id: FieldRef<"sale_order", 'String'>
    readonly orderNumber: FieldRef<"sale_order", 'String'>
    readonly customerId: FieldRef<"sale_order", 'String'>
    readonly createdById: FieldRef<"sale_order", 'String'>
    readonly status: FieldRef<"sale_order", 'order_status'>
    readonly paymentMethod: FieldRef<"sale_order", 'payment_method'>
    readonly subtotalPrice: FieldRef<"sale_order", 'Decimal'>
    readonly rewardDiscountPrice: FieldRef<"sale_order", 'Decimal'>
    readonly totalPrice: FieldRef<"sale_order", 'Decimal'>
    readonly rewardApplied: FieldRef<"sale_order", 'Boolean'>
    readonly loyaltyPointsEarned: FieldRef<"sale_order", 'Int'>
    readonly loyaltyPointsRedeemed: FieldRef<"sale_order", 'Int'>
    readonly buildTitle: FieldRef<"sale_order", 'String'>
    readonly customerSnapshot: FieldRef<"sale_order", 'Json'>
    readonly pricingSnapshot: FieldRef<"sale_order", 'Json'>
    readonly createdAt: FieldRef<"sale_order", 'DateTime'>
    readonly updatedAt: FieldRef<"sale_order", 'DateTime'>
    readonly completedAt: FieldRef<"sale_order", 'DateTime'>
    readonly cancelledAt: FieldRef<"sale_order", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * sale_order findUnique
   */
  export type sale_orderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    /**
     * Filter, which sale_order to fetch.
     */
    where: sale_orderWhereUniqueInput
  }

  /**
   * sale_order findUniqueOrThrow
   */
  export type sale_orderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    /**
     * Filter, which sale_order to fetch.
     */
    where: sale_orderWhereUniqueInput
  }

  /**
   * sale_order findFirst
   */
  export type sale_orderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    /**
     * Filter, which sale_order to fetch.
     */
    where?: sale_orderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sale_orders to fetch.
     */
    orderBy?: sale_orderOrderByWithRelationInput | sale_orderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for sale_orders.
     */
    cursor?: sale_orderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sale_orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sale_orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of sale_orders.
     */
    distinct?: Sale_orderScalarFieldEnum | Sale_orderScalarFieldEnum[]
  }

  /**
   * sale_order findFirstOrThrow
   */
  export type sale_orderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    /**
     * Filter, which sale_order to fetch.
     */
    where?: sale_orderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sale_orders to fetch.
     */
    orderBy?: sale_orderOrderByWithRelationInput | sale_orderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for sale_orders.
     */
    cursor?: sale_orderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sale_orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sale_orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of sale_orders.
     */
    distinct?: Sale_orderScalarFieldEnum | Sale_orderScalarFieldEnum[]
  }

  /**
   * sale_order findMany
   */
  export type sale_orderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    /**
     * Filter, which sale_orders to fetch.
     */
    where?: sale_orderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sale_orders to fetch.
     */
    orderBy?: sale_orderOrderByWithRelationInput | sale_orderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing sale_orders.
     */
    cursor?: sale_orderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sale_orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sale_orders.
     */
    skip?: number
    distinct?: Sale_orderScalarFieldEnum | Sale_orderScalarFieldEnum[]
  }

  /**
   * sale_order create
   */
  export type sale_orderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    /**
     * The data needed to create a sale_order.
     */
    data: XOR<sale_orderCreateInput, sale_orderUncheckedCreateInput>
  }

  /**
   * sale_order createMany
   */
  export type sale_orderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many sale_orders.
     */
    data: sale_orderCreateManyInput | sale_orderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * sale_order update
   */
  export type sale_orderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    /**
     * The data needed to update a sale_order.
     */
    data: XOR<sale_orderUpdateInput, sale_orderUncheckedUpdateInput>
    /**
     * Choose, which sale_order to update.
     */
    where: sale_orderWhereUniqueInput
  }

  /**
   * sale_order updateMany
   */
  export type sale_orderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update sale_orders.
     */
    data: XOR<sale_orderUpdateManyMutationInput, sale_orderUncheckedUpdateManyInput>
    /**
     * Filter which sale_orders to update
     */
    where?: sale_orderWhereInput
    /**
     * Limit how many sale_orders to update.
     */
    limit?: number
  }

  /**
   * sale_order upsert
   */
  export type sale_orderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    /**
     * The filter to search for the sale_order to update in case it exists.
     */
    where: sale_orderWhereUniqueInput
    /**
     * In case the sale_order found by the `where` argument doesn't exist, create a new sale_order with this data.
     */
    create: XOR<sale_orderCreateInput, sale_orderUncheckedCreateInput>
    /**
     * In case the sale_order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<sale_orderUpdateInput, sale_orderUncheckedUpdateInput>
  }

  /**
   * sale_order delete
   */
  export type sale_orderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    /**
     * Filter which sale_order to delete.
     */
    where: sale_orderWhereUniqueInput
  }

  /**
   * sale_order deleteMany
   */
  export type sale_orderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which sale_orders to delete
     */
    where?: sale_orderWhereInput
    /**
     * Limit how many sale_orders to delete.
     */
    limit?: number
  }

  /**
   * sale_order.customer
   */
  export type sale_order$customerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the customer
     */
    select?: customerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the customer
     */
    omit?: customerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: customerInclude<ExtArgs> | null
    where?: customerWhereInput
  }

  /**
   * sale_order.items
   */
  export type sale_order$itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    where?: sale_order_itemWhereInput
    orderBy?: sale_order_itemOrderByWithRelationInput | sale_order_itemOrderByWithRelationInput[]
    cursor?: sale_order_itemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Sale_order_itemScalarFieldEnum | Sale_order_itemScalarFieldEnum[]
  }

  /**
   * sale_order.loyaltyLedgers
   */
  export type sale_order$loyaltyLedgersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    where?: loyalty_ledgerWhereInput
    orderBy?: loyalty_ledgerOrderByWithRelationInput | loyalty_ledgerOrderByWithRelationInput[]
    cursor?: loyalty_ledgerWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Loyalty_ledgerScalarFieldEnum | Loyalty_ledgerScalarFieldEnum[]
  }

  /**
   * sale_order.locationContexts
   */
  export type sale_order$locationContextsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
    where?: location_contextWhereInput
    orderBy?: location_contextOrderByWithRelationInput | location_contextOrderByWithRelationInput[]
    cursor?: location_contextWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Location_contextScalarFieldEnum | Location_contextScalarFieldEnum[]
  }

  /**
   * sale_order without action
   */
  export type sale_orderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
  }


  /**
   * Model sale_order_item
   */

  export type AggregateSale_order_item = {
    _count: Sale_order_itemCountAggregateOutputType | null
    _avg: Sale_order_itemAvgAggregateOutputType | null
    _sum: Sale_order_itemSumAggregateOutputType | null
    _min: Sale_order_itemMinAggregateOutputType | null
    _max: Sale_order_itemMaxAggregateOutputType | null
  }

  export type Sale_order_itemAvgAggregateOutputType = {
    unitPrice: Decimal | null
    quantity: number | null
    lineTotalPrice: Decimal | null
    sortOrder: number | null
  }

  export type Sale_order_itemSumAggregateOutputType = {
    unitPrice: Decimal | null
    quantity: number | null
    lineTotalPrice: Decimal | null
    sortOrder: number | null
  }

  export type Sale_order_itemMinAggregateOutputType = {
    id: string | null
    orderId: string | null
    menuItemId: string | null
    category: $Enums.menu_item_category | null
    itemName: string | null
    unitPrice: Decimal | null
    quantity: number | null
    lineTotalPrice: Decimal | null
    isRewardFree: boolean | null
    sortOrder: number | null
  }

  export type Sale_order_itemMaxAggregateOutputType = {
    id: string | null
    orderId: string | null
    menuItemId: string | null
    category: $Enums.menu_item_category | null
    itemName: string | null
    unitPrice: Decimal | null
    quantity: number | null
    lineTotalPrice: Decimal | null
    isRewardFree: boolean | null
    sortOrder: number | null
  }

  export type Sale_order_itemCountAggregateOutputType = {
    id: number
    orderId: number
    menuItemId: number
    category: number
    itemName: number
    unitPrice: number
    quantity: number
    lineTotalPrice: number
    isRewardFree: number
    sortOrder: number
    snapshot: number
    _all: number
  }


  export type Sale_order_itemAvgAggregateInputType = {
    unitPrice?: true
    quantity?: true
    lineTotalPrice?: true
    sortOrder?: true
  }

  export type Sale_order_itemSumAggregateInputType = {
    unitPrice?: true
    quantity?: true
    lineTotalPrice?: true
    sortOrder?: true
  }

  export type Sale_order_itemMinAggregateInputType = {
    id?: true
    orderId?: true
    menuItemId?: true
    category?: true
    itemName?: true
    unitPrice?: true
    quantity?: true
    lineTotalPrice?: true
    isRewardFree?: true
    sortOrder?: true
  }

  export type Sale_order_itemMaxAggregateInputType = {
    id?: true
    orderId?: true
    menuItemId?: true
    category?: true
    itemName?: true
    unitPrice?: true
    quantity?: true
    lineTotalPrice?: true
    isRewardFree?: true
    sortOrder?: true
  }

  export type Sale_order_itemCountAggregateInputType = {
    id?: true
    orderId?: true
    menuItemId?: true
    category?: true
    itemName?: true
    unitPrice?: true
    quantity?: true
    lineTotalPrice?: true
    isRewardFree?: true
    sortOrder?: true
    snapshot?: true
    _all?: true
  }

  export type Sale_order_itemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which sale_order_item to aggregate.
     */
    where?: sale_order_itemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sale_order_items to fetch.
     */
    orderBy?: sale_order_itemOrderByWithRelationInput | sale_order_itemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: sale_order_itemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sale_order_items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sale_order_items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned sale_order_items
    **/
    _count?: true | Sale_order_itemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Sale_order_itemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Sale_order_itemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Sale_order_itemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Sale_order_itemMaxAggregateInputType
  }

  export type GetSale_order_itemAggregateType<T extends Sale_order_itemAggregateArgs> = {
        [P in keyof T & keyof AggregateSale_order_item]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSale_order_item[P]>
      : GetScalarType<T[P], AggregateSale_order_item[P]>
  }




  export type sale_order_itemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: sale_order_itemWhereInput
    orderBy?: sale_order_itemOrderByWithAggregationInput | sale_order_itemOrderByWithAggregationInput[]
    by: Sale_order_itemScalarFieldEnum[] | Sale_order_itemScalarFieldEnum
    having?: sale_order_itemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Sale_order_itemCountAggregateInputType | true
    _avg?: Sale_order_itemAvgAggregateInputType
    _sum?: Sale_order_itemSumAggregateInputType
    _min?: Sale_order_itemMinAggregateInputType
    _max?: Sale_order_itemMaxAggregateInputType
  }

  export type Sale_order_itemGroupByOutputType = {
    id: string
    orderId: string
    menuItemId: string | null
    category: $Enums.menu_item_category
    itemName: string
    unitPrice: Decimal
    quantity: number
    lineTotalPrice: Decimal
    isRewardFree: boolean
    sortOrder: number
    snapshot: JsonValue | null
    _count: Sale_order_itemCountAggregateOutputType | null
    _avg: Sale_order_itemAvgAggregateOutputType | null
    _sum: Sale_order_itemSumAggregateOutputType | null
    _min: Sale_order_itemMinAggregateOutputType | null
    _max: Sale_order_itemMaxAggregateOutputType | null
  }

  type GetSale_order_itemGroupByPayload<T extends sale_order_itemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Sale_order_itemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Sale_order_itemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Sale_order_itemGroupByOutputType[P]>
            : GetScalarType<T[P], Sale_order_itemGroupByOutputType[P]>
        }
      >
    >


  export type sale_order_itemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    menuItemId?: boolean
    category?: boolean
    itemName?: boolean
    unitPrice?: boolean
    quantity?: boolean
    lineTotalPrice?: boolean
    isRewardFree?: boolean
    sortOrder?: boolean
    snapshot?: boolean
    order?: boolean | sale_orderDefaultArgs<ExtArgs>
    menuItem?: boolean | sale_order_item$menuItemArgs<ExtArgs>
  }, ExtArgs["result"]["sale_order_item"]>



  export type sale_order_itemSelectScalar = {
    id?: boolean
    orderId?: boolean
    menuItemId?: boolean
    category?: boolean
    itemName?: boolean
    unitPrice?: boolean
    quantity?: boolean
    lineTotalPrice?: boolean
    isRewardFree?: boolean
    sortOrder?: boolean
    snapshot?: boolean
  }

  export type sale_order_itemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderId" | "menuItemId" | "category" | "itemName" | "unitPrice" | "quantity" | "lineTotalPrice" | "isRewardFree" | "sortOrder" | "snapshot", ExtArgs["result"]["sale_order_item"]>
  export type sale_order_itemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | sale_orderDefaultArgs<ExtArgs>
    menuItem?: boolean | sale_order_item$menuItemArgs<ExtArgs>
  }

  export type $sale_order_itemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "sale_order_item"
    objects: {
      order: Prisma.$sale_orderPayload<ExtArgs>
      menuItem: Prisma.$menu_itemPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderId: string
      menuItemId: string | null
      category: $Enums.menu_item_category
      itemName: string
      unitPrice: Prisma.Decimal
      quantity: number
      lineTotalPrice: Prisma.Decimal
      isRewardFree: boolean
      sortOrder: number
      snapshot: Prisma.JsonValue | null
    }, ExtArgs["result"]["sale_order_item"]>
    composites: {}
  }

  type sale_order_itemGetPayload<S extends boolean | null | undefined | sale_order_itemDefaultArgs> = $Result.GetResult<Prisma.$sale_order_itemPayload, S>

  type sale_order_itemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<sale_order_itemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Sale_order_itemCountAggregateInputType | true
    }

  export interface sale_order_itemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['sale_order_item'], meta: { name: 'sale_order_item' } }
    /**
     * Find zero or one Sale_order_item that matches the filter.
     * @param {sale_order_itemFindUniqueArgs} args - Arguments to find a Sale_order_item
     * @example
     * // Get one Sale_order_item
     * const sale_order_item = await prisma.sale_order_item.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends sale_order_itemFindUniqueArgs>(args: SelectSubset<T, sale_order_itemFindUniqueArgs<ExtArgs>>): Prisma__sale_order_itemClient<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Sale_order_item that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {sale_order_itemFindUniqueOrThrowArgs} args - Arguments to find a Sale_order_item
     * @example
     * // Get one Sale_order_item
     * const sale_order_item = await prisma.sale_order_item.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends sale_order_itemFindUniqueOrThrowArgs>(args: SelectSubset<T, sale_order_itemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__sale_order_itemClient<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sale_order_item that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_order_itemFindFirstArgs} args - Arguments to find a Sale_order_item
     * @example
     * // Get one Sale_order_item
     * const sale_order_item = await prisma.sale_order_item.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends sale_order_itemFindFirstArgs>(args?: SelectSubset<T, sale_order_itemFindFirstArgs<ExtArgs>>): Prisma__sale_order_itemClient<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sale_order_item that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_order_itemFindFirstOrThrowArgs} args - Arguments to find a Sale_order_item
     * @example
     * // Get one Sale_order_item
     * const sale_order_item = await prisma.sale_order_item.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends sale_order_itemFindFirstOrThrowArgs>(args?: SelectSubset<T, sale_order_itemFindFirstOrThrowArgs<ExtArgs>>): Prisma__sale_order_itemClient<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sale_order_items that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_order_itemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sale_order_items
     * const sale_order_items = await prisma.sale_order_item.findMany()
     * 
     * // Get first 10 Sale_order_items
     * const sale_order_items = await prisma.sale_order_item.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sale_order_itemWithIdOnly = await prisma.sale_order_item.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends sale_order_itemFindManyArgs>(args?: SelectSubset<T, sale_order_itemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Sale_order_item.
     * @param {sale_order_itemCreateArgs} args - Arguments to create a Sale_order_item.
     * @example
     * // Create one Sale_order_item
     * const Sale_order_item = await prisma.sale_order_item.create({
     *   data: {
     *     // ... data to create a Sale_order_item
     *   }
     * })
     * 
     */
    create<T extends sale_order_itemCreateArgs>(args: SelectSubset<T, sale_order_itemCreateArgs<ExtArgs>>): Prisma__sale_order_itemClient<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sale_order_items.
     * @param {sale_order_itemCreateManyArgs} args - Arguments to create many Sale_order_items.
     * @example
     * // Create many Sale_order_items
     * const sale_order_item = await prisma.sale_order_item.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends sale_order_itemCreateManyArgs>(args?: SelectSubset<T, sale_order_itemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Sale_order_item.
     * @param {sale_order_itemDeleteArgs} args - Arguments to delete one Sale_order_item.
     * @example
     * // Delete one Sale_order_item
     * const Sale_order_item = await prisma.sale_order_item.delete({
     *   where: {
     *     // ... filter to delete one Sale_order_item
     *   }
     * })
     * 
     */
    delete<T extends sale_order_itemDeleteArgs>(args: SelectSubset<T, sale_order_itemDeleteArgs<ExtArgs>>): Prisma__sale_order_itemClient<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Sale_order_item.
     * @param {sale_order_itemUpdateArgs} args - Arguments to update one Sale_order_item.
     * @example
     * // Update one Sale_order_item
     * const sale_order_item = await prisma.sale_order_item.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends sale_order_itemUpdateArgs>(args: SelectSubset<T, sale_order_itemUpdateArgs<ExtArgs>>): Prisma__sale_order_itemClient<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sale_order_items.
     * @param {sale_order_itemDeleteManyArgs} args - Arguments to filter Sale_order_items to delete.
     * @example
     * // Delete a few Sale_order_items
     * const { count } = await prisma.sale_order_item.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends sale_order_itemDeleteManyArgs>(args?: SelectSubset<T, sale_order_itemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sale_order_items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_order_itemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sale_order_items
     * const sale_order_item = await prisma.sale_order_item.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends sale_order_itemUpdateManyArgs>(args: SelectSubset<T, sale_order_itemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Sale_order_item.
     * @param {sale_order_itemUpsertArgs} args - Arguments to update or create a Sale_order_item.
     * @example
     * // Update or create a Sale_order_item
     * const sale_order_item = await prisma.sale_order_item.upsert({
     *   create: {
     *     // ... data to create a Sale_order_item
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Sale_order_item we want to update
     *   }
     * })
     */
    upsert<T extends sale_order_itemUpsertArgs>(args: SelectSubset<T, sale_order_itemUpsertArgs<ExtArgs>>): Prisma__sale_order_itemClient<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sale_order_items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_order_itemCountArgs} args - Arguments to filter Sale_order_items to count.
     * @example
     * // Count the number of Sale_order_items
     * const count = await prisma.sale_order_item.count({
     *   where: {
     *     // ... the filter for the Sale_order_items we want to count
     *   }
     * })
    **/
    count<T extends sale_order_itemCountArgs>(
      args?: Subset<T, sale_order_itemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Sale_order_itemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Sale_order_item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Sale_order_itemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Sale_order_itemAggregateArgs>(args: Subset<T, Sale_order_itemAggregateArgs>): Prisma.PrismaPromise<GetSale_order_itemAggregateType<T>>

    /**
     * Group by Sale_order_item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sale_order_itemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends sale_order_itemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: sale_order_itemGroupByArgs['orderBy'] }
        : { orderBy?: sale_order_itemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, sale_order_itemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSale_order_itemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the sale_order_item model
   */
  readonly fields: sale_order_itemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for sale_order_item.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__sale_order_itemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    order<T extends sale_orderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, sale_orderDefaultArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    menuItem<T extends sale_order_item$menuItemArgs<ExtArgs> = {}>(args?: Subset<T, sale_order_item$menuItemArgs<ExtArgs>>): Prisma__menu_itemClient<$Result.GetResult<Prisma.$menu_itemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the sale_order_item model
   */
  interface sale_order_itemFieldRefs {
    readonly id: FieldRef<"sale_order_item", 'String'>
    readonly orderId: FieldRef<"sale_order_item", 'String'>
    readonly menuItemId: FieldRef<"sale_order_item", 'String'>
    readonly category: FieldRef<"sale_order_item", 'menu_item_category'>
    readonly itemName: FieldRef<"sale_order_item", 'String'>
    readonly unitPrice: FieldRef<"sale_order_item", 'Decimal'>
    readonly quantity: FieldRef<"sale_order_item", 'Int'>
    readonly lineTotalPrice: FieldRef<"sale_order_item", 'Decimal'>
    readonly isRewardFree: FieldRef<"sale_order_item", 'Boolean'>
    readonly sortOrder: FieldRef<"sale_order_item", 'Int'>
    readonly snapshot: FieldRef<"sale_order_item", 'Json'>
  }
    

  // Custom InputTypes
  /**
   * sale_order_item findUnique
   */
  export type sale_order_itemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    /**
     * Filter, which sale_order_item to fetch.
     */
    where: sale_order_itemWhereUniqueInput
  }

  /**
   * sale_order_item findUniqueOrThrow
   */
  export type sale_order_itemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    /**
     * Filter, which sale_order_item to fetch.
     */
    where: sale_order_itemWhereUniqueInput
  }

  /**
   * sale_order_item findFirst
   */
  export type sale_order_itemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    /**
     * Filter, which sale_order_item to fetch.
     */
    where?: sale_order_itemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sale_order_items to fetch.
     */
    orderBy?: sale_order_itemOrderByWithRelationInput | sale_order_itemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for sale_order_items.
     */
    cursor?: sale_order_itemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sale_order_items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sale_order_items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of sale_order_items.
     */
    distinct?: Sale_order_itemScalarFieldEnum | Sale_order_itemScalarFieldEnum[]
  }

  /**
   * sale_order_item findFirstOrThrow
   */
  export type sale_order_itemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    /**
     * Filter, which sale_order_item to fetch.
     */
    where?: sale_order_itemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sale_order_items to fetch.
     */
    orderBy?: sale_order_itemOrderByWithRelationInput | sale_order_itemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for sale_order_items.
     */
    cursor?: sale_order_itemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sale_order_items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sale_order_items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of sale_order_items.
     */
    distinct?: Sale_order_itemScalarFieldEnum | Sale_order_itemScalarFieldEnum[]
  }

  /**
   * sale_order_item findMany
   */
  export type sale_order_itemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    /**
     * Filter, which sale_order_items to fetch.
     */
    where?: sale_order_itemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sale_order_items to fetch.
     */
    orderBy?: sale_order_itemOrderByWithRelationInput | sale_order_itemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing sale_order_items.
     */
    cursor?: sale_order_itemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sale_order_items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sale_order_items.
     */
    skip?: number
    distinct?: Sale_order_itemScalarFieldEnum | Sale_order_itemScalarFieldEnum[]
  }

  /**
   * sale_order_item create
   */
  export type sale_order_itemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    /**
     * The data needed to create a sale_order_item.
     */
    data: XOR<sale_order_itemCreateInput, sale_order_itemUncheckedCreateInput>
  }

  /**
   * sale_order_item createMany
   */
  export type sale_order_itemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many sale_order_items.
     */
    data: sale_order_itemCreateManyInput | sale_order_itemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * sale_order_item update
   */
  export type sale_order_itemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    /**
     * The data needed to update a sale_order_item.
     */
    data: XOR<sale_order_itemUpdateInput, sale_order_itemUncheckedUpdateInput>
    /**
     * Choose, which sale_order_item to update.
     */
    where: sale_order_itemWhereUniqueInput
  }

  /**
   * sale_order_item updateMany
   */
  export type sale_order_itemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update sale_order_items.
     */
    data: XOR<sale_order_itemUpdateManyMutationInput, sale_order_itemUncheckedUpdateManyInput>
    /**
     * Filter which sale_order_items to update
     */
    where?: sale_order_itemWhereInput
    /**
     * Limit how many sale_order_items to update.
     */
    limit?: number
  }

  /**
   * sale_order_item upsert
   */
  export type sale_order_itemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    /**
     * The filter to search for the sale_order_item to update in case it exists.
     */
    where: sale_order_itemWhereUniqueInput
    /**
     * In case the sale_order_item found by the `where` argument doesn't exist, create a new sale_order_item with this data.
     */
    create: XOR<sale_order_itemCreateInput, sale_order_itemUncheckedCreateInput>
    /**
     * In case the sale_order_item was found with the provided `where` argument, update it with this data.
     */
    update: XOR<sale_order_itemUpdateInput, sale_order_itemUncheckedUpdateInput>
  }

  /**
   * sale_order_item delete
   */
  export type sale_order_itemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    /**
     * Filter which sale_order_item to delete.
     */
    where: sale_order_itemWhereUniqueInput
  }

  /**
   * sale_order_item deleteMany
   */
  export type sale_order_itemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which sale_order_items to delete
     */
    where?: sale_order_itemWhereInput
    /**
     * Limit how many sale_order_items to delete.
     */
    limit?: number
  }

  /**
   * sale_order_item.menuItem
   */
  export type sale_order_item$menuItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
    where?: menu_itemWhereInput
  }

  /**
   * sale_order_item without action
   */
  export type sale_order_itemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
  }


  /**
   * Model menu_item
   */

  export type AggregateMenu_item = {
    _count: Menu_itemCountAggregateOutputType | null
    _avg: Menu_itemAvgAggregateOutputType | null
    _sum: Menu_itemSumAggregateOutputType | null
    _min: Menu_itemMinAggregateOutputType | null
    _max: Menu_itemMaxAggregateOutputType | null
  }

  export type Menu_itemAvgAggregateOutputType = {
    price: Decimal | null
  }

  export type Menu_itemSumAggregateOutputType = {
    price: Decimal | null
  }

  export type Menu_itemMinAggregateOutputType = {
    id: string | null
    name: string | null
    category: $Enums.menu_item_category | null
    price: Decimal | null
    stockState: $Enums.stock_state | null
    isPremiumReward: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type Menu_itemMaxAggregateOutputType = {
    id: string | null
    name: string | null
    category: $Enums.menu_item_category | null
    price: Decimal | null
    stockState: $Enums.stock_state | null
    isPremiumReward: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type Menu_itemCountAggregateOutputType = {
    id: number
    name: number
    category: number
    price: number
    stockState: number
    isPremiumReward: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type Menu_itemAvgAggregateInputType = {
    price?: true
  }

  export type Menu_itemSumAggregateInputType = {
    price?: true
  }

  export type Menu_itemMinAggregateInputType = {
    id?: true
    name?: true
    category?: true
    price?: true
    stockState?: true
    isPremiumReward?: true
    createdAt?: true
    updatedAt?: true
  }

  export type Menu_itemMaxAggregateInputType = {
    id?: true
    name?: true
    category?: true
    price?: true
    stockState?: true
    isPremiumReward?: true
    createdAt?: true
    updatedAt?: true
  }

  export type Menu_itemCountAggregateInputType = {
    id?: true
    name?: true
    category?: true
    price?: true
    stockState?: true
    isPremiumReward?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type Menu_itemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which menu_item to aggregate.
     */
    where?: menu_itemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of menu_items to fetch.
     */
    orderBy?: menu_itemOrderByWithRelationInput | menu_itemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: menu_itemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` menu_items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` menu_items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned menu_items
    **/
    _count?: true | Menu_itemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Menu_itemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Menu_itemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Menu_itemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Menu_itemMaxAggregateInputType
  }

  export type GetMenu_itemAggregateType<T extends Menu_itemAggregateArgs> = {
        [P in keyof T & keyof AggregateMenu_item]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMenu_item[P]>
      : GetScalarType<T[P], AggregateMenu_item[P]>
  }




  export type menu_itemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: menu_itemWhereInput
    orderBy?: menu_itemOrderByWithAggregationInput | menu_itemOrderByWithAggregationInput[]
    by: Menu_itemScalarFieldEnum[] | Menu_itemScalarFieldEnum
    having?: menu_itemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Menu_itemCountAggregateInputType | true
    _avg?: Menu_itemAvgAggregateInputType
    _sum?: Menu_itemSumAggregateInputType
    _min?: Menu_itemMinAggregateInputType
    _max?: Menu_itemMaxAggregateInputType
  }

  export type Menu_itemGroupByOutputType = {
    id: string
    name: string
    category: $Enums.menu_item_category
    price: Decimal
    stockState: $Enums.stock_state
    isPremiumReward: boolean
    createdAt: Date
    updatedAt: Date
    _count: Menu_itemCountAggregateOutputType | null
    _avg: Menu_itemAvgAggregateOutputType | null
    _sum: Menu_itemSumAggregateOutputType | null
    _min: Menu_itemMinAggregateOutputType | null
    _max: Menu_itemMaxAggregateOutputType | null
  }

  type GetMenu_itemGroupByPayload<T extends menu_itemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Menu_itemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Menu_itemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Menu_itemGroupByOutputType[P]>
            : GetScalarType<T[P], Menu_itemGroupByOutputType[P]>
        }
      >
    >


  export type menu_itemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    price?: boolean
    stockState?: boolean
    isPremiumReward?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    orderItems?: boolean | menu_item$orderItemsArgs<ExtArgs>
    _count?: boolean | Menu_itemCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["menu_item"]>



  export type menu_itemSelectScalar = {
    id?: boolean
    name?: boolean
    category?: boolean
    price?: boolean
    stockState?: boolean
    isPremiumReward?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type menu_itemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "category" | "price" | "stockState" | "isPremiumReward" | "createdAt" | "updatedAt", ExtArgs["result"]["menu_item"]>
  export type menu_itemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orderItems?: boolean | menu_item$orderItemsArgs<ExtArgs>
    _count?: boolean | Menu_itemCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $menu_itemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "menu_item"
    objects: {
      orderItems: Prisma.$sale_order_itemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      category: $Enums.menu_item_category
      price: Prisma.Decimal
      stockState: $Enums.stock_state
      isPremiumReward: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["menu_item"]>
    composites: {}
  }

  type menu_itemGetPayload<S extends boolean | null | undefined | menu_itemDefaultArgs> = $Result.GetResult<Prisma.$menu_itemPayload, S>

  type menu_itemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<menu_itemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Menu_itemCountAggregateInputType | true
    }

  export interface menu_itemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['menu_item'], meta: { name: 'menu_item' } }
    /**
     * Find zero or one Menu_item that matches the filter.
     * @param {menu_itemFindUniqueArgs} args - Arguments to find a Menu_item
     * @example
     * // Get one Menu_item
     * const menu_item = await prisma.menu_item.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends menu_itemFindUniqueArgs>(args: SelectSubset<T, menu_itemFindUniqueArgs<ExtArgs>>): Prisma__menu_itemClient<$Result.GetResult<Prisma.$menu_itemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Menu_item that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {menu_itemFindUniqueOrThrowArgs} args - Arguments to find a Menu_item
     * @example
     * // Get one Menu_item
     * const menu_item = await prisma.menu_item.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends menu_itemFindUniqueOrThrowArgs>(args: SelectSubset<T, menu_itemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__menu_itemClient<$Result.GetResult<Prisma.$menu_itemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Menu_item that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {menu_itemFindFirstArgs} args - Arguments to find a Menu_item
     * @example
     * // Get one Menu_item
     * const menu_item = await prisma.menu_item.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends menu_itemFindFirstArgs>(args?: SelectSubset<T, menu_itemFindFirstArgs<ExtArgs>>): Prisma__menu_itemClient<$Result.GetResult<Prisma.$menu_itemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Menu_item that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {menu_itemFindFirstOrThrowArgs} args - Arguments to find a Menu_item
     * @example
     * // Get one Menu_item
     * const menu_item = await prisma.menu_item.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends menu_itemFindFirstOrThrowArgs>(args?: SelectSubset<T, menu_itemFindFirstOrThrowArgs<ExtArgs>>): Prisma__menu_itemClient<$Result.GetResult<Prisma.$menu_itemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Menu_items that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {menu_itemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Menu_items
     * const menu_items = await prisma.menu_item.findMany()
     * 
     * // Get first 10 Menu_items
     * const menu_items = await prisma.menu_item.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const menu_itemWithIdOnly = await prisma.menu_item.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends menu_itemFindManyArgs>(args?: SelectSubset<T, menu_itemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$menu_itemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Menu_item.
     * @param {menu_itemCreateArgs} args - Arguments to create a Menu_item.
     * @example
     * // Create one Menu_item
     * const Menu_item = await prisma.menu_item.create({
     *   data: {
     *     // ... data to create a Menu_item
     *   }
     * })
     * 
     */
    create<T extends menu_itemCreateArgs>(args: SelectSubset<T, menu_itemCreateArgs<ExtArgs>>): Prisma__menu_itemClient<$Result.GetResult<Prisma.$menu_itemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Menu_items.
     * @param {menu_itemCreateManyArgs} args - Arguments to create many Menu_items.
     * @example
     * // Create many Menu_items
     * const menu_item = await prisma.menu_item.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends menu_itemCreateManyArgs>(args?: SelectSubset<T, menu_itemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Menu_item.
     * @param {menu_itemDeleteArgs} args - Arguments to delete one Menu_item.
     * @example
     * // Delete one Menu_item
     * const Menu_item = await prisma.menu_item.delete({
     *   where: {
     *     // ... filter to delete one Menu_item
     *   }
     * })
     * 
     */
    delete<T extends menu_itemDeleteArgs>(args: SelectSubset<T, menu_itemDeleteArgs<ExtArgs>>): Prisma__menu_itemClient<$Result.GetResult<Prisma.$menu_itemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Menu_item.
     * @param {menu_itemUpdateArgs} args - Arguments to update one Menu_item.
     * @example
     * // Update one Menu_item
     * const menu_item = await prisma.menu_item.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends menu_itemUpdateArgs>(args: SelectSubset<T, menu_itemUpdateArgs<ExtArgs>>): Prisma__menu_itemClient<$Result.GetResult<Prisma.$menu_itemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Menu_items.
     * @param {menu_itemDeleteManyArgs} args - Arguments to filter Menu_items to delete.
     * @example
     * // Delete a few Menu_items
     * const { count } = await prisma.menu_item.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends menu_itemDeleteManyArgs>(args?: SelectSubset<T, menu_itemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Menu_items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {menu_itemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Menu_items
     * const menu_item = await prisma.menu_item.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends menu_itemUpdateManyArgs>(args: SelectSubset<T, menu_itemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Menu_item.
     * @param {menu_itemUpsertArgs} args - Arguments to update or create a Menu_item.
     * @example
     * // Update or create a Menu_item
     * const menu_item = await prisma.menu_item.upsert({
     *   create: {
     *     // ... data to create a Menu_item
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Menu_item we want to update
     *   }
     * })
     */
    upsert<T extends menu_itemUpsertArgs>(args: SelectSubset<T, menu_itemUpsertArgs<ExtArgs>>): Prisma__menu_itemClient<$Result.GetResult<Prisma.$menu_itemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Menu_items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {menu_itemCountArgs} args - Arguments to filter Menu_items to count.
     * @example
     * // Count the number of Menu_items
     * const count = await prisma.menu_item.count({
     *   where: {
     *     // ... the filter for the Menu_items we want to count
     *   }
     * })
    **/
    count<T extends menu_itemCountArgs>(
      args?: Subset<T, menu_itemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Menu_itemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Menu_item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Menu_itemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Menu_itemAggregateArgs>(args: Subset<T, Menu_itemAggregateArgs>): Prisma.PrismaPromise<GetMenu_itemAggregateType<T>>

    /**
     * Group by Menu_item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {menu_itemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends menu_itemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: menu_itemGroupByArgs['orderBy'] }
        : { orderBy?: menu_itemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, menu_itemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMenu_itemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the menu_item model
   */
  readonly fields: menu_itemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for menu_item.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__menu_itemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    orderItems<T extends menu_item$orderItemsArgs<ExtArgs> = {}>(args?: Subset<T, menu_item$orderItemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sale_order_itemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the menu_item model
   */
  interface menu_itemFieldRefs {
    readonly id: FieldRef<"menu_item", 'String'>
    readonly name: FieldRef<"menu_item", 'String'>
    readonly category: FieldRef<"menu_item", 'menu_item_category'>
    readonly price: FieldRef<"menu_item", 'Decimal'>
    readonly stockState: FieldRef<"menu_item", 'stock_state'>
    readonly isPremiumReward: FieldRef<"menu_item", 'Boolean'>
    readonly createdAt: FieldRef<"menu_item", 'DateTime'>
    readonly updatedAt: FieldRef<"menu_item", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * menu_item findUnique
   */
  export type menu_itemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
    /**
     * Filter, which menu_item to fetch.
     */
    where: menu_itemWhereUniqueInput
  }

  /**
   * menu_item findUniqueOrThrow
   */
  export type menu_itemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
    /**
     * Filter, which menu_item to fetch.
     */
    where: menu_itemWhereUniqueInput
  }

  /**
   * menu_item findFirst
   */
  export type menu_itemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
    /**
     * Filter, which menu_item to fetch.
     */
    where?: menu_itemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of menu_items to fetch.
     */
    orderBy?: menu_itemOrderByWithRelationInput | menu_itemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for menu_items.
     */
    cursor?: menu_itemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` menu_items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` menu_items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of menu_items.
     */
    distinct?: Menu_itemScalarFieldEnum | Menu_itemScalarFieldEnum[]
  }

  /**
   * menu_item findFirstOrThrow
   */
  export type menu_itemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
    /**
     * Filter, which menu_item to fetch.
     */
    where?: menu_itemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of menu_items to fetch.
     */
    orderBy?: menu_itemOrderByWithRelationInput | menu_itemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for menu_items.
     */
    cursor?: menu_itemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` menu_items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` menu_items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of menu_items.
     */
    distinct?: Menu_itemScalarFieldEnum | Menu_itemScalarFieldEnum[]
  }

  /**
   * menu_item findMany
   */
  export type menu_itemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
    /**
     * Filter, which menu_items to fetch.
     */
    where?: menu_itemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of menu_items to fetch.
     */
    orderBy?: menu_itemOrderByWithRelationInput | menu_itemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing menu_items.
     */
    cursor?: menu_itemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` menu_items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` menu_items.
     */
    skip?: number
    distinct?: Menu_itemScalarFieldEnum | Menu_itemScalarFieldEnum[]
  }

  /**
   * menu_item create
   */
  export type menu_itemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
    /**
     * The data needed to create a menu_item.
     */
    data: XOR<menu_itemCreateInput, menu_itemUncheckedCreateInput>
  }

  /**
   * menu_item createMany
   */
  export type menu_itemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many menu_items.
     */
    data: menu_itemCreateManyInput | menu_itemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * menu_item update
   */
  export type menu_itemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
    /**
     * The data needed to update a menu_item.
     */
    data: XOR<menu_itemUpdateInput, menu_itemUncheckedUpdateInput>
    /**
     * Choose, which menu_item to update.
     */
    where: menu_itemWhereUniqueInput
  }

  /**
   * menu_item updateMany
   */
  export type menu_itemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update menu_items.
     */
    data: XOR<menu_itemUpdateManyMutationInput, menu_itemUncheckedUpdateManyInput>
    /**
     * Filter which menu_items to update
     */
    where?: menu_itemWhereInput
    /**
     * Limit how many menu_items to update.
     */
    limit?: number
  }

  /**
   * menu_item upsert
   */
  export type menu_itemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
    /**
     * The filter to search for the menu_item to update in case it exists.
     */
    where: menu_itemWhereUniqueInput
    /**
     * In case the menu_item found by the `where` argument doesn't exist, create a new menu_item with this data.
     */
    create: XOR<menu_itemCreateInput, menu_itemUncheckedCreateInput>
    /**
     * In case the menu_item was found with the provided `where` argument, update it with this data.
     */
    update: XOR<menu_itemUpdateInput, menu_itemUncheckedUpdateInput>
  }

  /**
   * menu_item delete
   */
  export type menu_itemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
    /**
     * Filter which menu_item to delete.
     */
    where: menu_itemWhereUniqueInput
  }

  /**
   * menu_item deleteMany
   */
  export type menu_itemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which menu_items to delete
     */
    where?: menu_itemWhereInput
    /**
     * Limit how many menu_items to delete.
     */
    limit?: number
  }

  /**
   * menu_item.orderItems
   */
  export type menu_item$orderItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order_item
     */
    select?: sale_order_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order_item
     */
    omit?: sale_order_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_order_itemInclude<ExtArgs> | null
    where?: sale_order_itemWhereInput
    orderBy?: sale_order_itemOrderByWithRelationInput | sale_order_itemOrderByWithRelationInput[]
    cursor?: sale_order_itemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Sale_order_itemScalarFieldEnum | Sale_order_itemScalarFieldEnum[]
  }

  /**
   * menu_item without action
   */
  export type menu_itemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the menu_item
     */
    select?: menu_itemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the menu_item
     */
    omit?: menu_itemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: menu_itemInclude<ExtArgs> | null
  }


  /**
   * Model loyalty_programme
   */

  export type AggregateLoyalty_programme = {
    _count: Loyalty_programmeCountAggregateOutputType | null
    _avg: Loyalty_programmeAvgAggregateOutputType | null
    _sum: Loyalty_programmeSumAggregateOutputType | null
    _min: Loyalty_programmeMinAggregateOutputType | null
    _max: Loyalty_programmeMaxAggregateOutputType | null
  }

  export type Loyalty_programmeAvgAggregateOutputType = {
    pointsPerCompletedOrder: number | null
    rewardPointsCost: number | null
  }

  export type Loyalty_programmeSumAggregateOutputType = {
    pointsPerCompletedOrder: number | null
    rewardPointsCost: number | null
  }

  export type Loyalty_programmeMinAggregateOutputType = {
    id: string | null
    name: string | null
    isActive: boolean | null
    pointsPerCompletedOrder: number | null
    rewardPointsCost: number | null
    rewardDescription: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type Loyalty_programmeMaxAggregateOutputType = {
    id: string | null
    name: string | null
    isActive: boolean | null
    pointsPerCompletedOrder: number | null
    rewardPointsCost: number | null
    rewardDescription: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type Loyalty_programmeCountAggregateOutputType = {
    id: number
    name: number
    isActive: number
    pointsPerCompletedOrder: number
    rewardPointsCost: number
    rewardDescription: number
    rewardMeta: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type Loyalty_programmeAvgAggregateInputType = {
    pointsPerCompletedOrder?: true
    rewardPointsCost?: true
  }

  export type Loyalty_programmeSumAggregateInputType = {
    pointsPerCompletedOrder?: true
    rewardPointsCost?: true
  }

  export type Loyalty_programmeMinAggregateInputType = {
    id?: true
    name?: true
    isActive?: true
    pointsPerCompletedOrder?: true
    rewardPointsCost?: true
    rewardDescription?: true
    createdAt?: true
    updatedAt?: true
  }

  export type Loyalty_programmeMaxAggregateInputType = {
    id?: true
    name?: true
    isActive?: true
    pointsPerCompletedOrder?: true
    rewardPointsCost?: true
    rewardDescription?: true
    createdAt?: true
    updatedAt?: true
  }

  export type Loyalty_programmeCountAggregateInputType = {
    id?: true
    name?: true
    isActive?: true
    pointsPerCompletedOrder?: true
    rewardPointsCost?: true
    rewardDescription?: true
    rewardMeta?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type Loyalty_programmeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which loyalty_programme to aggregate.
     */
    where?: loyalty_programmeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of loyalty_programmes to fetch.
     */
    orderBy?: loyalty_programmeOrderByWithRelationInput | loyalty_programmeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: loyalty_programmeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` loyalty_programmes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` loyalty_programmes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned loyalty_programmes
    **/
    _count?: true | Loyalty_programmeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Loyalty_programmeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Loyalty_programmeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Loyalty_programmeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Loyalty_programmeMaxAggregateInputType
  }

  export type GetLoyalty_programmeAggregateType<T extends Loyalty_programmeAggregateArgs> = {
        [P in keyof T & keyof AggregateLoyalty_programme]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLoyalty_programme[P]>
      : GetScalarType<T[P], AggregateLoyalty_programme[P]>
  }




  export type loyalty_programmeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: loyalty_programmeWhereInput
    orderBy?: loyalty_programmeOrderByWithAggregationInput | loyalty_programmeOrderByWithAggregationInput[]
    by: Loyalty_programmeScalarFieldEnum[] | Loyalty_programmeScalarFieldEnum
    having?: loyalty_programmeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Loyalty_programmeCountAggregateInputType | true
    _avg?: Loyalty_programmeAvgAggregateInputType
    _sum?: Loyalty_programmeSumAggregateInputType
    _min?: Loyalty_programmeMinAggregateInputType
    _max?: Loyalty_programmeMaxAggregateInputType
  }

  export type Loyalty_programmeGroupByOutputType = {
    id: string
    name: string
    isActive: boolean
    pointsPerCompletedOrder: number
    rewardPointsCost: number
    rewardDescription: string
    rewardMeta: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: Loyalty_programmeCountAggregateOutputType | null
    _avg: Loyalty_programmeAvgAggregateOutputType | null
    _sum: Loyalty_programmeSumAggregateOutputType | null
    _min: Loyalty_programmeMinAggregateOutputType | null
    _max: Loyalty_programmeMaxAggregateOutputType | null
  }

  type GetLoyalty_programmeGroupByPayload<T extends loyalty_programmeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Loyalty_programmeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Loyalty_programmeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Loyalty_programmeGroupByOutputType[P]>
            : GetScalarType<T[P], Loyalty_programmeGroupByOutputType[P]>
        }
      >
    >


  export type loyalty_programmeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    isActive?: boolean
    pointsPerCompletedOrder?: boolean
    rewardPointsCost?: boolean
    rewardDescription?: boolean
    rewardMeta?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["loyalty_programme"]>



  export type loyalty_programmeSelectScalar = {
    id?: boolean
    name?: boolean
    isActive?: boolean
    pointsPerCompletedOrder?: boolean
    rewardPointsCost?: boolean
    rewardDescription?: boolean
    rewardMeta?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type loyalty_programmeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "isActive" | "pointsPerCompletedOrder" | "rewardPointsCost" | "rewardDescription" | "rewardMeta" | "createdAt" | "updatedAt", ExtArgs["result"]["loyalty_programme"]>

  export type $loyalty_programmePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "loyalty_programme"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      isActive: boolean
      pointsPerCompletedOrder: number
      rewardPointsCost: number
      rewardDescription: string
      rewardMeta: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["loyalty_programme"]>
    composites: {}
  }

  type loyalty_programmeGetPayload<S extends boolean | null | undefined | loyalty_programmeDefaultArgs> = $Result.GetResult<Prisma.$loyalty_programmePayload, S>

  type loyalty_programmeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<loyalty_programmeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Loyalty_programmeCountAggregateInputType | true
    }

  export interface loyalty_programmeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['loyalty_programme'], meta: { name: 'loyalty_programme' } }
    /**
     * Find zero or one Loyalty_programme that matches the filter.
     * @param {loyalty_programmeFindUniqueArgs} args - Arguments to find a Loyalty_programme
     * @example
     * // Get one Loyalty_programme
     * const loyalty_programme = await prisma.loyalty_programme.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends loyalty_programmeFindUniqueArgs>(args: SelectSubset<T, loyalty_programmeFindUniqueArgs<ExtArgs>>): Prisma__loyalty_programmeClient<$Result.GetResult<Prisma.$loyalty_programmePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Loyalty_programme that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {loyalty_programmeFindUniqueOrThrowArgs} args - Arguments to find a Loyalty_programme
     * @example
     * // Get one Loyalty_programme
     * const loyalty_programme = await prisma.loyalty_programme.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends loyalty_programmeFindUniqueOrThrowArgs>(args: SelectSubset<T, loyalty_programmeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__loyalty_programmeClient<$Result.GetResult<Prisma.$loyalty_programmePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Loyalty_programme that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_programmeFindFirstArgs} args - Arguments to find a Loyalty_programme
     * @example
     * // Get one Loyalty_programme
     * const loyalty_programme = await prisma.loyalty_programme.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends loyalty_programmeFindFirstArgs>(args?: SelectSubset<T, loyalty_programmeFindFirstArgs<ExtArgs>>): Prisma__loyalty_programmeClient<$Result.GetResult<Prisma.$loyalty_programmePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Loyalty_programme that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_programmeFindFirstOrThrowArgs} args - Arguments to find a Loyalty_programme
     * @example
     * // Get one Loyalty_programme
     * const loyalty_programme = await prisma.loyalty_programme.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends loyalty_programmeFindFirstOrThrowArgs>(args?: SelectSubset<T, loyalty_programmeFindFirstOrThrowArgs<ExtArgs>>): Prisma__loyalty_programmeClient<$Result.GetResult<Prisma.$loyalty_programmePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Loyalty_programmes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_programmeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Loyalty_programmes
     * const loyalty_programmes = await prisma.loyalty_programme.findMany()
     * 
     * // Get first 10 Loyalty_programmes
     * const loyalty_programmes = await prisma.loyalty_programme.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const loyalty_programmeWithIdOnly = await prisma.loyalty_programme.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends loyalty_programmeFindManyArgs>(args?: SelectSubset<T, loyalty_programmeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$loyalty_programmePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Loyalty_programme.
     * @param {loyalty_programmeCreateArgs} args - Arguments to create a Loyalty_programme.
     * @example
     * // Create one Loyalty_programme
     * const Loyalty_programme = await prisma.loyalty_programme.create({
     *   data: {
     *     // ... data to create a Loyalty_programme
     *   }
     * })
     * 
     */
    create<T extends loyalty_programmeCreateArgs>(args: SelectSubset<T, loyalty_programmeCreateArgs<ExtArgs>>): Prisma__loyalty_programmeClient<$Result.GetResult<Prisma.$loyalty_programmePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Loyalty_programmes.
     * @param {loyalty_programmeCreateManyArgs} args - Arguments to create many Loyalty_programmes.
     * @example
     * // Create many Loyalty_programmes
     * const loyalty_programme = await prisma.loyalty_programme.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends loyalty_programmeCreateManyArgs>(args?: SelectSubset<T, loyalty_programmeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Loyalty_programme.
     * @param {loyalty_programmeDeleteArgs} args - Arguments to delete one Loyalty_programme.
     * @example
     * // Delete one Loyalty_programme
     * const Loyalty_programme = await prisma.loyalty_programme.delete({
     *   where: {
     *     // ... filter to delete one Loyalty_programme
     *   }
     * })
     * 
     */
    delete<T extends loyalty_programmeDeleteArgs>(args: SelectSubset<T, loyalty_programmeDeleteArgs<ExtArgs>>): Prisma__loyalty_programmeClient<$Result.GetResult<Prisma.$loyalty_programmePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Loyalty_programme.
     * @param {loyalty_programmeUpdateArgs} args - Arguments to update one Loyalty_programme.
     * @example
     * // Update one Loyalty_programme
     * const loyalty_programme = await prisma.loyalty_programme.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends loyalty_programmeUpdateArgs>(args: SelectSubset<T, loyalty_programmeUpdateArgs<ExtArgs>>): Prisma__loyalty_programmeClient<$Result.GetResult<Prisma.$loyalty_programmePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Loyalty_programmes.
     * @param {loyalty_programmeDeleteManyArgs} args - Arguments to filter Loyalty_programmes to delete.
     * @example
     * // Delete a few Loyalty_programmes
     * const { count } = await prisma.loyalty_programme.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends loyalty_programmeDeleteManyArgs>(args?: SelectSubset<T, loyalty_programmeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Loyalty_programmes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_programmeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Loyalty_programmes
     * const loyalty_programme = await prisma.loyalty_programme.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends loyalty_programmeUpdateManyArgs>(args: SelectSubset<T, loyalty_programmeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Loyalty_programme.
     * @param {loyalty_programmeUpsertArgs} args - Arguments to update or create a Loyalty_programme.
     * @example
     * // Update or create a Loyalty_programme
     * const loyalty_programme = await prisma.loyalty_programme.upsert({
     *   create: {
     *     // ... data to create a Loyalty_programme
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Loyalty_programme we want to update
     *   }
     * })
     */
    upsert<T extends loyalty_programmeUpsertArgs>(args: SelectSubset<T, loyalty_programmeUpsertArgs<ExtArgs>>): Prisma__loyalty_programmeClient<$Result.GetResult<Prisma.$loyalty_programmePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Loyalty_programmes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_programmeCountArgs} args - Arguments to filter Loyalty_programmes to count.
     * @example
     * // Count the number of Loyalty_programmes
     * const count = await prisma.loyalty_programme.count({
     *   where: {
     *     // ... the filter for the Loyalty_programmes we want to count
     *   }
     * })
    **/
    count<T extends loyalty_programmeCountArgs>(
      args?: Subset<T, loyalty_programmeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Loyalty_programmeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Loyalty_programme.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Loyalty_programmeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Loyalty_programmeAggregateArgs>(args: Subset<T, Loyalty_programmeAggregateArgs>): Prisma.PrismaPromise<GetLoyalty_programmeAggregateType<T>>

    /**
     * Group by Loyalty_programme.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_programmeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends loyalty_programmeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: loyalty_programmeGroupByArgs['orderBy'] }
        : { orderBy?: loyalty_programmeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, loyalty_programmeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLoyalty_programmeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the loyalty_programme model
   */
  readonly fields: loyalty_programmeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for loyalty_programme.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__loyalty_programmeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the loyalty_programme model
   */
  interface loyalty_programmeFieldRefs {
    readonly id: FieldRef<"loyalty_programme", 'String'>
    readonly name: FieldRef<"loyalty_programme", 'String'>
    readonly isActive: FieldRef<"loyalty_programme", 'Boolean'>
    readonly pointsPerCompletedOrder: FieldRef<"loyalty_programme", 'Int'>
    readonly rewardPointsCost: FieldRef<"loyalty_programme", 'Int'>
    readonly rewardDescription: FieldRef<"loyalty_programme", 'String'>
    readonly rewardMeta: FieldRef<"loyalty_programme", 'Json'>
    readonly createdAt: FieldRef<"loyalty_programme", 'DateTime'>
    readonly updatedAt: FieldRef<"loyalty_programme", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * loyalty_programme findUnique
   */
  export type loyalty_programmeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_programme
     */
    select?: loyalty_programmeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_programme
     */
    omit?: loyalty_programmeOmit<ExtArgs> | null
    /**
     * Filter, which loyalty_programme to fetch.
     */
    where: loyalty_programmeWhereUniqueInput
  }

  /**
   * loyalty_programme findUniqueOrThrow
   */
  export type loyalty_programmeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_programme
     */
    select?: loyalty_programmeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_programme
     */
    omit?: loyalty_programmeOmit<ExtArgs> | null
    /**
     * Filter, which loyalty_programme to fetch.
     */
    where: loyalty_programmeWhereUniqueInput
  }

  /**
   * loyalty_programme findFirst
   */
  export type loyalty_programmeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_programme
     */
    select?: loyalty_programmeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_programme
     */
    omit?: loyalty_programmeOmit<ExtArgs> | null
    /**
     * Filter, which loyalty_programme to fetch.
     */
    where?: loyalty_programmeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of loyalty_programmes to fetch.
     */
    orderBy?: loyalty_programmeOrderByWithRelationInput | loyalty_programmeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for loyalty_programmes.
     */
    cursor?: loyalty_programmeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` loyalty_programmes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` loyalty_programmes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of loyalty_programmes.
     */
    distinct?: Loyalty_programmeScalarFieldEnum | Loyalty_programmeScalarFieldEnum[]
  }

  /**
   * loyalty_programme findFirstOrThrow
   */
  export type loyalty_programmeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_programme
     */
    select?: loyalty_programmeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_programme
     */
    omit?: loyalty_programmeOmit<ExtArgs> | null
    /**
     * Filter, which loyalty_programme to fetch.
     */
    where?: loyalty_programmeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of loyalty_programmes to fetch.
     */
    orderBy?: loyalty_programmeOrderByWithRelationInput | loyalty_programmeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for loyalty_programmes.
     */
    cursor?: loyalty_programmeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` loyalty_programmes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` loyalty_programmes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of loyalty_programmes.
     */
    distinct?: Loyalty_programmeScalarFieldEnum | Loyalty_programmeScalarFieldEnum[]
  }

  /**
   * loyalty_programme findMany
   */
  export type loyalty_programmeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_programme
     */
    select?: loyalty_programmeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_programme
     */
    omit?: loyalty_programmeOmit<ExtArgs> | null
    /**
     * Filter, which loyalty_programmes to fetch.
     */
    where?: loyalty_programmeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of loyalty_programmes to fetch.
     */
    orderBy?: loyalty_programmeOrderByWithRelationInput | loyalty_programmeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing loyalty_programmes.
     */
    cursor?: loyalty_programmeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` loyalty_programmes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` loyalty_programmes.
     */
    skip?: number
    distinct?: Loyalty_programmeScalarFieldEnum | Loyalty_programmeScalarFieldEnum[]
  }

  /**
   * loyalty_programme create
   */
  export type loyalty_programmeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_programme
     */
    select?: loyalty_programmeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_programme
     */
    omit?: loyalty_programmeOmit<ExtArgs> | null
    /**
     * The data needed to create a loyalty_programme.
     */
    data: XOR<loyalty_programmeCreateInput, loyalty_programmeUncheckedCreateInput>
  }

  /**
   * loyalty_programme createMany
   */
  export type loyalty_programmeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many loyalty_programmes.
     */
    data: loyalty_programmeCreateManyInput | loyalty_programmeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * loyalty_programme update
   */
  export type loyalty_programmeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_programme
     */
    select?: loyalty_programmeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_programme
     */
    omit?: loyalty_programmeOmit<ExtArgs> | null
    /**
     * The data needed to update a loyalty_programme.
     */
    data: XOR<loyalty_programmeUpdateInput, loyalty_programmeUncheckedUpdateInput>
    /**
     * Choose, which loyalty_programme to update.
     */
    where: loyalty_programmeWhereUniqueInput
  }

  /**
   * loyalty_programme updateMany
   */
  export type loyalty_programmeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update loyalty_programmes.
     */
    data: XOR<loyalty_programmeUpdateManyMutationInput, loyalty_programmeUncheckedUpdateManyInput>
    /**
     * Filter which loyalty_programmes to update
     */
    where?: loyalty_programmeWhereInput
    /**
     * Limit how many loyalty_programmes to update.
     */
    limit?: number
  }

  /**
   * loyalty_programme upsert
   */
  export type loyalty_programmeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_programme
     */
    select?: loyalty_programmeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_programme
     */
    omit?: loyalty_programmeOmit<ExtArgs> | null
    /**
     * The filter to search for the loyalty_programme to update in case it exists.
     */
    where: loyalty_programmeWhereUniqueInput
    /**
     * In case the loyalty_programme found by the `where` argument doesn't exist, create a new loyalty_programme with this data.
     */
    create: XOR<loyalty_programmeCreateInput, loyalty_programmeUncheckedCreateInput>
    /**
     * In case the loyalty_programme was found with the provided `where` argument, update it with this data.
     */
    update: XOR<loyalty_programmeUpdateInput, loyalty_programmeUncheckedUpdateInput>
  }

  /**
   * loyalty_programme delete
   */
  export type loyalty_programmeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_programme
     */
    select?: loyalty_programmeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_programme
     */
    omit?: loyalty_programmeOmit<ExtArgs> | null
    /**
     * Filter which loyalty_programme to delete.
     */
    where: loyalty_programmeWhereUniqueInput
  }

  /**
   * loyalty_programme deleteMany
   */
  export type loyalty_programmeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which loyalty_programmes to delete
     */
    where?: loyalty_programmeWhereInput
    /**
     * Limit how many loyalty_programmes to delete.
     */
    limit?: number
  }

  /**
   * loyalty_programme without action
   */
  export type loyalty_programmeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_programme
     */
    select?: loyalty_programmeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_programme
     */
    omit?: loyalty_programmeOmit<ExtArgs> | null
  }


  /**
   * Model loyalty_ledger
   */

  export type AggregateLoyalty_ledger = {
    _count: Loyalty_ledgerCountAggregateOutputType | null
    _avg: Loyalty_ledgerAvgAggregateOutputType | null
    _sum: Loyalty_ledgerSumAggregateOutputType | null
    _min: Loyalty_ledgerMinAggregateOutputType | null
    _max: Loyalty_ledgerMaxAggregateOutputType | null
  }

  export type Loyalty_ledgerAvgAggregateOutputType = {
    changePoints: number | null
    balanceAfter: number | null
  }

  export type Loyalty_ledgerSumAggregateOutputType = {
    changePoints: number | null
    balanceAfter: number | null
  }

  export type Loyalty_ledgerMinAggregateOutputType = {
    id: string | null
    customerId: string | null
    orderId: string | null
    changePoints: number | null
    balanceAfter: number | null
    reasonCode: string | null
    reasonDetail: string | null
    createdAt: Date | null
  }

  export type Loyalty_ledgerMaxAggregateOutputType = {
    id: string | null
    customerId: string | null
    orderId: string | null
    changePoints: number | null
    balanceAfter: number | null
    reasonCode: string | null
    reasonDetail: string | null
    createdAt: Date | null
  }

  export type Loyalty_ledgerCountAggregateOutputType = {
    id: number
    customerId: number
    orderId: number
    changePoints: number
    balanceAfter: number
    reasonCode: number
    reasonDetail: number
    createdAt: number
    _all: number
  }


  export type Loyalty_ledgerAvgAggregateInputType = {
    changePoints?: true
    balanceAfter?: true
  }

  export type Loyalty_ledgerSumAggregateInputType = {
    changePoints?: true
    balanceAfter?: true
  }

  export type Loyalty_ledgerMinAggregateInputType = {
    id?: true
    customerId?: true
    orderId?: true
    changePoints?: true
    balanceAfter?: true
    reasonCode?: true
    reasonDetail?: true
    createdAt?: true
  }

  export type Loyalty_ledgerMaxAggregateInputType = {
    id?: true
    customerId?: true
    orderId?: true
    changePoints?: true
    balanceAfter?: true
    reasonCode?: true
    reasonDetail?: true
    createdAt?: true
  }

  export type Loyalty_ledgerCountAggregateInputType = {
    id?: true
    customerId?: true
    orderId?: true
    changePoints?: true
    balanceAfter?: true
    reasonCode?: true
    reasonDetail?: true
    createdAt?: true
    _all?: true
  }

  export type Loyalty_ledgerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which loyalty_ledger to aggregate.
     */
    where?: loyalty_ledgerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of loyalty_ledgers to fetch.
     */
    orderBy?: loyalty_ledgerOrderByWithRelationInput | loyalty_ledgerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: loyalty_ledgerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` loyalty_ledgers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` loyalty_ledgers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned loyalty_ledgers
    **/
    _count?: true | Loyalty_ledgerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Loyalty_ledgerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Loyalty_ledgerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Loyalty_ledgerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Loyalty_ledgerMaxAggregateInputType
  }

  export type GetLoyalty_ledgerAggregateType<T extends Loyalty_ledgerAggregateArgs> = {
        [P in keyof T & keyof AggregateLoyalty_ledger]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLoyalty_ledger[P]>
      : GetScalarType<T[P], AggregateLoyalty_ledger[P]>
  }




  export type loyalty_ledgerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: loyalty_ledgerWhereInput
    orderBy?: loyalty_ledgerOrderByWithAggregationInput | loyalty_ledgerOrderByWithAggregationInput[]
    by: Loyalty_ledgerScalarFieldEnum[] | Loyalty_ledgerScalarFieldEnum
    having?: loyalty_ledgerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Loyalty_ledgerCountAggregateInputType | true
    _avg?: Loyalty_ledgerAvgAggregateInputType
    _sum?: Loyalty_ledgerSumAggregateInputType
    _min?: Loyalty_ledgerMinAggregateInputType
    _max?: Loyalty_ledgerMaxAggregateInputType
  }

  export type Loyalty_ledgerGroupByOutputType = {
    id: string
    customerId: string
    orderId: string | null
    changePoints: number
    balanceAfter: number
    reasonCode: string
    reasonDetail: string | null
    createdAt: Date
    _count: Loyalty_ledgerCountAggregateOutputType | null
    _avg: Loyalty_ledgerAvgAggregateOutputType | null
    _sum: Loyalty_ledgerSumAggregateOutputType | null
    _min: Loyalty_ledgerMinAggregateOutputType | null
    _max: Loyalty_ledgerMaxAggregateOutputType | null
  }

  type GetLoyalty_ledgerGroupByPayload<T extends loyalty_ledgerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Loyalty_ledgerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Loyalty_ledgerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Loyalty_ledgerGroupByOutputType[P]>
            : GetScalarType<T[P], Loyalty_ledgerGroupByOutputType[P]>
        }
      >
    >


  export type loyalty_ledgerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerId?: boolean
    orderId?: boolean
    changePoints?: boolean
    balanceAfter?: boolean
    reasonCode?: boolean
    reasonDetail?: boolean
    createdAt?: boolean
    customer?: boolean | customerDefaultArgs<ExtArgs>
    order?: boolean | loyalty_ledger$orderArgs<ExtArgs>
  }, ExtArgs["result"]["loyalty_ledger"]>



  export type loyalty_ledgerSelectScalar = {
    id?: boolean
    customerId?: boolean
    orderId?: boolean
    changePoints?: boolean
    balanceAfter?: boolean
    reasonCode?: boolean
    reasonDetail?: boolean
    createdAt?: boolean
  }

  export type loyalty_ledgerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "customerId" | "orderId" | "changePoints" | "balanceAfter" | "reasonCode" | "reasonDetail" | "createdAt", ExtArgs["result"]["loyalty_ledger"]>
  export type loyalty_ledgerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | customerDefaultArgs<ExtArgs>
    order?: boolean | loyalty_ledger$orderArgs<ExtArgs>
  }

  export type $loyalty_ledgerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "loyalty_ledger"
    objects: {
      customer: Prisma.$customerPayload<ExtArgs>
      order: Prisma.$sale_orderPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      customerId: string
      orderId: string | null
      changePoints: number
      balanceAfter: number
      reasonCode: string
      reasonDetail: string | null
      createdAt: Date
    }, ExtArgs["result"]["loyalty_ledger"]>
    composites: {}
  }

  type loyalty_ledgerGetPayload<S extends boolean | null | undefined | loyalty_ledgerDefaultArgs> = $Result.GetResult<Prisma.$loyalty_ledgerPayload, S>

  type loyalty_ledgerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<loyalty_ledgerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Loyalty_ledgerCountAggregateInputType | true
    }

  export interface loyalty_ledgerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['loyalty_ledger'], meta: { name: 'loyalty_ledger' } }
    /**
     * Find zero or one Loyalty_ledger that matches the filter.
     * @param {loyalty_ledgerFindUniqueArgs} args - Arguments to find a Loyalty_ledger
     * @example
     * // Get one Loyalty_ledger
     * const loyalty_ledger = await prisma.loyalty_ledger.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends loyalty_ledgerFindUniqueArgs>(args: SelectSubset<T, loyalty_ledgerFindUniqueArgs<ExtArgs>>): Prisma__loyalty_ledgerClient<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Loyalty_ledger that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {loyalty_ledgerFindUniqueOrThrowArgs} args - Arguments to find a Loyalty_ledger
     * @example
     * // Get one Loyalty_ledger
     * const loyalty_ledger = await prisma.loyalty_ledger.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends loyalty_ledgerFindUniqueOrThrowArgs>(args: SelectSubset<T, loyalty_ledgerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__loyalty_ledgerClient<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Loyalty_ledger that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_ledgerFindFirstArgs} args - Arguments to find a Loyalty_ledger
     * @example
     * // Get one Loyalty_ledger
     * const loyalty_ledger = await prisma.loyalty_ledger.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends loyalty_ledgerFindFirstArgs>(args?: SelectSubset<T, loyalty_ledgerFindFirstArgs<ExtArgs>>): Prisma__loyalty_ledgerClient<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Loyalty_ledger that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_ledgerFindFirstOrThrowArgs} args - Arguments to find a Loyalty_ledger
     * @example
     * // Get one Loyalty_ledger
     * const loyalty_ledger = await prisma.loyalty_ledger.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends loyalty_ledgerFindFirstOrThrowArgs>(args?: SelectSubset<T, loyalty_ledgerFindFirstOrThrowArgs<ExtArgs>>): Prisma__loyalty_ledgerClient<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Loyalty_ledgers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_ledgerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Loyalty_ledgers
     * const loyalty_ledgers = await prisma.loyalty_ledger.findMany()
     * 
     * // Get first 10 Loyalty_ledgers
     * const loyalty_ledgers = await prisma.loyalty_ledger.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const loyalty_ledgerWithIdOnly = await prisma.loyalty_ledger.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends loyalty_ledgerFindManyArgs>(args?: SelectSubset<T, loyalty_ledgerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Loyalty_ledger.
     * @param {loyalty_ledgerCreateArgs} args - Arguments to create a Loyalty_ledger.
     * @example
     * // Create one Loyalty_ledger
     * const Loyalty_ledger = await prisma.loyalty_ledger.create({
     *   data: {
     *     // ... data to create a Loyalty_ledger
     *   }
     * })
     * 
     */
    create<T extends loyalty_ledgerCreateArgs>(args: SelectSubset<T, loyalty_ledgerCreateArgs<ExtArgs>>): Prisma__loyalty_ledgerClient<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Loyalty_ledgers.
     * @param {loyalty_ledgerCreateManyArgs} args - Arguments to create many Loyalty_ledgers.
     * @example
     * // Create many Loyalty_ledgers
     * const loyalty_ledger = await prisma.loyalty_ledger.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends loyalty_ledgerCreateManyArgs>(args?: SelectSubset<T, loyalty_ledgerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Loyalty_ledger.
     * @param {loyalty_ledgerDeleteArgs} args - Arguments to delete one Loyalty_ledger.
     * @example
     * // Delete one Loyalty_ledger
     * const Loyalty_ledger = await prisma.loyalty_ledger.delete({
     *   where: {
     *     // ... filter to delete one Loyalty_ledger
     *   }
     * })
     * 
     */
    delete<T extends loyalty_ledgerDeleteArgs>(args: SelectSubset<T, loyalty_ledgerDeleteArgs<ExtArgs>>): Prisma__loyalty_ledgerClient<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Loyalty_ledger.
     * @param {loyalty_ledgerUpdateArgs} args - Arguments to update one Loyalty_ledger.
     * @example
     * // Update one Loyalty_ledger
     * const loyalty_ledger = await prisma.loyalty_ledger.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends loyalty_ledgerUpdateArgs>(args: SelectSubset<T, loyalty_ledgerUpdateArgs<ExtArgs>>): Prisma__loyalty_ledgerClient<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Loyalty_ledgers.
     * @param {loyalty_ledgerDeleteManyArgs} args - Arguments to filter Loyalty_ledgers to delete.
     * @example
     * // Delete a few Loyalty_ledgers
     * const { count } = await prisma.loyalty_ledger.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends loyalty_ledgerDeleteManyArgs>(args?: SelectSubset<T, loyalty_ledgerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Loyalty_ledgers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_ledgerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Loyalty_ledgers
     * const loyalty_ledger = await prisma.loyalty_ledger.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends loyalty_ledgerUpdateManyArgs>(args: SelectSubset<T, loyalty_ledgerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Loyalty_ledger.
     * @param {loyalty_ledgerUpsertArgs} args - Arguments to update or create a Loyalty_ledger.
     * @example
     * // Update or create a Loyalty_ledger
     * const loyalty_ledger = await prisma.loyalty_ledger.upsert({
     *   create: {
     *     // ... data to create a Loyalty_ledger
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Loyalty_ledger we want to update
     *   }
     * })
     */
    upsert<T extends loyalty_ledgerUpsertArgs>(args: SelectSubset<T, loyalty_ledgerUpsertArgs<ExtArgs>>): Prisma__loyalty_ledgerClient<$Result.GetResult<Prisma.$loyalty_ledgerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Loyalty_ledgers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_ledgerCountArgs} args - Arguments to filter Loyalty_ledgers to count.
     * @example
     * // Count the number of Loyalty_ledgers
     * const count = await prisma.loyalty_ledger.count({
     *   where: {
     *     // ... the filter for the Loyalty_ledgers we want to count
     *   }
     * })
    **/
    count<T extends loyalty_ledgerCountArgs>(
      args?: Subset<T, loyalty_ledgerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Loyalty_ledgerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Loyalty_ledger.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Loyalty_ledgerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Loyalty_ledgerAggregateArgs>(args: Subset<T, Loyalty_ledgerAggregateArgs>): Prisma.PrismaPromise<GetLoyalty_ledgerAggregateType<T>>

    /**
     * Group by Loyalty_ledger.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {loyalty_ledgerGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends loyalty_ledgerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: loyalty_ledgerGroupByArgs['orderBy'] }
        : { orderBy?: loyalty_ledgerGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, loyalty_ledgerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLoyalty_ledgerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the loyalty_ledger model
   */
  readonly fields: loyalty_ledgerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for loyalty_ledger.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__loyalty_ledgerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    customer<T extends customerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, customerDefaultArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    order<T extends loyalty_ledger$orderArgs<ExtArgs> = {}>(args?: Subset<T, loyalty_ledger$orderArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the loyalty_ledger model
   */
  interface loyalty_ledgerFieldRefs {
    readonly id: FieldRef<"loyalty_ledger", 'String'>
    readonly customerId: FieldRef<"loyalty_ledger", 'String'>
    readonly orderId: FieldRef<"loyalty_ledger", 'String'>
    readonly changePoints: FieldRef<"loyalty_ledger", 'Int'>
    readonly balanceAfter: FieldRef<"loyalty_ledger", 'Int'>
    readonly reasonCode: FieldRef<"loyalty_ledger", 'String'>
    readonly reasonDetail: FieldRef<"loyalty_ledger", 'String'>
    readonly createdAt: FieldRef<"loyalty_ledger", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * loyalty_ledger findUnique
   */
  export type loyalty_ledgerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    /**
     * Filter, which loyalty_ledger to fetch.
     */
    where: loyalty_ledgerWhereUniqueInput
  }

  /**
   * loyalty_ledger findUniqueOrThrow
   */
  export type loyalty_ledgerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    /**
     * Filter, which loyalty_ledger to fetch.
     */
    where: loyalty_ledgerWhereUniqueInput
  }

  /**
   * loyalty_ledger findFirst
   */
  export type loyalty_ledgerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    /**
     * Filter, which loyalty_ledger to fetch.
     */
    where?: loyalty_ledgerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of loyalty_ledgers to fetch.
     */
    orderBy?: loyalty_ledgerOrderByWithRelationInput | loyalty_ledgerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for loyalty_ledgers.
     */
    cursor?: loyalty_ledgerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` loyalty_ledgers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` loyalty_ledgers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of loyalty_ledgers.
     */
    distinct?: Loyalty_ledgerScalarFieldEnum | Loyalty_ledgerScalarFieldEnum[]
  }

  /**
   * loyalty_ledger findFirstOrThrow
   */
  export type loyalty_ledgerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    /**
     * Filter, which loyalty_ledger to fetch.
     */
    where?: loyalty_ledgerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of loyalty_ledgers to fetch.
     */
    orderBy?: loyalty_ledgerOrderByWithRelationInput | loyalty_ledgerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for loyalty_ledgers.
     */
    cursor?: loyalty_ledgerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` loyalty_ledgers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` loyalty_ledgers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of loyalty_ledgers.
     */
    distinct?: Loyalty_ledgerScalarFieldEnum | Loyalty_ledgerScalarFieldEnum[]
  }

  /**
   * loyalty_ledger findMany
   */
  export type loyalty_ledgerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    /**
     * Filter, which loyalty_ledgers to fetch.
     */
    where?: loyalty_ledgerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of loyalty_ledgers to fetch.
     */
    orderBy?: loyalty_ledgerOrderByWithRelationInput | loyalty_ledgerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing loyalty_ledgers.
     */
    cursor?: loyalty_ledgerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` loyalty_ledgers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` loyalty_ledgers.
     */
    skip?: number
    distinct?: Loyalty_ledgerScalarFieldEnum | Loyalty_ledgerScalarFieldEnum[]
  }

  /**
   * loyalty_ledger create
   */
  export type loyalty_ledgerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    /**
     * The data needed to create a loyalty_ledger.
     */
    data: XOR<loyalty_ledgerCreateInput, loyalty_ledgerUncheckedCreateInput>
  }

  /**
   * loyalty_ledger createMany
   */
  export type loyalty_ledgerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many loyalty_ledgers.
     */
    data: loyalty_ledgerCreateManyInput | loyalty_ledgerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * loyalty_ledger update
   */
  export type loyalty_ledgerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    /**
     * The data needed to update a loyalty_ledger.
     */
    data: XOR<loyalty_ledgerUpdateInput, loyalty_ledgerUncheckedUpdateInput>
    /**
     * Choose, which loyalty_ledger to update.
     */
    where: loyalty_ledgerWhereUniqueInput
  }

  /**
   * loyalty_ledger updateMany
   */
  export type loyalty_ledgerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update loyalty_ledgers.
     */
    data: XOR<loyalty_ledgerUpdateManyMutationInput, loyalty_ledgerUncheckedUpdateManyInput>
    /**
     * Filter which loyalty_ledgers to update
     */
    where?: loyalty_ledgerWhereInput
    /**
     * Limit how many loyalty_ledgers to update.
     */
    limit?: number
  }

  /**
   * loyalty_ledger upsert
   */
  export type loyalty_ledgerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    /**
     * The filter to search for the loyalty_ledger to update in case it exists.
     */
    where: loyalty_ledgerWhereUniqueInput
    /**
     * In case the loyalty_ledger found by the `where` argument doesn't exist, create a new loyalty_ledger with this data.
     */
    create: XOR<loyalty_ledgerCreateInput, loyalty_ledgerUncheckedCreateInput>
    /**
     * In case the loyalty_ledger was found with the provided `where` argument, update it with this data.
     */
    update: XOR<loyalty_ledgerUpdateInput, loyalty_ledgerUncheckedUpdateInput>
  }

  /**
   * loyalty_ledger delete
   */
  export type loyalty_ledgerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
    /**
     * Filter which loyalty_ledger to delete.
     */
    where: loyalty_ledgerWhereUniqueInput
  }

  /**
   * loyalty_ledger deleteMany
   */
  export type loyalty_ledgerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which loyalty_ledgers to delete
     */
    where?: loyalty_ledgerWhereInput
    /**
     * Limit how many loyalty_ledgers to delete.
     */
    limit?: number
  }

  /**
   * loyalty_ledger.order
   */
  export type loyalty_ledger$orderArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sale_order
     */
    select?: sale_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sale_order
     */
    omit?: sale_orderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sale_orderInclude<ExtArgs> | null
    where?: sale_orderWhereInput
  }

  /**
   * loyalty_ledger without action
   */
  export type loyalty_ledgerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the loyalty_ledger
     */
    select?: loyalty_ledgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the loyalty_ledger
     */
    omit?: loyalty_ledgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: loyalty_ledgerInclude<ExtArgs> | null
  }


  /**
   * Model location_context
   */

  export type AggregateLocation_context = {
    _count: Location_contextCountAggregateOutputType | null
    _avg: Location_contextAvgAggregateOutputType | null
    _sum: Location_contextSumAggregateOutputType | null
    _min: Location_contextMinAggregateOutputType | null
    _max: Location_contextMaxAggregateOutputType | null
  }

  export type Location_contextAvgAggregateOutputType = {
    gpsLat: Decimal | null
    gpsLong: Decimal | null
    tempF: Decimal | null
  }

  export type Location_contextSumAggregateOutputType = {
    gpsLat: Decimal | null
    gpsLong: Decimal | null
    tempF: Decimal | null
  }

  export type Location_contextMinAggregateOutputType = {
    id: string | null
    orderId: string | null
    gpsLat: Decimal | null
    gpsLong: Decimal | null
    tempF: Decimal | null
    weatherCondition: string | null
    capturedAt: Date | null
  }

  export type Location_contextMaxAggregateOutputType = {
    id: string | null
    orderId: string | null
    gpsLat: Decimal | null
    gpsLong: Decimal | null
    tempF: Decimal | null
    weatherCondition: string | null
    capturedAt: Date | null
  }

  export type Location_contextCountAggregateOutputType = {
    id: number
    orderId: number
    gpsLat: number
    gpsLong: number
    tempF: number
    weatherCondition: number
    capturedAt: number
    _all: number
  }


  export type Location_contextAvgAggregateInputType = {
    gpsLat?: true
    gpsLong?: true
    tempF?: true
  }

  export type Location_contextSumAggregateInputType = {
    gpsLat?: true
    gpsLong?: true
    tempF?: true
  }

  export type Location_contextMinAggregateInputType = {
    id?: true
    orderId?: true
    gpsLat?: true
    gpsLong?: true
    tempF?: true
    weatherCondition?: true
    capturedAt?: true
  }

  export type Location_contextMaxAggregateInputType = {
    id?: true
    orderId?: true
    gpsLat?: true
    gpsLong?: true
    tempF?: true
    weatherCondition?: true
    capturedAt?: true
  }

  export type Location_contextCountAggregateInputType = {
    id?: true
    orderId?: true
    gpsLat?: true
    gpsLong?: true
    tempF?: true
    weatherCondition?: true
    capturedAt?: true
    _all?: true
  }

  export type Location_contextAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which location_context to aggregate.
     */
    where?: location_contextWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of location_contexts to fetch.
     */
    orderBy?: location_contextOrderByWithRelationInput | location_contextOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: location_contextWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` location_contexts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` location_contexts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned location_contexts
    **/
    _count?: true | Location_contextCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Location_contextAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Location_contextSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Location_contextMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Location_contextMaxAggregateInputType
  }

  export type GetLocation_contextAggregateType<T extends Location_contextAggregateArgs> = {
        [P in keyof T & keyof AggregateLocation_context]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLocation_context[P]>
      : GetScalarType<T[P], AggregateLocation_context[P]>
  }




  export type location_contextGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: location_contextWhereInput
    orderBy?: location_contextOrderByWithAggregationInput | location_contextOrderByWithAggregationInput[]
    by: Location_contextScalarFieldEnum[] | Location_contextScalarFieldEnum
    having?: location_contextScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Location_contextCountAggregateInputType | true
    _avg?: Location_contextAvgAggregateInputType
    _sum?: Location_contextSumAggregateInputType
    _min?: Location_contextMinAggregateInputType
    _max?: Location_contextMaxAggregateInputType
  }

  export type Location_contextGroupByOutputType = {
    id: string
    orderId: string
    gpsLat: Decimal | null
    gpsLong: Decimal | null
    tempF: Decimal | null
    weatherCondition: string | null
    capturedAt: Date
    _count: Location_contextCountAggregateOutputType | null
    _avg: Location_contextAvgAggregateOutputType | null
    _sum: Location_contextSumAggregateOutputType | null
    _min: Location_contextMinAggregateOutputType | null
    _max: Location_contextMaxAggregateOutputType | null
  }

  type GetLocation_contextGroupByPayload<T extends location_contextGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Location_contextGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Location_contextGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Location_contextGroupByOutputType[P]>
            : GetScalarType<T[P], Location_contextGroupByOutputType[P]>
        }
      >
    >


  export type location_contextSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    gpsLat?: boolean
    gpsLong?: boolean
    tempF?: boolean
    weatherCondition?: boolean
    capturedAt?: boolean
    order?: boolean | sale_orderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["location_context"]>



  export type location_contextSelectScalar = {
    id?: boolean
    orderId?: boolean
    gpsLat?: boolean
    gpsLong?: boolean
    tempF?: boolean
    weatherCondition?: boolean
    capturedAt?: boolean
  }

  export type location_contextOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderId" | "gpsLat" | "gpsLong" | "tempF" | "weatherCondition" | "capturedAt", ExtArgs["result"]["location_context"]>
  export type location_contextInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | sale_orderDefaultArgs<ExtArgs>
  }

  export type $location_contextPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "location_context"
    objects: {
      order: Prisma.$sale_orderPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderId: string
      gpsLat: Prisma.Decimal | null
      gpsLong: Prisma.Decimal | null
      tempF: Prisma.Decimal | null
      weatherCondition: string | null
      capturedAt: Date
    }, ExtArgs["result"]["location_context"]>
    composites: {}
  }

  type location_contextGetPayload<S extends boolean | null | undefined | location_contextDefaultArgs> = $Result.GetResult<Prisma.$location_contextPayload, S>

  type location_contextCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<location_contextFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Location_contextCountAggregateInputType | true
    }

  export interface location_contextDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['location_context'], meta: { name: 'location_context' } }
    /**
     * Find zero or one Location_context that matches the filter.
     * @param {location_contextFindUniqueArgs} args - Arguments to find a Location_context
     * @example
     * // Get one Location_context
     * const location_context = await prisma.location_context.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends location_contextFindUniqueArgs>(args: SelectSubset<T, location_contextFindUniqueArgs<ExtArgs>>): Prisma__location_contextClient<$Result.GetResult<Prisma.$location_contextPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Location_context that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {location_contextFindUniqueOrThrowArgs} args - Arguments to find a Location_context
     * @example
     * // Get one Location_context
     * const location_context = await prisma.location_context.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends location_contextFindUniqueOrThrowArgs>(args: SelectSubset<T, location_contextFindUniqueOrThrowArgs<ExtArgs>>): Prisma__location_contextClient<$Result.GetResult<Prisma.$location_contextPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Location_context that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {location_contextFindFirstArgs} args - Arguments to find a Location_context
     * @example
     * // Get one Location_context
     * const location_context = await prisma.location_context.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends location_contextFindFirstArgs>(args?: SelectSubset<T, location_contextFindFirstArgs<ExtArgs>>): Prisma__location_contextClient<$Result.GetResult<Prisma.$location_contextPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Location_context that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {location_contextFindFirstOrThrowArgs} args - Arguments to find a Location_context
     * @example
     * // Get one Location_context
     * const location_context = await prisma.location_context.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends location_contextFindFirstOrThrowArgs>(args?: SelectSubset<T, location_contextFindFirstOrThrowArgs<ExtArgs>>): Prisma__location_contextClient<$Result.GetResult<Prisma.$location_contextPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Location_contexts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {location_contextFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Location_contexts
     * const location_contexts = await prisma.location_context.findMany()
     * 
     * // Get first 10 Location_contexts
     * const location_contexts = await prisma.location_context.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const location_contextWithIdOnly = await prisma.location_context.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends location_contextFindManyArgs>(args?: SelectSubset<T, location_contextFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$location_contextPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Location_context.
     * @param {location_contextCreateArgs} args - Arguments to create a Location_context.
     * @example
     * // Create one Location_context
     * const Location_context = await prisma.location_context.create({
     *   data: {
     *     // ... data to create a Location_context
     *   }
     * })
     * 
     */
    create<T extends location_contextCreateArgs>(args: SelectSubset<T, location_contextCreateArgs<ExtArgs>>): Prisma__location_contextClient<$Result.GetResult<Prisma.$location_contextPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Location_contexts.
     * @param {location_contextCreateManyArgs} args - Arguments to create many Location_contexts.
     * @example
     * // Create many Location_contexts
     * const location_context = await prisma.location_context.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends location_contextCreateManyArgs>(args?: SelectSubset<T, location_contextCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Location_context.
     * @param {location_contextDeleteArgs} args - Arguments to delete one Location_context.
     * @example
     * // Delete one Location_context
     * const Location_context = await prisma.location_context.delete({
     *   where: {
     *     // ... filter to delete one Location_context
     *   }
     * })
     * 
     */
    delete<T extends location_contextDeleteArgs>(args: SelectSubset<T, location_contextDeleteArgs<ExtArgs>>): Prisma__location_contextClient<$Result.GetResult<Prisma.$location_contextPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Location_context.
     * @param {location_contextUpdateArgs} args - Arguments to update one Location_context.
     * @example
     * // Update one Location_context
     * const location_context = await prisma.location_context.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends location_contextUpdateArgs>(args: SelectSubset<T, location_contextUpdateArgs<ExtArgs>>): Prisma__location_contextClient<$Result.GetResult<Prisma.$location_contextPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Location_contexts.
     * @param {location_contextDeleteManyArgs} args - Arguments to filter Location_contexts to delete.
     * @example
     * // Delete a few Location_contexts
     * const { count } = await prisma.location_context.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends location_contextDeleteManyArgs>(args?: SelectSubset<T, location_contextDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Location_contexts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {location_contextUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Location_contexts
     * const location_context = await prisma.location_context.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends location_contextUpdateManyArgs>(args: SelectSubset<T, location_contextUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Location_context.
     * @param {location_contextUpsertArgs} args - Arguments to update or create a Location_context.
     * @example
     * // Update or create a Location_context
     * const location_context = await prisma.location_context.upsert({
     *   create: {
     *     // ... data to create a Location_context
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Location_context we want to update
     *   }
     * })
     */
    upsert<T extends location_contextUpsertArgs>(args: SelectSubset<T, location_contextUpsertArgs<ExtArgs>>): Prisma__location_contextClient<$Result.GetResult<Prisma.$location_contextPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Location_contexts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {location_contextCountArgs} args - Arguments to filter Location_contexts to count.
     * @example
     * // Count the number of Location_contexts
     * const count = await prisma.location_context.count({
     *   where: {
     *     // ... the filter for the Location_contexts we want to count
     *   }
     * })
    **/
    count<T extends location_contextCountArgs>(
      args?: Subset<T, location_contextCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Location_contextCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Location_context.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Location_contextAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Location_contextAggregateArgs>(args: Subset<T, Location_contextAggregateArgs>): Prisma.PrismaPromise<GetLocation_contextAggregateType<T>>

    /**
     * Group by Location_context.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {location_contextGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends location_contextGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: location_contextGroupByArgs['orderBy'] }
        : { orderBy?: location_contextGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, location_contextGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLocation_contextGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the location_context model
   */
  readonly fields: location_contextFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for location_context.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__location_contextClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    order<T extends sale_orderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, sale_orderDefaultArgs<ExtArgs>>): Prisma__sale_orderClient<$Result.GetResult<Prisma.$sale_orderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the location_context model
   */
  interface location_contextFieldRefs {
    readonly id: FieldRef<"location_context", 'String'>
    readonly orderId: FieldRef<"location_context", 'String'>
    readonly gpsLat: FieldRef<"location_context", 'Decimal'>
    readonly gpsLong: FieldRef<"location_context", 'Decimal'>
    readonly tempF: FieldRef<"location_context", 'Decimal'>
    readonly weatherCondition: FieldRef<"location_context", 'String'>
    readonly capturedAt: FieldRef<"location_context", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * location_context findUnique
   */
  export type location_contextFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
    /**
     * Filter, which location_context to fetch.
     */
    where: location_contextWhereUniqueInput
  }

  /**
   * location_context findUniqueOrThrow
   */
  export type location_contextFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
    /**
     * Filter, which location_context to fetch.
     */
    where: location_contextWhereUniqueInput
  }

  /**
   * location_context findFirst
   */
  export type location_contextFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
    /**
     * Filter, which location_context to fetch.
     */
    where?: location_contextWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of location_contexts to fetch.
     */
    orderBy?: location_contextOrderByWithRelationInput | location_contextOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for location_contexts.
     */
    cursor?: location_contextWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` location_contexts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` location_contexts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of location_contexts.
     */
    distinct?: Location_contextScalarFieldEnum | Location_contextScalarFieldEnum[]
  }

  /**
   * location_context findFirstOrThrow
   */
  export type location_contextFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
    /**
     * Filter, which location_context to fetch.
     */
    where?: location_contextWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of location_contexts to fetch.
     */
    orderBy?: location_contextOrderByWithRelationInput | location_contextOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for location_contexts.
     */
    cursor?: location_contextWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` location_contexts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` location_contexts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of location_contexts.
     */
    distinct?: Location_contextScalarFieldEnum | Location_contextScalarFieldEnum[]
  }

  /**
   * location_context findMany
   */
  export type location_contextFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
    /**
     * Filter, which location_contexts to fetch.
     */
    where?: location_contextWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of location_contexts to fetch.
     */
    orderBy?: location_contextOrderByWithRelationInput | location_contextOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing location_contexts.
     */
    cursor?: location_contextWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` location_contexts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` location_contexts.
     */
    skip?: number
    distinct?: Location_contextScalarFieldEnum | Location_contextScalarFieldEnum[]
  }

  /**
   * location_context create
   */
  export type location_contextCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
    /**
     * The data needed to create a location_context.
     */
    data: XOR<location_contextCreateInput, location_contextUncheckedCreateInput>
  }

  /**
   * location_context createMany
   */
  export type location_contextCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many location_contexts.
     */
    data: location_contextCreateManyInput | location_contextCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * location_context update
   */
  export type location_contextUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
    /**
     * The data needed to update a location_context.
     */
    data: XOR<location_contextUpdateInput, location_contextUncheckedUpdateInput>
    /**
     * Choose, which location_context to update.
     */
    where: location_contextWhereUniqueInput
  }

  /**
   * location_context updateMany
   */
  export type location_contextUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update location_contexts.
     */
    data: XOR<location_contextUpdateManyMutationInput, location_contextUncheckedUpdateManyInput>
    /**
     * Filter which location_contexts to update
     */
    where?: location_contextWhereInput
    /**
     * Limit how many location_contexts to update.
     */
    limit?: number
  }

  /**
   * location_context upsert
   */
  export type location_contextUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
    /**
     * The filter to search for the location_context to update in case it exists.
     */
    where: location_contextWhereUniqueInput
    /**
     * In case the location_context found by the `where` argument doesn't exist, create a new location_context with this data.
     */
    create: XOR<location_contextCreateInput, location_contextUncheckedCreateInput>
    /**
     * In case the location_context was found with the provided `where` argument, update it with this data.
     */
    update: XOR<location_contextUpdateInput, location_contextUncheckedUpdateInput>
  }

  /**
   * location_context delete
   */
  export type location_contextDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
    /**
     * Filter which location_context to delete.
     */
    where: location_contextWhereUniqueInput
  }

  /**
   * location_context deleteMany
   */
  export type location_contextDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which location_contexts to delete
     */
    where?: location_contextWhereInput
    /**
     * Limit how many location_contexts to delete.
     */
    limit?: number
  }

  /**
   * location_context without action
   */
  export type location_contextDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the location_context
     */
    select?: location_contextSelect<ExtArgs> | null
    /**
     * Omit specific fields from the location_context
     */
    omit?: location_contextOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: location_contextInclude<ExtArgs> | null
  }


  /**
   * Model sms_feedback
   */

  export type AggregateSms_feedback = {
    _count: Sms_feedbackCountAggregateOutputType | null
    _avg: Sms_feedbackAvgAggregateOutputType | null
    _sum: Sms_feedbackSumAggregateOutputType | null
    _min: Sms_feedbackMinAggregateOutputType | null
    _max: Sms_feedbackMaxAggregateOutputType | null
  }

  export type Sms_feedbackAvgAggregateOutputType = {
    sentimentScore: number | null
  }

  export type Sms_feedbackSumAggregateOutputType = {
    sentimentScore: number | null
  }

  export type Sms_feedbackMinAggregateOutputType = {
    id: string | null
    customerId: string | null
    smsBody: string | null
    sentimentScore: number | null
    actionableNeed: string | null
    receivedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type Sms_feedbackMaxAggregateOutputType = {
    id: string | null
    customerId: string | null
    smsBody: string | null
    sentimentScore: number | null
    actionableNeed: string | null
    receivedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type Sms_feedbackCountAggregateOutputType = {
    id: number
    customerId: number
    smsBody: number
    sentimentScore: number
    actionableNeed: number
    receivedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type Sms_feedbackAvgAggregateInputType = {
    sentimentScore?: true
  }

  export type Sms_feedbackSumAggregateInputType = {
    sentimentScore?: true
  }

  export type Sms_feedbackMinAggregateInputType = {
    id?: true
    customerId?: true
    smsBody?: true
    sentimentScore?: true
    actionableNeed?: true
    receivedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type Sms_feedbackMaxAggregateInputType = {
    id?: true
    customerId?: true
    smsBody?: true
    sentimentScore?: true
    actionableNeed?: true
    receivedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type Sms_feedbackCountAggregateInputType = {
    id?: true
    customerId?: true
    smsBody?: true
    sentimentScore?: true
    actionableNeed?: true
    receivedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type Sms_feedbackAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which sms_feedback to aggregate.
     */
    where?: sms_feedbackWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sms_feedbacks to fetch.
     */
    orderBy?: sms_feedbackOrderByWithRelationInput | sms_feedbackOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: sms_feedbackWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sms_feedbacks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sms_feedbacks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned sms_feedbacks
    **/
    _count?: true | Sms_feedbackCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Sms_feedbackAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Sms_feedbackSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Sms_feedbackMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Sms_feedbackMaxAggregateInputType
  }

  export type GetSms_feedbackAggregateType<T extends Sms_feedbackAggregateArgs> = {
        [P in keyof T & keyof AggregateSms_feedback]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSms_feedback[P]>
      : GetScalarType<T[P], AggregateSms_feedback[P]>
  }




  export type sms_feedbackGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: sms_feedbackWhereInput
    orderBy?: sms_feedbackOrderByWithAggregationInput | sms_feedbackOrderByWithAggregationInput[]
    by: Sms_feedbackScalarFieldEnum[] | Sms_feedbackScalarFieldEnum
    having?: sms_feedbackScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Sms_feedbackCountAggregateInputType | true
    _avg?: Sms_feedbackAvgAggregateInputType
    _sum?: Sms_feedbackSumAggregateInputType
    _min?: Sms_feedbackMinAggregateInputType
    _max?: Sms_feedbackMaxAggregateInputType
  }

  export type Sms_feedbackGroupByOutputType = {
    id: string
    customerId: string
    smsBody: string
    sentimentScore: number
    actionableNeed: string
    receivedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: Sms_feedbackCountAggregateOutputType | null
    _avg: Sms_feedbackAvgAggregateOutputType | null
    _sum: Sms_feedbackSumAggregateOutputType | null
    _min: Sms_feedbackMinAggregateOutputType | null
    _max: Sms_feedbackMaxAggregateOutputType | null
  }

  type GetSms_feedbackGroupByPayload<T extends sms_feedbackGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Sms_feedbackGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Sms_feedbackGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Sms_feedbackGroupByOutputType[P]>
            : GetScalarType<T[P], Sms_feedbackGroupByOutputType[P]>
        }
      >
    >


  export type sms_feedbackSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerId?: boolean
    smsBody?: boolean
    sentimentScore?: boolean
    actionableNeed?: boolean
    receivedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    customer?: boolean | customerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sms_feedback"]>



  export type sms_feedbackSelectScalar = {
    id?: boolean
    customerId?: boolean
    smsBody?: boolean
    sentimentScore?: boolean
    actionableNeed?: boolean
    receivedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type sms_feedbackOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "customerId" | "smsBody" | "sentimentScore" | "actionableNeed" | "receivedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["sms_feedback"]>
  export type sms_feedbackInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | customerDefaultArgs<ExtArgs>
  }

  export type $sms_feedbackPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "sms_feedback"
    objects: {
      customer: Prisma.$customerPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      customerId: string
      smsBody: string
      sentimentScore: number
      actionableNeed: string
      receivedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["sms_feedback"]>
    composites: {}
  }

  type sms_feedbackGetPayload<S extends boolean | null | undefined | sms_feedbackDefaultArgs> = $Result.GetResult<Prisma.$sms_feedbackPayload, S>

  type sms_feedbackCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<sms_feedbackFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Sms_feedbackCountAggregateInputType | true
    }

  export interface sms_feedbackDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['sms_feedback'], meta: { name: 'sms_feedback' } }
    /**
     * Find zero or one Sms_feedback that matches the filter.
     * @param {sms_feedbackFindUniqueArgs} args - Arguments to find a Sms_feedback
     * @example
     * // Get one Sms_feedback
     * const sms_feedback = await prisma.sms_feedback.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends sms_feedbackFindUniqueArgs>(args: SelectSubset<T, sms_feedbackFindUniqueArgs<ExtArgs>>): Prisma__sms_feedbackClient<$Result.GetResult<Prisma.$sms_feedbackPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Sms_feedback that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {sms_feedbackFindUniqueOrThrowArgs} args - Arguments to find a Sms_feedback
     * @example
     * // Get one Sms_feedback
     * const sms_feedback = await prisma.sms_feedback.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends sms_feedbackFindUniqueOrThrowArgs>(args: SelectSubset<T, sms_feedbackFindUniqueOrThrowArgs<ExtArgs>>): Prisma__sms_feedbackClient<$Result.GetResult<Prisma.$sms_feedbackPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sms_feedback that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sms_feedbackFindFirstArgs} args - Arguments to find a Sms_feedback
     * @example
     * // Get one Sms_feedback
     * const sms_feedback = await prisma.sms_feedback.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends sms_feedbackFindFirstArgs>(args?: SelectSubset<T, sms_feedbackFindFirstArgs<ExtArgs>>): Prisma__sms_feedbackClient<$Result.GetResult<Prisma.$sms_feedbackPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sms_feedback that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sms_feedbackFindFirstOrThrowArgs} args - Arguments to find a Sms_feedback
     * @example
     * // Get one Sms_feedback
     * const sms_feedback = await prisma.sms_feedback.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends sms_feedbackFindFirstOrThrowArgs>(args?: SelectSubset<T, sms_feedbackFindFirstOrThrowArgs<ExtArgs>>): Prisma__sms_feedbackClient<$Result.GetResult<Prisma.$sms_feedbackPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sms_feedbacks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sms_feedbackFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sms_feedbacks
     * const sms_feedbacks = await prisma.sms_feedback.findMany()
     * 
     * // Get first 10 Sms_feedbacks
     * const sms_feedbacks = await prisma.sms_feedback.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sms_feedbackWithIdOnly = await prisma.sms_feedback.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends sms_feedbackFindManyArgs>(args?: SelectSubset<T, sms_feedbackFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sms_feedbackPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Sms_feedback.
     * @param {sms_feedbackCreateArgs} args - Arguments to create a Sms_feedback.
     * @example
     * // Create one Sms_feedback
     * const Sms_feedback = await prisma.sms_feedback.create({
     *   data: {
     *     // ... data to create a Sms_feedback
     *   }
     * })
     * 
     */
    create<T extends sms_feedbackCreateArgs>(args: SelectSubset<T, sms_feedbackCreateArgs<ExtArgs>>): Prisma__sms_feedbackClient<$Result.GetResult<Prisma.$sms_feedbackPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sms_feedbacks.
     * @param {sms_feedbackCreateManyArgs} args - Arguments to create many Sms_feedbacks.
     * @example
     * // Create many Sms_feedbacks
     * const sms_feedback = await prisma.sms_feedback.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends sms_feedbackCreateManyArgs>(args?: SelectSubset<T, sms_feedbackCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Sms_feedback.
     * @param {sms_feedbackDeleteArgs} args - Arguments to delete one Sms_feedback.
     * @example
     * // Delete one Sms_feedback
     * const Sms_feedback = await prisma.sms_feedback.delete({
     *   where: {
     *     // ... filter to delete one Sms_feedback
     *   }
     * })
     * 
     */
    delete<T extends sms_feedbackDeleteArgs>(args: SelectSubset<T, sms_feedbackDeleteArgs<ExtArgs>>): Prisma__sms_feedbackClient<$Result.GetResult<Prisma.$sms_feedbackPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Sms_feedback.
     * @param {sms_feedbackUpdateArgs} args - Arguments to update one Sms_feedback.
     * @example
     * // Update one Sms_feedback
     * const sms_feedback = await prisma.sms_feedback.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends sms_feedbackUpdateArgs>(args: SelectSubset<T, sms_feedbackUpdateArgs<ExtArgs>>): Prisma__sms_feedbackClient<$Result.GetResult<Prisma.$sms_feedbackPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sms_feedbacks.
     * @param {sms_feedbackDeleteManyArgs} args - Arguments to filter Sms_feedbacks to delete.
     * @example
     * // Delete a few Sms_feedbacks
     * const { count } = await prisma.sms_feedback.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends sms_feedbackDeleteManyArgs>(args?: SelectSubset<T, sms_feedbackDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sms_feedbacks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sms_feedbackUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sms_feedbacks
     * const sms_feedback = await prisma.sms_feedback.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends sms_feedbackUpdateManyArgs>(args: SelectSubset<T, sms_feedbackUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Sms_feedback.
     * @param {sms_feedbackUpsertArgs} args - Arguments to update or create a Sms_feedback.
     * @example
     * // Update or create a Sms_feedback
     * const sms_feedback = await prisma.sms_feedback.upsert({
     *   create: {
     *     // ... data to create a Sms_feedback
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Sms_feedback we want to update
     *   }
     * })
     */
    upsert<T extends sms_feedbackUpsertArgs>(args: SelectSubset<T, sms_feedbackUpsertArgs<ExtArgs>>): Prisma__sms_feedbackClient<$Result.GetResult<Prisma.$sms_feedbackPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sms_feedbacks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sms_feedbackCountArgs} args - Arguments to filter Sms_feedbacks to count.
     * @example
     * // Count the number of Sms_feedbacks
     * const count = await prisma.sms_feedback.count({
     *   where: {
     *     // ... the filter for the Sms_feedbacks we want to count
     *   }
     * })
    **/
    count<T extends sms_feedbackCountArgs>(
      args?: Subset<T, sms_feedbackCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Sms_feedbackCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Sms_feedback.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Sms_feedbackAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Sms_feedbackAggregateArgs>(args: Subset<T, Sms_feedbackAggregateArgs>): Prisma.PrismaPromise<GetSms_feedbackAggregateType<T>>

    /**
     * Group by Sms_feedback.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sms_feedbackGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends sms_feedbackGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: sms_feedbackGroupByArgs['orderBy'] }
        : { orderBy?: sms_feedbackGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, sms_feedbackGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSms_feedbackGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the sms_feedback model
   */
  readonly fields: sms_feedbackFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for sms_feedback.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__sms_feedbackClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    customer<T extends customerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, customerDefaultArgs<ExtArgs>>): Prisma__customerClient<$Result.GetResult<Prisma.$customerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the sms_feedback model
   */
  interface sms_feedbackFieldRefs {
    readonly id: FieldRef<"sms_feedback", 'String'>
    readonly customerId: FieldRef<"sms_feedback", 'String'>
    readonly smsBody: FieldRef<"sms_feedback", 'String'>
    readonly sentimentScore: FieldRef<"sms_feedback", 'Int'>
    readonly actionableNeed: FieldRef<"sms_feedback", 'String'>
    readonly receivedAt: FieldRef<"sms_feedback", 'DateTime'>
    readonly createdAt: FieldRef<"sms_feedback", 'DateTime'>
    readonly updatedAt: FieldRef<"sms_feedback", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * sms_feedback findUnique
   */
  export type sms_feedbackFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
    /**
     * Filter, which sms_feedback to fetch.
     */
    where: sms_feedbackWhereUniqueInput
  }

  /**
   * sms_feedback findUniqueOrThrow
   */
  export type sms_feedbackFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
    /**
     * Filter, which sms_feedback to fetch.
     */
    where: sms_feedbackWhereUniqueInput
  }

  /**
   * sms_feedback findFirst
   */
  export type sms_feedbackFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
    /**
     * Filter, which sms_feedback to fetch.
     */
    where?: sms_feedbackWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sms_feedbacks to fetch.
     */
    orderBy?: sms_feedbackOrderByWithRelationInput | sms_feedbackOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for sms_feedbacks.
     */
    cursor?: sms_feedbackWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sms_feedbacks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sms_feedbacks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of sms_feedbacks.
     */
    distinct?: Sms_feedbackScalarFieldEnum | Sms_feedbackScalarFieldEnum[]
  }

  /**
   * sms_feedback findFirstOrThrow
   */
  export type sms_feedbackFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
    /**
     * Filter, which sms_feedback to fetch.
     */
    where?: sms_feedbackWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sms_feedbacks to fetch.
     */
    orderBy?: sms_feedbackOrderByWithRelationInput | sms_feedbackOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for sms_feedbacks.
     */
    cursor?: sms_feedbackWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sms_feedbacks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sms_feedbacks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of sms_feedbacks.
     */
    distinct?: Sms_feedbackScalarFieldEnum | Sms_feedbackScalarFieldEnum[]
  }

  /**
   * sms_feedback findMany
   */
  export type sms_feedbackFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
    /**
     * Filter, which sms_feedbacks to fetch.
     */
    where?: sms_feedbackWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sms_feedbacks to fetch.
     */
    orderBy?: sms_feedbackOrderByWithRelationInput | sms_feedbackOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing sms_feedbacks.
     */
    cursor?: sms_feedbackWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sms_feedbacks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sms_feedbacks.
     */
    skip?: number
    distinct?: Sms_feedbackScalarFieldEnum | Sms_feedbackScalarFieldEnum[]
  }

  /**
   * sms_feedback create
   */
  export type sms_feedbackCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
    /**
     * The data needed to create a sms_feedback.
     */
    data: XOR<sms_feedbackCreateInput, sms_feedbackUncheckedCreateInput>
  }

  /**
   * sms_feedback createMany
   */
  export type sms_feedbackCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many sms_feedbacks.
     */
    data: sms_feedbackCreateManyInput | sms_feedbackCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * sms_feedback update
   */
  export type sms_feedbackUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
    /**
     * The data needed to update a sms_feedback.
     */
    data: XOR<sms_feedbackUpdateInput, sms_feedbackUncheckedUpdateInput>
    /**
     * Choose, which sms_feedback to update.
     */
    where: sms_feedbackWhereUniqueInput
  }

  /**
   * sms_feedback updateMany
   */
  export type sms_feedbackUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update sms_feedbacks.
     */
    data: XOR<sms_feedbackUpdateManyMutationInput, sms_feedbackUncheckedUpdateManyInput>
    /**
     * Filter which sms_feedbacks to update
     */
    where?: sms_feedbackWhereInput
    /**
     * Limit how many sms_feedbacks to update.
     */
    limit?: number
  }

  /**
   * sms_feedback upsert
   */
  export type sms_feedbackUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
    /**
     * The filter to search for the sms_feedback to update in case it exists.
     */
    where: sms_feedbackWhereUniqueInput
    /**
     * In case the sms_feedback found by the `where` argument doesn't exist, create a new sms_feedback with this data.
     */
    create: XOR<sms_feedbackCreateInput, sms_feedbackUncheckedCreateInput>
    /**
     * In case the sms_feedback was found with the provided `where` argument, update it with this data.
     */
    update: XOR<sms_feedbackUpdateInput, sms_feedbackUncheckedUpdateInput>
  }

  /**
   * sms_feedback delete
   */
  export type sms_feedbackDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
    /**
     * Filter which sms_feedback to delete.
     */
    where: sms_feedbackWhereUniqueInput
  }

  /**
   * sms_feedback deleteMany
   */
  export type sms_feedbackDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which sms_feedbacks to delete
     */
    where?: sms_feedbackWhereInput
    /**
     * Limit how many sms_feedbacks to delete.
     */
    limit?: number
  }

  /**
   * sms_feedback without action
   */
  export type sms_feedbackDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sms_feedback
     */
    select?: sms_feedbackSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sms_feedback
     */
    omit?: sms_feedbackOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sms_feedbackInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const Account_userScalarFieldEnum: {
    id: 'id',
    account: 'account',
    password: 'password',
    email: 'email',
    role: 'role',
    displayName: 'displayName',
    phone: 'phone',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type Account_userScalarFieldEnum = (typeof Account_userScalarFieldEnum)[keyof typeof Account_userScalarFieldEnum]


  export const CustomerScalarFieldEnum: {
    id: 'id',
    name: 'name',
    phone: 'phone',
    email: 'email',
    dietaryNotesText: 'dietaryNotesText',
    dietaryTags: 'dietaryTags',
    paymentPreference: 'paymentPreference',
    loyaltyPoints: 'loyaltyPoints',
    visitCount: 'visitCount',
    lastVisitAt: 'lastVisitAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CustomerScalarFieldEnum = (typeof CustomerScalarFieldEnum)[keyof typeof CustomerScalarFieldEnum]


  export const Sale_orderScalarFieldEnum: {
    id: 'id',
    orderNumber: 'orderNumber',
    customerId: 'customerId',
    createdById: 'createdById',
    status: 'status',
    paymentMethod: 'paymentMethod',
    subtotalPrice: 'subtotalPrice',
    rewardDiscountPrice: 'rewardDiscountPrice',
    totalPrice: 'totalPrice',
    rewardApplied: 'rewardApplied',
    loyaltyPointsEarned: 'loyaltyPointsEarned',
    loyaltyPointsRedeemed: 'loyaltyPointsRedeemed',
    buildTitle: 'buildTitle',
    customerSnapshot: 'customerSnapshot',
    pricingSnapshot: 'pricingSnapshot',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    completedAt: 'completedAt',
    cancelledAt: 'cancelledAt'
  };

  export type Sale_orderScalarFieldEnum = (typeof Sale_orderScalarFieldEnum)[keyof typeof Sale_orderScalarFieldEnum]


  export const Sale_order_itemScalarFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    menuItemId: 'menuItemId',
    category: 'category',
    itemName: 'itemName',
    unitPrice: 'unitPrice',
    quantity: 'quantity',
    lineTotalPrice: 'lineTotalPrice',
    isRewardFree: 'isRewardFree',
    sortOrder: 'sortOrder',
    snapshot: 'snapshot'
  };

  export type Sale_order_itemScalarFieldEnum = (typeof Sale_order_itemScalarFieldEnum)[keyof typeof Sale_order_itemScalarFieldEnum]


  export const Menu_itemScalarFieldEnum: {
    id: 'id',
    name: 'name',
    category: 'category',
    price: 'price',
    stockState: 'stockState',
    isPremiumReward: 'isPremiumReward',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type Menu_itemScalarFieldEnum = (typeof Menu_itemScalarFieldEnum)[keyof typeof Menu_itemScalarFieldEnum]


  export const Loyalty_programmeScalarFieldEnum: {
    id: 'id',
    name: 'name',
    isActive: 'isActive',
    pointsPerCompletedOrder: 'pointsPerCompletedOrder',
    rewardPointsCost: 'rewardPointsCost',
    rewardDescription: 'rewardDescription',
    rewardMeta: 'rewardMeta',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type Loyalty_programmeScalarFieldEnum = (typeof Loyalty_programmeScalarFieldEnum)[keyof typeof Loyalty_programmeScalarFieldEnum]


  export const Loyalty_ledgerScalarFieldEnum: {
    id: 'id',
    customerId: 'customerId',
    orderId: 'orderId',
    changePoints: 'changePoints',
    balanceAfter: 'balanceAfter',
    reasonCode: 'reasonCode',
    reasonDetail: 'reasonDetail',
    createdAt: 'createdAt'
  };

  export type Loyalty_ledgerScalarFieldEnum = (typeof Loyalty_ledgerScalarFieldEnum)[keyof typeof Loyalty_ledgerScalarFieldEnum]


  export const Location_contextScalarFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    gpsLat: 'gpsLat',
    gpsLong: 'gpsLong',
    tempF: 'tempF',
    weatherCondition: 'weatherCondition',
    capturedAt: 'capturedAt'
  };

  export type Location_contextScalarFieldEnum = (typeof Location_contextScalarFieldEnum)[keyof typeof Location_contextScalarFieldEnum]


  export const Sms_feedbackScalarFieldEnum: {
    id: 'id',
    customerId: 'customerId',
    smsBody: 'smsBody',
    sentimentScore: 'sentimentScore',
    actionableNeed: 'actionableNeed',
    receivedAt: 'receivedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type Sms_feedbackScalarFieldEnum = (typeof Sms_feedbackScalarFieldEnum)[keyof typeof Sms_feedbackScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const account_userOrderByRelevanceFieldEnum: {
    id: 'id',
    account: 'account',
    password: 'password',
    email: 'email',
    displayName: 'displayName',
    phone: 'phone'
  };

  export type account_userOrderByRelevanceFieldEnum = (typeof account_userOrderByRelevanceFieldEnum)[keyof typeof account_userOrderByRelevanceFieldEnum]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const customerOrderByRelevanceFieldEnum: {
    id: 'id',
    name: 'name',
    phone: 'phone',
    email: 'email',
    dietaryNotesText: 'dietaryNotesText'
  };

  export type customerOrderByRelevanceFieldEnum = (typeof customerOrderByRelevanceFieldEnum)[keyof typeof customerOrderByRelevanceFieldEnum]


  export const sale_orderOrderByRelevanceFieldEnum: {
    id: 'id',
    orderNumber: 'orderNumber',
    customerId: 'customerId',
    createdById: 'createdById',
    buildTitle: 'buildTitle'
  };

  export type sale_orderOrderByRelevanceFieldEnum = (typeof sale_orderOrderByRelevanceFieldEnum)[keyof typeof sale_orderOrderByRelevanceFieldEnum]


  export const sale_order_itemOrderByRelevanceFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    menuItemId: 'menuItemId',
    itemName: 'itemName'
  };

  export type sale_order_itemOrderByRelevanceFieldEnum = (typeof sale_order_itemOrderByRelevanceFieldEnum)[keyof typeof sale_order_itemOrderByRelevanceFieldEnum]


  export const menu_itemOrderByRelevanceFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type menu_itemOrderByRelevanceFieldEnum = (typeof menu_itemOrderByRelevanceFieldEnum)[keyof typeof menu_itemOrderByRelevanceFieldEnum]


  export const loyalty_programmeOrderByRelevanceFieldEnum: {
    id: 'id',
    name: 'name',
    rewardDescription: 'rewardDescription'
  };

  export type loyalty_programmeOrderByRelevanceFieldEnum = (typeof loyalty_programmeOrderByRelevanceFieldEnum)[keyof typeof loyalty_programmeOrderByRelevanceFieldEnum]


  export const loyalty_ledgerOrderByRelevanceFieldEnum: {
    id: 'id',
    customerId: 'customerId',
    orderId: 'orderId',
    reasonCode: 'reasonCode',
    reasonDetail: 'reasonDetail'
  };

  export type loyalty_ledgerOrderByRelevanceFieldEnum = (typeof loyalty_ledgerOrderByRelevanceFieldEnum)[keyof typeof loyalty_ledgerOrderByRelevanceFieldEnum]


  export const location_contextOrderByRelevanceFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    weatherCondition: 'weatherCondition'
  };

  export type location_contextOrderByRelevanceFieldEnum = (typeof location_contextOrderByRelevanceFieldEnum)[keyof typeof location_contextOrderByRelevanceFieldEnum]


  export const sms_feedbackOrderByRelevanceFieldEnum: {
    id: 'id',
    customerId: 'customerId',
    smsBody: 'smsBody',
    actionableNeed: 'actionableNeed'
  };

  export type sms_feedbackOrderByRelevanceFieldEnum = (typeof sms_feedbackOrderByRelevanceFieldEnum)[keyof typeof sms_feedbackOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'user_role'
   */
  export type Enumuser_roleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'user_role'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'payment_method'
   */
  export type Enumpayment_methodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'payment_method'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'order_status'
   */
  export type Enumorder_statusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'order_status'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'menu_item_category'
   */
  export type Enummenu_item_categoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'menu_item_category'>
    


  /**
   * Reference to a field of type 'stock_state'
   */
  export type Enumstock_stateFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'stock_state'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type account_userWhereInput = {
    AND?: account_userWhereInput | account_userWhereInput[]
    OR?: account_userWhereInput[]
    NOT?: account_userWhereInput | account_userWhereInput[]
    id?: StringFilter<"account_user"> | string
    account?: StringFilter<"account_user"> | string
    password?: StringFilter<"account_user"> | string
    email?: StringFilter<"account_user"> | string
    role?: Enumuser_roleFilter<"account_user"> | $Enums.user_role
    displayName?: StringFilter<"account_user"> | string
    phone?: StringNullableFilter<"account_user"> | string | null
    isActive?: BoolFilter<"account_user"> | boolean
    createdAt?: DateTimeFilter<"account_user"> | Date | string
    updatedAt?: DateTimeFilter<"account_user"> | Date | string
    createdOrders?: Sale_orderListRelationFilter
  }

  export type account_userOrderByWithRelationInput = {
    id?: SortOrder
    account?: SortOrder
    password?: SortOrder
    email?: SortOrder
    role?: SortOrder
    displayName?: SortOrder
    phone?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdOrders?: sale_orderOrderByRelationAggregateInput
    _relevance?: account_userOrderByRelevanceInput
  }

  export type account_userWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    account?: string
    email?: string
    AND?: account_userWhereInput | account_userWhereInput[]
    OR?: account_userWhereInput[]
    NOT?: account_userWhereInput | account_userWhereInput[]
    password?: StringFilter<"account_user"> | string
    role?: Enumuser_roleFilter<"account_user"> | $Enums.user_role
    displayName?: StringFilter<"account_user"> | string
    phone?: StringNullableFilter<"account_user"> | string | null
    isActive?: BoolFilter<"account_user"> | boolean
    createdAt?: DateTimeFilter<"account_user"> | Date | string
    updatedAt?: DateTimeFilter<"account_user"> | Date | string
    createdOrders?: Sale_orderListRelationFilter
  }, "id" | "account" | "email">

  export type account_userOrderByWithAggregationInput = {
    id?: SortOrder
    account?: SortOrder
    password?: SortOrder
    email?: SortOrder
    role?: SortOrder
    displayName?: SortOrder
    phone?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: account_userCountOrderByAggregateInput
    _max?: account_userMaxOrderByAggregateInput
    _min?: account_userMinOrderByAggregateInput
  }

  export type account_userScalarWhereWithAggregatesInput = {
    AND?: account_userScalarWhereWithAggregatesInput | account_userScalarWhereWithAggregatesInput[]
    OR?: account_userScalarWhereWithAggregatesInput[]
    NOT?: account_userScalarWhereWithAggregatesInput | account_userScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"account_user"> | string
    account?: StringWithAggregatesFilter<"account_user"> | string
    password?: StringWithAggregatesFilter<"account_user"> | string
    email?: StringWithAggregatesFilter<"account_user"> | string
    role?: Enumuser_roleWithAggregatesFilter<"account_user"> | $Enums.user_role
    displayName?: StringWithAggregatesFilter<"account_user"> | string
    phone?: StringNullableWithAggregatesFilter<"account_user"> | string | null
    isActive?: BoolWithAggregatesFilter<"account_user"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"account_user"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"account_user"> | Date | string
  }

  export type customerWhereInput = {
    AND?: customerWhereInput | customerWhereInput[]
    OR?: customerWhereInput[]
    NOT?: customerWhereInput | customerWhereInput[]
    id?: StringFilter<"customer"> | string
    name?: StringFilter<"customer"> | string
    phone?: StringFilter<"customer"> | string
    email?: StringNullableFilter<"customer"> | string | null
    dietaryNotesText?: StringNullableFilter<"customer"> | string | null
    dietaryTags?: JsonNullableFilter<"customer">
    paymentPreference?: Enumpayment_methodNullableFilter<"customer"> | $Enums.payment_method | null
    loyaltyPoints?: IntFilter<"customer"> | number
    visitCount?: IntFilter<"customer"> | number
    lastVisitAt?: DateTimeNullableFilter<"customer"> | Date | string | null
    createdAt?: DateTimeFilter<"customer"> | Date | string
    updatedAt?: DateTimeFilter<"customer"> | Date | string
    orders?: Sale_orderListRelationFilter
    loyaltyLedgers?: Loyalty_ledgerListRelationFilter
    smsFeedbacks?: Sms_feedbackListRelationFilter
  }

  export type customerOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    email?: SortOrderInput | SortOrder
    dietaryNotesText?: SortOrderInput | SortOrder
    dietaryTags?: SortOrderInput | SortOrder
    paymentPreference?: SortOrderInput | SortOrder
    loyaltyPoints?: SortOrder
    visitCount?: SortOrder
    lastVisitAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    orders?: sale_orderOrderByRelationAggregateInput
    loyaltyLedgers?: loyalty_ledgerOrderByRelationAggregateInput
    smsFeedbacks?: sms_feedbackOrderByRelationAggregateInput
    _relevance?: customerOrderByRelevanceInput
  }

  export type customerWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    phone?: string
    AND?: customerWhereInput | customerWhereInput[]
    OR?: customerWhereInput[]
    NOT?: customerWhereInput | customerWhereInput[]
    name?: StringFilter<"customer"> | string
    email?: StringNullableFilter<"customer"> | string | null
    dietaryNotesText?: StringNullableFilter<"customer"> | string | null
    dietaryTags?: JsonNullableFilter<"customer">
    paymentPreference?: Enumpayment_methodNullableFilter<"customer"> | $Enums.payment_method | null
    loyaltyPoints?: IntFilter<"customer"> | number
    visitCount?: IntFilter<"customer"> | number
    lastVisitAt?: DateTimeNullableFilter<"customer"> | Date | string | null
    createdAt?: DateTimeFilter<"customer"> | Date | string
    updatedAt?: DateTimeFilter<"customer"> | Date | string
    orders?: Sale_orderListRelationFilter
    loyaltyLedgers?: Loyalty_ledgerListRelationFilter
    smsFeedbacks?: Sms_feedbackListRelationFilter
  }, "id" | "phone">

  export type customerOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    email?: SortOrderInput | SortOrder
    dietaryNotesText?: SortOrderInput | SortOrder
    dietaryTags?: SortOrderInput | SortOrder
    paymentPreference?: SortOrderInput | SortOrder
    loyaltyPoints?: SortOrder
    visitCount?: SortOrder
    lastVisitAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: customerCountOrderByAggregateInput
    _avg?: customerAvgOrderByAggregateInput
    _max?: customerMaxOrderByAggregateInput
    _min?: customerMinOrderByAggregateInput
    _sum?: customerSumOrderByAggregateInput
  }

  export type customerScalarWhereWithAggregatesInput = {
    AND?: customerScalarWhereWithAggregatesInput | customerScalarWhereWithAggregatesInput[]
    OR?: customerScalarWhereWithAggregatesInput[]
    NOT?: customerScalarWhereWithAggregatesInput | customerScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"customer"> | string
    name?: StringWithAggregatesFilter<"customer"> | string
    phone?: StringWithAggregatesFilter<"customer"> | string
    email?: StringNullableWithAggregatesFilter<"customer"> | string | null
    dietaryNotesText?: StringNullableWithAggregatesFilter<"customer"> | string | null
    dietaryTags?: JsonNullableWithAggregatesFilter<"customer">
    paymentPreference?: Enumpayment_methodNullableWithAggregatesFilter<"customer"> | $Enums.payment_method | null
    loyaltyPoints?: IntWithAggregatesFilter<"customer"> | number
    visitCount?: IntWithAggregatesFilter<"customer"> | number
    lastVisitAt?: DateTimeNullableWithAggregatesFilter<"customer"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"customer"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"customer"> | Date | string
  }

  export type sale_orderWhereInput = {
    AND?: sale_orderWhereInput | sale_orderWhereInput[]
    OR?: sale_orderWhereInput[]
    NOT?: sale_orderWhereInput | sale_orderWhereInput[]
    id?: StringFilter<"sale_order"> | string
    orderNumber?: StringFilter<"sale_order"> | string
    customerId?: StringNullableFilter<"sale_order"> | string | null
    createdById?: StringFilter<"sale_order"> | string
    status?: Enumorder_statusFilter<"sale_order"> | $Enums.order_status
    paymentMethod?: Enumpayment_methodFilter<"sale_order"> | $Enums.payment_method
    subtotalPrice?: DecimalFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFilter<"sale_order"> | boolean
    loyaltyPointsEarned?: IntFilter<"sale_order"> | number
    loyaltyPointsRedeemed?: IntFilter<"sale_order"> | number
    buildTitle?: StringFilter<"sale_order"> | string
    customerSnapshot?: JsonNullableFilter<"sale_order">
    pricingSnapshot?: JsonFilter<"sale_order">
    createdAt?: DateTimeFilter<"sale_order"> | Date | string
    updatedAt?: DateTimeFilter<"sale_order"> | Date | string
    completedAt?: DateTimeNullableFilter<"sale_order"> | Date | string | null
    cancelledAt?: DateTimeNullableFilter<"sale_order"> | Date | string | null
    customer?: XOR<CustomerNullableScalarRelationFilter, customerWhereInput> | null
    createdBy?: XOR<Account_userScalarRelationFilter, account_userWhereInput>
    items?: Sale_order_itemListRelationFilter
    loyaltyLedgers?: Loyalty_ledgerListRelationFilter
    locationContexts?: Location_contextListRelationFilter
  }

  export type sale_orderOrderByWithRelationInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    customerId?: SortOrderInput | SortOrder
    createdById?: SortOrder
    status?: SortOrder
    paymentMethod?: SortOrder
    subtotalPrice?: SortOrder
    rewardDiscountPrice?: SortOrder
    totalPrice?: SortOrder
    rewardApplied?: SortOrder
    loyaltyPointsEarned?: SortOrder
    loyaltyPointsRedeemed?: SortOrder
    buildTitle?: SortOrder
    customerSnapshot?: SortOrderInput | SortOrder
    pricingSnapshot?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    completedAt?: SortOrderInput | SortOrder
    cancelledAt?: SortOrderInput | SortOrder
    customer?: customerOrderByWithRelationInput
    createdBy?: account_userOrderByWithRelationInput
    items?: sale_order_itemOrderByRelationAggregateInput
    loyaltyLedgers?: loyalty_ledgerOrderByRelationAggregateInput
    locationContexts?: location_contextOrderByRelationAggregateInput
    _relevance?: sale_orderOrderByRelevanceInput
  }

  export type sale_orderWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    orderNumber?: string
    AND?: sale_orderWhereInput | sale_orderWhereInput[]
    OR?: sale_orderWhereInput[]
    NOT?: sale_orderWhereInput | sale_orderWhereInput[]
    customerId?: StringNullableFilter<"sale_order"> | string | null
    createdById?: StringFilter<"sale_order"> | string
    status?: Enumorder_statusFilter<"sale_order"> | $Enums.order_status
    paymentMethod?: Enumpayment_methodFilter<"sale_order"> | $Enums.payment_method
    subtotalPrice?: DecimalFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFilter<"sale_order"> | boolean
    loyaltyPointsEarned?: IntFilter<"sale_order"> | number
    loyaltyPointsRedeemed?: IntFilter<"sale_order"> | number
    buildTitle?: StringFilter<"sale_order"> | string
    customerSnapshot?: JsonNullableFilter<"sale_order">
    pricingSnapshot?: JsonFilter<"sale_order">
    createdAt?: DateTimeFilter<"sale_order"> | Date | string
    updatedAt?: DateTimeFilter<"sale_order"> | Date | string
    completedAt?: DateTimeNullableFilter<"sale_order"> | Date | string | null
    cancelledAt?: DateTimeNullableFilter<"sale_order"> | Date | string | null
    customer?: XOR<CustomerNullableScalarRelationFilter, customerWhereInput> | null
    createdBy?: XOR<Account_userScalarRelationFilter, account_userWhereInput>
    items?: Sale_order_itemListRelationFilter
    loyaltyLedgers?: Loyalty_ledgerListRelationFilter
    locationContexts?: Location_contextListRelationFilter
  }, "id" | "orderNumber">

  export type sale_orderOrderByWithAggregationInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    customerId?: SortOrderInput | SortOrder
    createdById?: SortOrder
    status?: SortOrder
    paymentMethod?: SortOrder
    subtotalPrice?: SortOrder
    rewardDiscountPrice?: SortOrder
    totalPrice?: SortOrder
    rewardApplied?: SortOrder
    loyaltyPointsEarned?: SortOrder
    loyaltyPointsRedeemed?: SortOrder
    buildTitle?: SortOrder
    customerSnapshot?: SortOrderInput | SortOrder
    pricingSnapshot?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    completedAt?: SortOrderInput | SortOrder
    cancelledAt?: SortOrderInput | SortOrder
    _count?: sale_orderCountOrderByAggregateInput
    _avg?: sale_orderAvgOrderByAggregateInput
    _max?: sale_orderMaxOrderByAggregateInput
    _min?: sale_orderMinOrderByAggregateInput
    _sum?: sale_orderSumOrderByAggregateInput
  }

  export type sale_orderScalarWhereWithAggregatesInput = {
    AND?: sale_orderScalarWhereWithAggregatesInput | sale_orderScalarWhereWithAggregatesInput[]
    OR?: sale_orderScalarWhereWithAggregatesInput[]
    NOT?: sale_orderScalarWhereWithAggregatesInput | sale_orderScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"sale_order"> | string
    orderNumber?: StringWithAggregatesFilter<"sale_order"> | string
    customerId?: StringNullableWithAggregatesFilter<"sale_order"> | string | null
    createdById?: StringWithAggregatesFilter<"sale_order"> | string
    status?: Enumorder_statusWithAggregatesFilter<"sale_order"> | $Enums.order_status
    paymentMethod?: Enumpayment_methodWithAggregatesFilter<"sale_order"> | $Enums.payment_method
    subtotalPrice?: DecimalWithAggregatesFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalWithAggregatesFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalWithAggregatesFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolWithAggregatesFilter<"sale_order"> | boolean
    loyaltyPointsEarned?: IntWithAggregatesFilter<"sale_order"> | number
    loyaltyPointsRedeemed?: IntWithAggregatesFilter<"sale_order"> | number
    buildTitle?: StringWithAggregatesFilter<"sale_order"> | string
    customerSnapshot?: JsonNullableWithAggregatesFilter<"sale_order">
    pricingSnapshot?: JsonWithAggregatesFilter<"sale_order">
    createdAt?: DateTimeWithAggregatesFilter<"sale_order"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"sale_order"> | Date | string
    completedAt?: DateTimeNullableWithAggregatesFilter<"sale_order"> | Date | string | null
    cancelledAt?: DateTimeNullableWithAggregatesFilter<"sale_order"> | Date | string | null
  }

  export type sale_order_itemWhereInput = {
    AND?: sale_order_itemWhereInput | sale_order_itemWhereInput[]
    OR?: sale_order_itemWhereInput[]
    NOT?: sale_order_itemWhereInput | sale_order_itemWhereInput[]
    id?: StringFilter<"sale_order_item"> | string
    orderId?: StringFilter<"sale_order_item"> | string
    menuItemId?: StringNullableFilter<"sale_order_item"> | string | null
    category?: Enummenu_item_categoryFilter<"sale_order_item"> | $Enums.menu_item_category
    itemName?: StringFilter<"sale_order_item"> | string
    unitPrice?: DecimalFilter<"sale_order_item"> | Decimal | DecimalJsLike | number | string
    quantity?: IntFilter<"sale_order_item"> | number
    lineTotalPrice?: DecimalFilter<"sale_order_item"> | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFilter<"sale_order_item"> | boolean
    sortOrder?: IntFilter<"sale_order_item"> | number
    snapshot?: JsonNullableFilter<"sale_order_item">
    order?: XOR<Sale_orderScalarRelationFilter, sale_orderWhereInput>
    menuItem?: XOR<Menu_itemNullableScalarRelationFilter, menu_itemWhereInput> | null
  }

  export type sale_order_itemOrderByWithRelationInput = {
    id?: SortOrder
    orderId?: SortOrder
    menuItemId?: SortOrderInput | SortOrder
    category?: SortOrder
    itemName?: SortOrder
    unitPrice?: SortOrder
    quantity?: SortOrder
    lineTotalPrice?: SortOrder
    isRewardFree?: SortOrder
    sortOrder?: SortOrder
    snapshot?: SortOrderInput | SortOrder
    order?: sale_orderOrderByWithRelationInput
    menuItem?: menu_itemOrderByWithRelationInput
    _relevance?: sale_order_itemOrderByRelevanceInput
  }

  export type sale_order_itemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: sale_order_itemWhereInput | sale_order_itemWhereInput[]
    OR?: sale_order_itemWhereInput[]
    NOT?: sale_order_itemWhereInput | sale_order_itemWhereInput[]
    orderId?: StringFilter<"sale_order_item"> | string
    menuItemId?: StringNullableFilter<"sale_order_item"> | string | null
    category?: Enummenu_item_categoryFilter<"sale_order_item"> | $Enums.menu_item_category
    itemName?: StringFilter<"sale_order_item"> | string
    unitPrice?: DecimalFilter<"sale_order_item"> | Decimal | DecimalJsLike | number | string
    quantity?: IntFilter<"sale_order_item"> | number
    lineTotalPrice?: DecimalFilter<"sale_order_item"> | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFilter<"sale_order_item"> | boolean
    sortOrder?: IntFilter<"sale_order_item"> | number
    snapshot?: JsonNullableFilter<"sale_order_item">
    order?: XOR<Sale_orderScalarRelationFilter, sale_orderWhereInput>
    menuItem?: XOR<Menu_itemNullableScalarRelationFilter, menu_itemWhereInput> | null
  }, "id">

  export type sale_order_itemOrderByWithAggregationInput = {
    id?: SortOrder
    orderId?: SortOrder
    menuItemId?: SortOrderInput | SortOrder
    category?: SortOrder
    itemName?: SortOrder
    unitPrice?: SortOrder
    quantity?: SortOrder
    lineTotalPrice?: SortOrder
    isRewardFree?: SortOrder
    sortOrder?: SortOrder
    snapshot?: SortOrderInput | SortOrder
    _count?: sale_order_itemCountOrderByAggregateInput
    _avg?: sale_order_itemAvgOrderByAggregateInput
    _max?: sale_order_itemMaxOrderByAggregateInput
    _min?: sale_order_itemMinOrderByAggregateInput
    _sum?: sale_order_itemSumOrderByAggregateInput
  }

  export type sale_order_itemScalarWhereWithAggregatesInput = {
    AND?: sale_order_itemScalarWhereWithAggregatesInput | sale_order_itemScalarWhereWithAggregatesInput[]
    OR?: sale_order_itemScalarWhereWithAggregatesInput[]
    NOT?: sale_order_itemScalarWhereWithAggregatesInput | sale_order_itemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"sale_order_item"> | string
    orderId?: StringWithAggregatesFilter<"sale_order_item"> | string
    menuItemId?: StringNullableWithAggregatesFilter<"sale_order_item"> | string | null
    category?: Enummenu_item_categoryWithAggregatesFilter<"sale_order_item"> | $Enums.menu_item_category
    itemName?: StringWithAggregatesFilter<"sale_order_item"> | string
    unitPrice?: DecimalWithAggregatesFilter<"sale_order_item"> | Decimal | DecimalJsLike | number | string
    quantity?: IntWithAggregatesFilter<"sale_order_item"> | number
    lineTotalPrice?: DecimalWithAggregatesFilter<"sale_order_item"> | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolWithAggregatesFilter<"sale_order_item"> | boolean
    sortOrder?: IntWithAggregatesFilter<"sale_order_item"> | number
    snapshot?: JsonNullableWithAggregatesFilter<"sale_order_item">
  }

  export type menu_itemWhereInput = {
    AND?: menu_itemWhereInput | menu_itemWhereInput[]
    OR?: menu_itemWhereInput[]
    NOT?: menu_itemWhereInput | menu_itemWhereInput[]
    id?: StringFilter<"menu_item"> | string
    name?: StringFilter<"menu_item"> | string
    category?: Enummenu_item_categoryFilter<"menu_item"> | $Enums.menu_item_category
    price?: DecimalFilter<"menu_item"> | Decimal | DecimalJsLike | number | string
    stockState?: Enumstock_stateFilter<"menu_item"> | $Enums.stock_state
    isPremiumReward?: BoolFilter<"menu_item"> | boolean
    createdAt?: DateTimeFilter<"menu_item"> | Date | string
    updatedAt?: DateTimeFilter<"menu_item"> | Date | string
    orderItems?: Sale_order_itemListRelationFilter
  }

  export type menu_itemOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    price?: SortOrder
    stockState?: SortOrder
    isPremiumReward?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    orderItems?: sale_order_itemOrderByRelationAggregateInput
    _relevance?: menu_itemOrderByRelevanceInput
  }

  export type menu_itemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: menu_itemWhereInput | menu_itemWhereInput[]
    OR?: menu_itemWhereInput[]
    NOT?: menu_itemWhereInput | menu_itemWhereInput[]
    category?: Enummenu_item_categoryFilter<"menu_item"> | $Enums.menu_item_category
    price?: DecimalFilter<"menu_item"> | Decimal | DecimalJsLike | number | string
    stockState?: Enumstock_stateFilter<"menu_item"> | $Enums.stock_state
    isPremiumReward?: BoolFilter<"menu_item"> | boolean
    createdAt?: DateTimeFilter<"menu_item"> | Date | string
    updatedAt?: DateTimeFilter<"menu_item"> | Date | string
    orderItems?: Sale_order_itemListRelationFilter
  }, "id" | "name">

  export type menu_itemOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    price?: SortOrder
    stockState?: SortOrder
    isPremiumReward?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: menu_itemCountOrderByAggregateInput
    _avg?: menu_itemAvgOrderByAggregateInput
    _max?: menu_itemMaxOrderByAggregateInput
    _min?: menu_itemMinOrderByAggregateInput
    _sum?: menu_itemSumOrderByAggregateInput
  }

  export type menu_itemScalarWhereWithAggregatesInput = {
    AND?: menu_itemScalarWhereWithAggregatesInput | menu_itemScalarWhereWithAggregatesInput[]
    OR?: menu_itemScalarWhereWithAggregatesInput[]
    NOT?: menu_itemScalarWhereWithAggregatesInput | menu_itemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"menu_item"> | string
    name?: StringWithAggregatesFilter<"menu_item"> | string
    category?: Enummenu_item_categoryWithAggregatesFilter<"menu_item"> | $Enums.menu_item_category
    price?: DecimalWithAggregatesFilter<"menu_item"> | Decimal | DecimalJsLike | number | string
    stockState?: Enumstock_stateWithAggregatesFilter<"menu_item"> | $Enums.stock_state
    isPremiumReward?: BoolWithAggregatesFilter<"menu_item"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"menu_item"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"menu_item"> | Date | string
  }

  export type loyalty_programmeWhereInput = {
    AND?: loyalty_programmeWhereInput | loyalty_programmeWhereInput[]
    OR?: loyalty_programmeWhereInput[]
    NOT?: loyalty_programmeWhereInput | loyalty_programmeWhereInput[]
    id?: StringFilter<"loyalty_programme"> | string
    name?: StringFilter<"loyalty_programme"> | string
    isActive?: BoolFilter<"loyalty_programme"> | boolean
    pointsPerCompletedOrder?: IntFilter<"loyalty_programme"> | number
    rewardPointsCost?: IntFilter<"loyalty_programme"> | number
    rewardDescription?: StringFilter<"loyalty_programme"> | string
    rewardMeta?: JsonNullableFilter<"loyalty_programme">
    createdAt?: DateTimeFilter<"loyalty_programme"> | Date | string
    updatedAt?: DateTimeFilter<"loyalty_programme"> | Date | string
  }

  export type loyalty_programmeOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    isActive?: SortOrder
    pointsPerCompletedOrder?: SortOrder
    rewardPointsCost?: SortOrder
    rewardDescription?: SortOrder
    rewardMeta?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _relevance?: loyalty_programmeOrderByRelevanceInput
  }

  export type loyalty_programmeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: loyalty_programmeWhereInput | loyalty_programmeWhereInput[]
    OR?: loyalty_programmeWhereInput[]
    NOT?: loyalty_programmeWhereInput | loyalty_programmeWhereInput[]
    name?: StringFilter<"loyalty_programme"> | string
    isActive?: BoolFilter<"loyalty_programme"> | boolean
    pointsPerCompletedOrder?: IntFilter<"loyalty_programme"> | number
    rewardPointsCost?: IntFilter<"loyalty_programme"> | number
    rewardDescription?: StringFilter<"loyalty_programme"> | string
    rewardMeta?: JsonNullableFilter<"loyalty_programme">
    createdAt?: DateTimeFilter<"loyalty_programme"> | Date | string
    updatedAt?: DateTimeFilter<"loyalty_programme"> | Date | string
  }, "id">

  export type loyalty_programmeOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    isActive?: SortOrder
    pointsPerCompletedOrder?: SortOrder
    rewardPointsCost?: SortOrder
    rewardDescription?: SortOrder
    rewardMeta?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: loyalty_programmeCountOrderByAggregateInput
    _avg?: loyalty_programmeAvgOrderByAggregateInput
    _max?: loyalty_programmeMaxOrderByAggregateInput
    _min?: loyalty_programmeMinOrderByAggregateInput
    _sum?: loyalty_programmeSumOrderByAggregateInput
  }

  export type loyalty_programmeScalarWhereWithAggregatesInput = {
    AND?: loyalty_programmeScalarWhereWithAggregatesInput | loyalty_programmeScalarWhereWithAggregatesInput[]
    OR?: loyalty_programmeScalarWhereWithAggregatesInput[]
    NOT?: loyalty_programmeScalarWhereWithAggregatesInput | loyalty_programmeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"loyalty_programme"> | string
    name?: StringWithAggregatesFilter<"loyalty_programme"> | string
    isActive?: BoolWithAggregatesFilter<"loyalty_programme"> | boolean
    pointsPerCompletedOrder?: IntWithAggregatesFilter<"loyalty_programme"> | number
    rewardPointsCost?: IntWithAggregatesFilter<"loyalty_programme"> | number
    rewardDescription?: StringWithAggregatesFilter<"loyalty_programme"> | string
    rewardMeta?: JsonNullableWithAggregatesFilter<"loyalty_programme">
    createdAt?: DateTimeWithAggregatesFilter<"loyalty_programme"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"loyalty_programme"> | Date | string
  }

  export type loyalty_ledgerWhereInput = {
    AND?: loyalty_ledgerWhereInput | loyalty_ledgerWhereInput[]
    OR?: loyalty_ledgerWhereInput[]
    NOT?: loyalty_ledgerWhereInput | loyalty_ledgerWhereInput[]
    id?: StringFilter<"loyalty_ledger"> | string
    customerId?: StringFilter<"loyalty_ledger"> | string
    orderId?: StringNullableFilter<"loyalty_ledger"> | string | null
    changePoints?: IntFilter<"loyalty_ledger"> | number
    balanceAfter?: IntFilter<"loyalty_ledger"> | number
    reasonCode?: StringFilter<"loyalty_ledger"> | string
    reasonDetail?: StringNullableFilter<"loyalty_ledger"> | string | null
    createdAt?: DateTimeFilter<"loyalty_ledger"> | Date | string
    customer?: XOR<CustomerScalarRelationFilter, customerWhereInput>
    order?: XOR<Sale_orderNullableScalarRelationFilter, sale_orderWhereInput> | null
  }

  export type loyalty_ledgerOrderByWithRelationInput = {
    id?: SortOrder
    customerId?: SortOrder
    orderId?: SortOrderInput | SortOrder
    changePoints?: SortOrder
    balanceAfter?: SortOrder
    reasonCode?: SortOrder
    reasonDetail?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    customer?: customerOrderByWithRelationInput
    order?: sale_orderOrderByWithRelationInput
    _relevance?: loyalty_ledgerOrderByRelevanceInput
  }

  export type loyalty_ledgerWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: loyalty_ledgerWhereInput | loyalty_ledgerWhereInput[]
    OR?: loyalty_ledgerWhereInput[]
    NOT?: loyalty_ledgerWhereInput | loyalty_ledgerWhereInput[]
    customerId?: StringFilter<"loyalty_ledger"> | string
    orderId?: StringNullableFilter<"loyalty_ledger"> | string | null
    changePoints?: IntFilter<"loyalty_ledger"> | number
    balanceAfter?: IntFilter<"loyalty_ledger"> | number
    reasonCode?: StringFilter<"loyalty_ledger"> | string
    reasonDetail?: StringNullableFilter<"loyalty_ledger"> | string | null
    createdAt?: DateTimeFilter<"loyalty_ledger"> | Date | string
    customer?: XOR<CustomerScalarRelationFilter, customerWhereInput>
    order?: XOR<Sale_orderNullableScalarRelationFilter, sale_orderWhereInput> | null
  }, "id">

  export type loyalty_ledgerOrderByWithAggregationInput = {
    id?: SortOrder
    customerId?: SortOrder
    orderId?: SortOrderInput | SortOrder
    changePoints?: SortOrder
    balanceAfter?: SortOrder
    reasonCode?: SortOrder
    reasonDetail?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: loyalty_ledgerCountOrderByAggregateInput
    _avg?: loyalty_ledgerAvgOrderByAggregateInput
    _max?: loyalty_ledgerMaxOrderByAggregateInput
    _min?: loyalty_ledgerMinOrderByAggregateInput
    _sum?: loyalty_ledgerSumOrderByAggregateInput
  }

  export type loyalty_ledgerScalarWhereWithAggregatesInput = {
    AND?: loyalty_ledgerScalarWhereWithAggregatesInput | loyalty_ledgerScalarWhereWithAggregatesInput[]
    OR?: loyalty_ledgerScalarWhereWithAggregatesInput[]
    NOT?: loyalty_ledgerScalarWhereWithAggregatesInput | loyalty_ledgerScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"loyalty_ledger"> | string
    customerId?: StringWithAggregatesFilter<"loyalty_ledger"> | string
    orderId?: StringNullableWithAggregatesFilter<"loyalty_ledger"> | string | null
    changePoints?: IntWithAggregatesFilter<"loyalty_ledger"> | number
    balanceAfter?: IntWithAggregatesFilter<"loyalty_ledger"> | number
    reasonCode?: StringWithAggregatesFilter<"loyalty_ledger"> | string
    reasonDetail?: StringNullableWithAggregatesFilter<"loyalty_ledger"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"loyalty_ledger"> | Date | string
  }

  export type location_contextWhereInput = {
    AND?: location_contextWhereInput | location_contextWhereInput[]
    OR?: location_contextWhereInput[]
    NOT?: location_contextWhereInput | location_contextWhereInput[]
    id?: StringFilter<"location_context"> | string
    orderId?: StringFilter<"location_context"> | string
    gpsLat?: DecimalNullableFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    gpsLong?: DecimalNullableFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    tempF?: DecimalNullableFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: StringNullableFilter<"location_context"> | string | null
    capturedAt?: DateTimeFilter<"location_context"> | Date | string
    order?: XOR<Sale_orderScalarRelationFilter, sale_orderWhereInput>
  }

  export type location_contextOrderByWithRelationInput = {
    id?: SortOrder
    orderId?: SortOrder
    gpsLat?: SortOrderInput | SortOrder
    gpsLong?: SortOrderInput | SortOrder
    tempF?: SortOrderInput | SortOrder
    weatherCondition?: SortOrderInput | SortOrder
    capturedAt?: SortOrder
    order?: sale_orderOrderByWithRelationInput
    _relevance?: location_contextOrderByRelevanceInput
  }

  export type location_contextWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: location_contextWhereInput | location_contextWhereInput[]
    OR?: location_contextWhereInput[]
    NOT?: location_contextWhereInput | location_contextWhereInput[]
    orderId?: StringFilter<"location_context"> | string
    gpsLat?: DecimalNullableFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    gpsLong?: DecimalNullableFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    tempF?: DecimalNullableFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: StringNullableFilter<"location_context"> | string | null
    capturedAt?: DateTimeFilter<"location_context"> | Date | string
    order?: XOR<Sale_orderScalarRelationFilter, sale_orderWhereInput>
  }, "id">

  export type location_contextOrderByWithAggregationInput = {
    id?: SortOrder
    orderId?: SortOrder
    gpsLat?: SortOrderInput | SortOrder
    gpsLong?: SortOrderInput | SortOrder
    tempF?: SortOrderInput | SortOrder
    weatherCondition?: SortOrderInput | SortOrder
    capturedAt?: SortOrder
    _count?: location_contextCountOrderByAggregateInput
    _avg?: location_contextAvgOrderByAggregateInput
    _max?: location_contextMaxOrderByAggregateInput
    _min?: location_contextMinOrderByAggregateInput
    _sum?: location_contextSumOrderByAggregateInput
  }

  export type location_contextScalarWhereWithAggregatesInput = {
    AND?: location_contextScalarWhereWithAggregatesInput | location_contextScalarWhereWithAggregatesInput[]
    OR?: location_contextScalarWhereWithAggregatesInput[]
    NOT?: location_contextScalarWhereWithAggregatesInput | location_contextScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"location_context"> | string
    orderId?: StringWithAggregatesFilter<"location_context"> | string
    gpsLat?: DecimalNullableWithAggregatesFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    gpsLong?: DecimalNullableWithAggregatesFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    tempF?: DecimalNullableWithAggregatesFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: StringNullableWithAggregatesFilter<"location_context"> | string | null
    capturedAt?: DateTimeWithAggregatesFilter<"location_context"> | Date | string
  }

  export type sms_feedbackWhereInput = {
    AND?: sms_feedbackWhereInput | sms_feedbackWhereInput[]
    OR?: sms_feedbackWhereInput[]
    NOT?: sms_feedbackWhereInput | sms_feedbackWhereInput[]
    id?: StringFilter<"sms_feedback"> | string
    customerId?: StringFilter<"sms_feedback"> | string
    smsBody?: StringFilter<"sms_feedback"> | string
    sentimentScore?: IntFilter<"sms_feedback"> | number
    actionableNeed?: StringFilter<"sms_feedback"> | string
    receivedAt?: DateTimeFilter<"sms_feedback"> | Date | string
    createdAt?: DateTimeFilter<"sms_feedback"> | Date | string
    updatedAt?: DateTimeFilter<"sms_feedback"> | Date | string
    customer?: XOR<CustomerScalarRelationFilter, customerWhereInput>
  }

  export type sms_feedbackOrderByWithRelationInput = {
    id?: SortOrder
    customerId?: SortOrder
    smsBody?: SortOrder
    sentimentScore?: SortOrder
    actionableNeed?: SortOrder
    receivedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    customer?: customerOrderByWithRelationInput
    _relevance?: sms_feedbackOrderByRelevanceInput
  }

  export type sms_feedbackWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: sms_feedbackWhereInput | sms_feedbackWhereInput[]
    OR?: sms_feedbackWhereInput[]
    NOT?: sms_feedbackWhereInput | sms_feedbackWhereInput[]
    customerId?: StringFilter<"sms_feedback"> | string
    smsBody?: StringFilter<"sms_feedback"> | string
    sentimentScore?: IntFilter<"sms_feedback"> | number
    actionableNeed?: StringFilter<"sms_feedback"> | string
    receivedAt?: DateTimeFilter<"sms_feedback"> | Date | string
    createdAt?: DateTimeFilter<"sms_feedback"> | Date | string
    updatedAt?: DateTimeFilter<"sms_feedback"> | Date | string
    customer?: XOR<CustomerScalarRelationFilter, customerWhereInput>
  }, "id">

  export type sms_feedbackOrderByWithAggregationInput = {
    id?: SortOrder
    customerId?: SortOrder
    smsBody?: SortOrder
    sentimentScore?: SortOrder
    actionableNeed?: SortOrder
    receivedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: sms_feedbackCountOrderByAggregateInput
    _avg?: sms_feedbackAvgOrderByAggregateInput
    _max?: sms_feedbackMaxOrderByAggregateInput
    _min?: sms_feedbackMinOrderByAggregateInput
    _sum?: sms_feedbackSumOrderByAggregateInput
  }

  export type sms_feedbackScalarWhereWithAggregatesInput = {
    AND?: sms_feedbackScalarWhereWithAggregatesInput | sms_feedbackScalarWhereWithAggregatesInput[]
    OR?: sms_feedbackScalarWhereWithAggregatesInput[]
    NOT?: sms_feedbackScalarWhereWithAggregatesInput | sms_feedbackScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"sms_feedback"> | string
    customerId?: StringWithAggregatesFilter<"sms_feedback"> | string
    smsBody?: StringWithAggregatesFilter<"sms_feedback"> | string
    sentimentScore?: IntWithAggregatesFilter<"sms_feedback"> | number
    actionableNeed?: StringWithAggregatesFilter<"sms_feedback"> | string
    receivedAt?: DateTimeWithAggregatesFilter<"sms_feedback"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"sms_feedback"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"sms_feedback"> | Date | string
  }

  export type account_userCreateInput = {
    id?: string
    account: string
    password: string
    email: string
    role: $Enums.user_role
    displayName: string
    phone?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    createdOrders?: sale_orderCreateNestedManyWithoutCreatedByInput
  }

  export type account_userUncheckedCreateInput = {
    id?: string
    account: string
    password: string
    email: string
    role: $Enums.user_role
    displayName: string
    phone?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    createdOrders?: sale_orderUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type account_userUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    account?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: Enumuser_roleFieldUpdateOperationsInput | $Enums.user_role
    displayName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdOrders?: sale_orderUpdateManyWithoutCreatedByNestedInput
  }

  export type account_userUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    account?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: Enumuser_roleFieldUpdateOperationsInput | $Enums.user_role
    displayName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdOrders?: sale_orderUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type account_userCreateManyInput = {
    id?: string
    account: string
    password: string
    email: string
    role: $Enums.user_role
    displayName: string
    phone?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type account_userUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    account?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: Enumuser_roleFieldUpdateOperationsInput | $Enums.user_role
    displayName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type account_userUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    account?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: Enumuser_roleFieldUpdateOperationsInput | $Enums.user_role
    displayName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type customerCreateInput = {
    id?: string
    name: string
    phone: string
    email?: string | null
    dietaryNotesText?: string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: $Enums.payment_method | null
    loyaltyPoints?: number
    visitCount?: number
    lastVisitAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    orders?: sale_orderCreateNestedManyWithoutCustomerInput
    loyaltyLedgers?: loyalty_ledgerCreateNestedManyWithoutCustomerInput
    smsFeedbacks?: sms_feedbackCreateNestedManyWithoutCustomerInput
  }

  export type customerUncheckedCreateInput = {
    id?: string
    name: string
    phone: string
    email?: string | null
    dietaryNotesText?: string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: $Enums.payment_method | null
    loyaltyPoints?: number
    visitCount?: number
    lastVisitAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    orders?: sale_orderUncheckedCreateNestedManyWithoutCustomerInput
    loyaltyLedgers?: loyalty_ledgerUncheckedCreateNestedManyWithoutCustomerInput
    smsFeedbacks?: sms_feedbackUncheckedCreateNestedManyWithoutCustomerInput
  }

  export type customerUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryNotesText?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: NullableEnumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method | null
    loyaltyPoints?: IntFieldUpdateOperationsInput | number
    visitCount?: IntFieldUpdateOperationsInput | number
    lastVisitAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: sale_orderUpdateManyWithoutCustomerNestedInput
    loyaltyLedgers?: loyalty_ledgerUpdateManyWithoutCustomerNestedInput
    smsFeedbacks?: sms_feedbackUpdateManyWithoutCustomerNestedInput
  }

  export type customerUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryNotesText?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: NullableEnumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method | null
    loyaltyPoints?: IntFieldUpdateOperationsInput | number
    visitCount?: IntFieldUpdateOperationsInput | number
    lastVisitAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: sale_orderUncheckedUpdateManyWithoutCustomerNestedInput
    loyaltyLedgers?: loyalty_ledgerUncheckedUpdateManyWithoutCustomerNestedInput
    smsFeedbacks?: sms_feedbackUncheckedUpdateManyWithoutCustomerNestedInput
  }

  export type customerCreateManyInput = {
    id?: string
    name: string
    phone: string
    email?: string | null
    dietaryNotesText?: string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: $Enums.payment_method | null
    loyaltyPoints?: number
    visitCount?: number
    lastVisitAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type customerUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryNotesText?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: NullableEnumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method | null
    loyaltyPoints?: IntFieldUpdateOperationsInput | number
    visitCount?: IntFieldUpdateOperationsInput | number
    lastVisitAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type customerUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryNotesText?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: NullableEnumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method | null
    loyaltyPoints?: IntFieldUpdateOperationsInput | number
    visitCount?: IntFieldUpdateOperationsInput | number
    lastVisitAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sale_orderCreateInput = {
    id?: string
    orderNumber: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    customer?: customerCreateNestedOneWithoutOrdersInput
    createdBy: account_userCreateNestedOneWithoutCreatedOrdersInput
    items?: sale_order_itemCreateNestedManyWithoutOrderInput
    loyaltyLedgers?: loyalty_ledgerCreateNestedManyWithoutOrderInput
    locationContexts?: location_contextCreateNestedManyWithoutOrderInput
  }

  export type sale_orderUncheckedCreateInput = {
    id?: string
    orderNumber: string
    customerId?: string | null
    createdById: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    items?: sale_order_itemUncheckedCreateNestedManyWithoutOrderInput
    loyaltyLedgers?: loyalty_ledgerUncheckedCreateNestedManyWithoutOrderInput
    locationContexts?: location_contextUncheckedCreateNestedManyWithoutOrderInput
  }

  export type sale_orderUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customer?: customerUpdateOneWithoutOrdersNestedInput
    createdBy?: account_userUpdateOneRequiredWithoutCreatedOrdersNestedInput
    items?: sale_order_itemUpdateManyWithoutOrderNestedInput
    loyaltyLedgers?: loyalty_ledgerUpdateManyWithoutOrderNestedInput
    locationContexts?: location_contextUpdateManyWithoutOrderNestedInput
  }

  export type sale_orderUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerId?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    items?: sale_order_itemUncheckedUpdateManyWithoutOrderNestedInput
    loyaltyLedgers?: loyalty_ledgerUncheckedUpdateManyWithoutOrderNestedInput
    locationContexts?: location_contextUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type sale_orderCreateManyInput = {
    id?: string
    orderNumber: string
    customerId?: string | null
    createdById: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
  }

  export type sale_orderUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type sale_orderUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerId?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type sale_order_itemCreateInput = {
    id?: string
    category: $Enums.menu_item_category
    itemName: string
    unitPrice: Decimal | DecimalJsLike | number | string
    quantity?: number
    lineTotalPrice: Decimal | DecimalJsLike | number | string
    isRewardFree?: boolean
    sortOrder?: number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
    order: sale_orderCreateNestedOneWithoutItemsInput
    menuItem?: menu_itemCreateNestedOneWithoutOrderItemsInput
  }

  export type sale_order_itemUncheckedCreateInput = {
    id?: string
    orderId: string
    menuItemId?: string | null
    category: $Enums.menu_item_category
    itemName: string
    unitPrice: Decimal | DecimalJsLike | number | string
    quantity?: number
    lineTotalPrice: Decimal | DecimalJsLike | number | string
    isRewardFree?: boolean
    sortOrder?: number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type sale_order_itemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    itemName?: StringFieldUpdateOperationsInput | string
    unitPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: IntFieldUpdateOperationsInput | number
    lineTotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
    order?: sale_orderUpdateOneRequiredWithoutItemsNestedInput
    menuItem?: menu_itemUpdateOneWithoutOrderItemsNestedInput
  }

  export type sale_order_itemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    menuItemId?: NullableStringFieldUpdateOperationsInput | string | null
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    itemName?: StringFieldUpdateOperationsInput | string
    unitPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: IntFieldUpdateOperationsInput | number
    lineTotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type sale_order_itemCreateManyInput = {
    id?: string
    orderId: string
    menuItemId?: string | null
    category: $Enums.menu_item_category
    itemName: string
    unitPrice: Decimal | DecimalJsLike | number | string
    quantity?: number
    lineTotalPrice: Decimal | DecimalJsLike | number | string
    isRewardFree?: boolean
    sortOrder?: number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type sale_order_itemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    itemName?: StringFieldUpdateOperationsInput | string
    unitPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: IntFieldUpdateOperationsInput | number
    lineTotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type sale_order_itemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    menuItemId?: NullableStringFieldUpdateOperationsInput | string | null
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    itemName?: StringFieldUpdateOperationsInput | string
    unitPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: IntFieldUpdateOperationsInput | number
    lineTotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type menu_itemCreateInput = {
    id?: string
    name: string
    category: $Enums.menu_item_category
    price: Decimal | DecimalJsLike | number | string
    stockState?: $Enums.stock_state
    isPremiumReward?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    orderItems?: sale_order_itemCreateNestedManyWithoutMenuItemInput
  }

  export type menu_itemUncheckedCreateInput = {
    id?: string
    name: string
    category: $Enums.menu_item_category
    price: Decimal | DecimalJsLike | number | string
    stockState?: $Enums.stock_state
    isPremiumReward?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    orderItems?: sale_order_itemUncheckedCreateNestedManyWithoutMenuItemInput
  }

  export type menu_itemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stockState?: Enumstock_stateFieldUpdateOperationsInput | $Enums.stock_state
    isPremiumReward?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orderItems?: sale_order_itemUpdateManyWithoutMenuItemNestedInput
  }

  export type menu_itemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stockState?: Enumstock_stateFieldUpdateOperationsInput | $Enums.stock_state
    isPremiumReward?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orderItems?: sale_order_itemUncheckedUpdateManyWithoutMenuItemNestedInput
  }

  export type menu_itemCreateManyInput = {
    id?: string
    name: string
    category: $Enums.menu_item_category
    price: Decimal | DecimalJsLike | number | string
    stockState?: $Enums.stock_state
    isPremiumReward?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type menu_itemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stockState?: Enumstock_stateFieldUpdateOperationsInput | $Enums.stock_state
    isPremiumReward?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type menu_itemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stockState?: Enumstock_stateFieldUpdateOperationsInput | $Enums.stock_state
    isPremiumReward?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type loyalty_programmeCreateInput = {
    id?: string
    name?: string
    isActive?: boolean
    pointsPerCompletedOrder?: number
    rewardPointsCost?: number
    rewardDescription: string
    rewardMeta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type loyalty_programmeUncheckedCreateInput = {
    id?: string
    name?: string
    isActive?: boolean
    pointsPerCompletedOrder?: number
    rewardPointsCost?: number
    rewardDescription: string
    rewardMeta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type loyalty_programmeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    pointsPerCompletedOrder?: IntFieldUpdateOperationsInput | number
    rewardPointsCost?: IntFieldUpdateOperationsInput | number
    rewardDescription?: StringFieldUpdateOperationsInput | string
    rewardMeta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type loyalty_programmeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    pointsPerCompletedOrder?: IntFieldUpdateOperationsInput | number
    rewardPointsCost?: IntFieldUpdateOperationsInput | number
    rewardDescription?: StringFieldUpdateOperationsInput | string
    rewardMeta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type loyalty_programmeCreateManyInput = {
    id?: string
    name?: string
    isActive?: boolean
    pointsPerCompletedOrder?: number
    rewardPointsCost?: number
    rewardDescription: string
    rewardMeta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type loyalty_programmeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    pointsPerCompletedOrder?: IntFieldUpdateOperationsInput | number
    rewardPointsCost?: IntFieldUpdateOperationsInput | number
    rewardDescription?: StringFieldUpdateOperationsInput | string
    rewardMeta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type loyalty_programmeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    pointsPerCompletedOrder?: IntFieldUpdateOperationsInput | number
    rewardPointsCost?: IntFieldUpdateOperationsInput | number
    rewardDescription?: StringFieldUpdateOperationsInput | string
    rewardMeta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type loyalty_ledgerCreateInput = {
    id?: string
    changePoints: number
    balanceAfter: number
    reasonCode: string
    reasonDetail?: string | null
    createdAt?: Date | string
    customer: customerCreateNestedOneWithoutLoyaltyLedgersInput
    order?: sale_orderCreateNestedOneWithoutLoyaltyLedgersInput
  }

  export type loyalty_ledgerUncheckedCreateInput = {
    id?: string
    customerId: string
    orderId?: string | null
    changePoints: number
    balanceAfter: number
    reasonCode: string
    reasonDetail?: string | null
    createdAt?: Date | string
  }

  export type loyalty_ledgerUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    changePoints?: IntFieldUpdateOperationsInput | number
    balanceAfter?: IntFieldUpdateOperationsInput | number
    reasonCode?: StringFieldUpdateOperationsInput | string
    reasonDetail?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    customer?: customerUpdateOneRequiredWithoutLoyaltyLedgersNestedInput
    order?: sale_orderUpdateOneWithoutLoyaltyLedgersNestedInput
  }

  export type loyalty_ledgerUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    orderId?: NullableStringFieldUpdateOperationsInput | string | null
    changePoints?: IntFieldUpdateOperationsInput | number
    balanceAfter?: IntFieldUpdateOperationsInput | number
    reasonCode?: StringFieldUpdateOperationsInput | string
    reasonDetail?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type loyalty_ledgerCreateManyInput = {
    id?: string
    customerId: string
    orderId?: string | null
    changePoints: number
    balanceAfter: number
    reasonCode: string
    reasonDetail?: string | null
    createdAt?: Date | string
  }

  export type loyalty_ledgerUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    changePoints?: IntFieldUpdateOperationsInput | number
    balanceAfter?: IntFieldUpdateOperationsInput | number
    reasonCode?: StringFieldUpdateOperationsInput | string
    reasonDetail?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type loyalty_ledgerUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    orderId?: NullableStringFieldUpdateOperationsInput | string | null
    changePoints?: IntFieldUpdateOperationsInput | number
    balanceAfter?: IntFieldUpdateOperationsInput | number
    reasonCode?: StringFieldUpdateOperationsInput | string
    reasonDetail?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type location_contextCreateInput = {
    id?: string
    gpsLat?: Decimal | DecimalJsLike | number | string | null
    gpsLong?: Decimal | DecimalJsLike | number | string | null
    tempF?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    capturedAt?: Date | string
    order: sale_orderCreateNestedOneWithoutLocationContextsInput
  }

  export type location_contextUncheckedCreateInput = {
    id?: string
    orderId: string
    gpsLat?: Decimal | DecimalJsLike | number | string | null
    gpsLong?: Decimal | DecimalJsLike | number | string | null
    tempF?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    capturedAt?: Date | string
  }

  export type location_contextUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    gpsLat?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    gpsLong?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    tempF?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: sale_orderUpdateOneRequiredWithoutLocationContextsNestedInput
  }

  export type location_contextUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    gpsLat?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    gpsLong?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    tempF?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type location_contextCreateManyInput = {
    id?: string
    orderId: string
    gpsLat?: Decimal | DecimalJsLike | number | string | null
    gpsLong?: Decimal | DecimalJsLike | number | string | null
    tempF?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    capturedAt?: Date | string
  }

  export type location_contextUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    gpsLat?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    gpsLong?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    tempF?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type location_contextUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    gpsLat?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    gpsLong?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    tempF?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sms_feedbackCreateInput = {
    id?: string
    smsBody: string
    sentimentScore: number
    actionableNeed: string
    receivedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    customer: customerCreateNestedOneWithoutSmsFeedbacksInput
  }

  export type sms_feedbackUncheckedCreateInput = {
    id?: string
    customerId: string
    smsBody: string
    sentimentScore: number
    actionableNeed: string
    receivedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type sms_feedbackUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    smsBody?: StringFieldUpdateOperationsInput | string
    sentimentScore?: IntFieldUpdateOperationsInput | number
    actionableNeed?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    customer?: customerUpdateOneRequiredWithoutSmsFeedbacksNestedInput
  }

  export type sms_feedbackUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    smsBody?: StringFieldUpdateOperationsInput | string
    sentimentScore?: IntFieldUpdateOperationsInput | number
    actionableNeed?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sms_feedbackCreateManyInput = {
    id?: string
    customerId: string
    smsBody: string
    sentimentScore: number
    actionableNeed: string
    receivedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type sms_feedbackUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    smsBody?: StringFieldUpdateOperationsInput | string
    sentimentScore?: IntFieldUpdateOperationsInput | number
    actionableNeed?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sms_feedbackUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    smsBody?: StringFieldUpdateOperationsInput | string
    sentimentScore?: IntFieldUpdateOperationsInput | number
    actionableNeed?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type Enumuser_roleFilter<$PrismaModel = never> = {
    equals?: $Enums.user_role | Enumuser_roleFieldRefInput<$PrismaModel>
    in?: $Enums.user_role[]
    notIn?: $Enums.user_role[]
    not?: NestedEnumuser_roleFilter<$PrismaModel> | $Enums.user_role
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type Sale_orderListRelationFilter = {
    every?: sale_orderWhereInput
    some?: sale_orderWhereInput
    none?: sale_orderWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type sale_orderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type account_userOrderByRelevanceInput = {
    fields: account_userOrderByRelevanceFieldEnum | account_userOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type account_userCountOrderByAggregateInput = {
    id?: SortOrder
    account?: SortOrder
    password?: SortOrder
    email?: SortOrder
    role?: SortOrder
    displayName?: SortOrder
    phone?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type account_userMaxOrderByAggregateInput = {
    id?: SortOrder
    account?: SortOrder
    password?: SortOrder
    email?: SortOrder
    role?: SortOrder
    displayName?: SortOrder
    phone?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type account_userMinOrderByAggregateInput = {
    id?: SortOrder
    account?: SortOrder
    password?: SortOrder
    email?: SortOrder
    role?: SortOrder
    displayName?: SortOrder
    phone?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type Enumuser_roleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.user_role | Enumuser_roleFieldRefInput<$PrismaModel>
    in?: $Enums.user_role[]
    notIn?: $Enums.user_role[]
    not?: NestedEnumuser_roleWithAggregatesFilter<$PrismaModel> | $Enums.user_role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumuser_roleFilter<$PrismaModel>
    _max?: NestedEnumuser_roleFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type Enumpayment_methodNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.payment_method | Enumpayment_methodFieldRefInput<$PrismaModel> | null
    in?: $Enums.payment_method[] | null
    notIn?: $Enums.payment_method[] | null
    not?: NestedEnumpayment_methodNullableFilter<$PrismaModel> | $Enums.payment_method | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type Loyalty_ledgerListRelationFilter = {
    every?: loyalty_ledgerWhereInput
    some?: loyalty_ledgerWhereInput
    none?: loyalty_ledgerWhereInput
  }

  export type Sms_feedbackListRelationFilter = {
    every?: sms_feedbackWhereInput
    some?: sms_feedbackWhereInput
    none?: sms_feedbackWhereInput
  }

  export type loyalty_ledgerOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type sms_feedbackOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type customerOrderByRelevanceInput = {
    fields: customerOrderByRelevanceFieldEnum | customerOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type customerCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    dietaryNotesText?: SortOrder
    dietaryTags?: SortOrder
    paymentPreference?: SortOrder
    loyaltyPoints?: SortOrder
    visitCount?: SortOrder
    lastVisitAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type customerAvgOrderByAggregateInput = {
    loyaltyPoints?: SortOrder
    visitCount?: SortOrder
  }

  export type customerMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    dietaryNotesText?: SortOrder
    paymentPreference?: SortOrder
    loyaltyPoints?: SortOrder
    visitCount?: SortOrder
    lastVisitAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type customerMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    dietaryNotesText?: SortOrder
    paymentPreference?: SortOrder
    loyaltyPoints?: SortOrder
    visitCount?: SortOrder
    lastVisitAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type customerSumOrderByAggregateInput = {
    loyaltyPoints?: SortOrder
    visitCount?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type Enumpayment_methodNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.payment_method | Enumpayment_methodFieldRefInput<$PrismaModel> | null
    in?: $Enums.payment_method[] | null
    notIn?: $Enums.payment_method[] | null
    not?: NestedEnumpayment_methodNullableWithAggregatesFilter<$PrismaModel> | $Enums.payment_method | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumpayment_methodNullableFilter<$PrismaModel>
    _max?: NestedEnumpayment_methodNullableFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type Enumorder_statusFilter<$PrismaModel = never> = {
    equals?: $Enums.order_status | Enumorder_statusFieldRefInput<$PrismaModel>
    in?: $Enums.order_status[]
    notIn?: $Enums.order_status[]
    not?: NestedEnumorder_statusFilter<$PrismaModel> | $Enums.order_status
  }

  export type Enumpayment_methodFilter<$PrismaModel = never> = {
    equals?: $Enums.payment_method | Enumpayment_methodFieldRefInput<$PrismaModel>
    in?: $Enums.payment_method[]
    notIn?: $Enums.payment_method[]
    not?: NestedEnumpayment_methodFilter<$PrismaModel> | $Enums.payment_method
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type CustomerNullableScalarRelationFilter = {
    is?: customerWhereInput | null
    isNot?: customerWhereInput | null
  }

  export type Account_userScalarRelationFilter = {
    is?: account_userWhereInput
    isNot?: account_userWhereInput
  }

  export type Sale_order_itemListRelationFilter = {
    every?: sale_order_itemWhereInput
    some?: sale_order_itemWhereInput
    none?: sale_order_itemWhereInput
  }

  export type Location_contextListRelationFilter = {
    every?: location_contextWhereInput
    some?: location_contextWhereInput
    none?: location_contextWhereInput
  }

  export type sale_order_itemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type location_contextOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type sale_orderOrderByRelevanceInput = {
    fields: sale_orderOrderByRelevanceFieldEnum | sale_orderOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type sale_orderCountOrderByAggregateInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    customerId?: SortOrder
    createdById?: SortOrder
    status?: SortOrder
    paymentMethod?: SortOrder
    subtotalPrice?: SortOrder
    rewardDiscountPrice?: SortOrder
    totalPrice?: SortOrder
    rewardApplied?: SortOrder
    loyaltyPointsEarned?: SortOrder
    loyaltyPointsRedeemed?: SortOrder
    buildTitle?: SortOrder
    customerSnapshot?: SortOrder
    pricingSnapshot?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    completedAt?: SortOrder
    cancelledAt?: SortOrder
  }

  export type sale_orderAvgOrderByAggregateInput = {
    subtotalPrice?: SortOrder
    rewardDiscountPrice?: SortOrder
    totalPrice?: SortOrder
    loyaltyPointsEarned?: SortOrder
    loyaltyPointsRedeemed?: SortOrder
  }

  export type sale_orderMaxOrderByAggregateInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    customerId?: SortOrder
    createdById?: SortOrder
    status?: SortOrder
    paymentMethod?: SortOrder
    subtotalPrice?: SortOrder
    rewardDiscountPrice?: SortOrder
    totalPrice?: SortOrder
    rewardApplied?: SortOrder
    loyaltyPointsEarned?: SortOrder
    loyaltyPointsRedeemed?: SortOrder
    buildTitle?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    completedAt?: SortOrder
    cancelledAt?: SortOrder
  }

  export type sale_orderMinOrderByAggregateInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    customerId?: SortOrder
    createdById?: SortOrder
    status?: SortOrder
    paymentMethod?: SortOrder
    subtotalPrice?: SortOrder
    rewardDiscountPrice?: SortOrder
    totalPrice?: SortOrder
    rewardApplied?: SortOrder
    loyaltyPointsEarned?: SortOrder
    loyaltyPointsRedeemed?: SortOrder
    buildTitle?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    completedAt?: SortOrder
    cancelledAt?: SortOrder
  }

  export type sale_orderSumOrderByAggregateInput = {
    subtotalPrice?: SortOrder
    rewardDiscountPrice?: SortOrder
    totalPrice?: SortOrder
    loyaltyPointsEarned?: SortOrder
    loyaltyPointsRedeemed?: SortOrder
  }

  export type Enumorder_statusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.order_status | Enumorder_statusFieldRefInput<$PrismaModel>
    in?: $Enums.order_status[]
    notIn?: $Enums.order_status[]
    not?: NestedEnumorder_statusWithAggregatesFilter<$PrismaModel> | $Enums.order_status
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumorder_statusFilter<$PrismaModel>
    _max?: NestedEnumorder_statusFilter<$PrismaModel>
  }

  export type Enumpayment_methodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.payment_method | Enumpayment_methodFieldRefInput<$PrismaModel>
    in?: $Enums.payment_method[]
    notIn?: $Enums.payment_method[]
    not?: NestedEnumpayment_methodWithAggregatesFilter<$PrismaModel> | $Enums.payment_method
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumpayment_methodFilter<$PrismaModel>
    _max?: NestedEnumpayment_methodFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type Enummenu_item_categoryFilter<$PrismaModel = never> = {
    equals?: $Enums.menu_item_category | Enummenu_item_categoryFieldRefInput<$PrismaModel>
    in?: $Enums.menu_item_category[]
    notIn?: $Enums.menu_item_category[]
    not?: NestedEnummenu_item_categoryFilter<$PrismaModel> | $Enums.menu_item_category
  }

  export type Sale_orderScalarRelationFilter = {
    is?: sale_orderWhereInput
    isNot?: sale_orderWhereInput
  }

  export type Menu_itemNullableScalarRelationFilter = {
    is?: menu_itemWhereInput | null
    isNot?: menu_itemWhereInput | null
  }

  export type sale_order_itemOrderByRelevanceInput = {
    fields: sale_order_itemOrderByRelevanceFieldEnum | sale_order_itemOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type sale_order_itemCountOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    menuItemId?: SortOrder
    category?: SortOrder
    itemName?: SortOrder
    unitPrice?: SortOrder
    quantity?: SortOrder
    lineTotalPrice?: SortOrder
    isRewardFree?: SortOrder
    sortOrder?: SortOrder
    snapshot?: SortOrder
  }

  export type sale_order_itemAvgOrderByAggregateInput = {
    unitPrice?: SortOrder
    quantity?: SortOrder
    lineTotalPrice?: SortOrder
    sortOrder?: SortOrder
  }

  export type sale_order_itemMaxOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    menuItemId?: SortOrder
    category?: SortOrder
    itemName?: SortOrder
    unitPrice?: SortOrder
    quantity?: SortOrder
    lineTotalPrice?: SortOrder
    isRewardFree?: SortOrder
    sortOrder?: SortOrder
  }

  export type sale_order_itemMinOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    menuItemId?: SortOrder
    category?: SortOrder
    itemName?: SortOrder
    unitPrice?: SortOrder
    quantity?: SortOrder
    lineTotalPrice?: SortOrder
    isRewardFree?: SortOrder
    sortOrder?: SortOrder
  }

  export type sale_order_itemSumOrderByAggregateInput = {
    unitPrice?: SortOrder
    quantity?: SortOrder
    lineTotalPrice?: SortOrder
    sortOrder?: SortOrder
  }

  export type Enummenu_item_categoryWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.menu_item_category | Enummenu_item_categoryFieldRefInput<$PrismaModel>
    in?: $Enums.menu_item_category[]
    notIn?: $Enums.menu_item_category[]
    not?: NestedEnummenu_item_categoryWithAggregatesFilter<$PrismaModel> | $Enums.menu_item_category
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnummenu_item_categoryFilter<$PrismaModel>
    _max?: NestedEnummenu_item_categoryFilter<$PrismaModel>
  }

  export type Enumstock_stateFilter<$PrismaModel = never> = {
    equals?: $Enums.stock_state | Enumstock_stateFieldRefInput<$PrismaModel>
    in?: $Enums.stock_state[]
    notIn?: $Enums.stock_state[]
    not?: NestedEnumstock_stateFilter<$PrismaModel> | $Enums.stock_state
  }

  export type menu_itemOrderByRelevanceInput = {
    fields: menu_itemOrderByRelevanceFieldEnum | menu_itemOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type menu_itemCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    price?: SortOrder
    stockState?: SortOrder
    isPremiumReward?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type menu_itemAvgOrderByAggregateInput = {
    price?: SortOrder
  }

  export type menu_itemMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    price?: SortOrder
    stockState?: SortOrder
    isPremiumReward?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type menu_itemMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    price?: SortOrder
    stockState?: SortOrder
    isPremiumReward?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type menu_itemSumOrderByAggregateInput = {
    price?: SortOrder
  }

  export type Enumstock_stateWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.stock_state | Enumstock_stateFieldRefInput<$PrismaModel>
    in?: $Enums.stock_state[]
    notIn?: $Enums.stock_state[]
    not?: NestedEnumstock_stateWithAggregatesFilter<$PrismaModel> | $Enums.stock_state
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumstock_stateFilter<$PrismaModel>
    _max?: NestedEnumstock_stateFilter<$PrismaModel>
  }

  export type loyalty_programmeOrderByRelevanceInput = {
    fields: loyalty_programmeOrderByRelevanceFieldEnum | loyalty_programmeOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type loyalty_programmeCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    isActive?: SortOrder
    pointsPerCompletedOrder?: SortOrder
    rewardPointsCost?: SortOrder
    rewardDescription?: SortOrder
    rewardMeta?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type loyalty_programmeAvgOrderByAggregateInput = {
    pointsPerCompletedOrder?: SortOrder
    rewardPointsCost?: SortOrder
  }

  export type loyalty_programmeMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    isActive?: SortOrder
    pointsPerCompletedOrder?: SortOrder
    rewardPointsCost?: SortOrder
    rewardDescription?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type loyalty_programmeMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    isActive?: SortOrder
    pointsPerCompletedOrder?: SortOrder
    rewardPointsCost?: SortOrder
    rewardDescription?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type loyalty_programmeSumOrderByAggregateInput = {
    pointsPerCompletedOrder?: SortOrder
    rewardPointsCost?: SortOrder
  }

  export type CustomerScalarRelationFilter = {
    is?: customerWhereInput
    isNot?: customerWhereInput
  }

  export type Sale_orderNullableScalarRelationFilter = {
    is?: sale_orderWhereInput | null
    isNot?: sale_orderWhereInput | null
  }

  export type loyalty_ledgerOrderByRelevanceInput = {
    fields: loyalty_ledgerOrderByRelevanceFieldEnum | loyalty_ledgerOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type loyalty_ledgerCountOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    orderId?: SortOrder
    changePoints?: SortOrder
    balanceAfter?: SortOrder
    reasonCode?: SortOrder
    reasonDetail?: SortOrder
    createdAt?: SortOrder
  }

  export type loyalty_ledgerAvgOrderByAggregateInput = {
    changePoints?: SortOrder
    balanceAfter?: SortOrder
  }

  export type loyalty_ledgerMaxOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    orderId?: SortOrder
    changePoints?: SortOrder
    balanceAfter?: SortOrder
    reasonCode?: SortOrder
    reasonDetail?: SortOrder
    createdAt?: SortOrder
  }

  export type loyalty_ledgerMinOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    orderId?: SortOrder
    changePoints?: SortOrder
    balanceAfter?: SortOrder
    reasonCode?: SortOrder
    reasonDetail?: SortOrder
    createdAt?: SortOrder
  }

  export type loyalty_ledgerSumOrderByAggregateInput = {
    changePoints?: SortOrder
    balanceAfter?: SortOrder
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type location_contextOrderByRelevanceInput = {
    fields: location_contextOrderByRelevanceFieldEnum | location_contextOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type location_contextCountOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    gpsLat?: SortOrder
    gpsLong?: SortOrder
    tempF?: SortOrder
    weatherCondition?: SortOrder
    capturedAt?: SortOrder
  }

  export type location_contextAvgOrderByAggregateInput = {
    gpsLat?: SortOrder
    gpsLong?: SortOrder
    tempF?: SortOrder
  }

  export type location_contextMaxOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    gpsLat?: SortOrder
    gpsLong?: SortOrder
    tempF?: SortOrder
    weatherCondition?: SortOrder
    capturedAt?: SortOrder
  }

  export type location_contextMinOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    gpsLat?: SortOrder
    gpsLong?: SortOrder
    tempF?: SortOrder
    weatherCondition?: SortOrder
    capturedAt?: SortOrder
  }

  export type location_contextSumOrderByAggregateInput = {
    gpsLat?: SortOrder
    gpsLong?: SortOrder
    tempF?: SortOrder
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type sms_feedbackOrderByRelevanceInput = {
    fields: sms_feedbackOrderByRelevanceFieldEnum | sms_feedbackOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type sms_feedbackCountOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    smsBody?: SortOrder
    sentimentScore?: SortOrder
    actionableNeed?: SortOrder
    receivedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type sms_feedbackAvgOrderByAggregateInput = {
    sentimentScore?: SortOrder
  }

  export type sms_feedbackMaxOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    smsBody?: SortOrder
    sentimentScore?: SortOrder
    actionableNeed?: SortOrder
    receivedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type sms_feedbackMinOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    smsBody?: SortOrder
    sentimentScore?: SortOrder
    actionableNeed?: SortOrder
    receivedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type sms_feedbackSumOrderByAggregateInput = {
    sentimentScore?: SortOrder
  }

  export type sale_orderCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<sale_orderCreateWithoutCreatedByInput, sale_orderUncheckedCreateWithoutCreatedByInput> | sale_orderCreateWithoutCreatedByInput[] | sale_orderUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: sale_orderCreateOrConnectWithoutCreatedByInput | sale_orderCreateOrConnectWithoutCreatedByInput[]
    createMany?: sale_orderCreateManyCreatedByInputEnvelope
    connect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
  }

  export type sale_orderUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<sale_orderCreateWithoutCreatedByInput, sale_orderUncheckedCreateWithoutCreatedByInput> | sale_orderCreateWithoutCreatedByInput[] | sale_orderUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: sale_orderCreateOrConnectWithoutCreatedByInput | sale_orderCreateOrConnectWithoutCreatedByInput[]
    createMany?: sale_orderCreateManyCreatedByInputEnvelope
    connect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type Enumuser_roleFieldUpdateOperationsInput = {
    set?: $Enums.user_role
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type sale_orderUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<sale_orderCreateWithoutCreatedByInput, sale_orderUncheckedCreateWithoutCreatedByInput> | sale_orderCreateWithoutCreatedByInput[] | sale_orderUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: sale_orderCreateOrConnectWithoutCreatedByInput | sale_orderCreateOrConnectWithoutCreatedByInput[]
    upsert?: sale_orderUpsertWithWhereUniqueWithoutCreatedByInput | sale_orderUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: sale_orderCreateManyCreatedByInputEnvelope
    set?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    disconnect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    delete?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    connect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    update?: sale_orderUpdateWithWhereUniqueWithoutCreatedByInput | sale_orderUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: sale_orderUpdateManyWithWhereWithoutCreatedByInput | sale_orderUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: sale_orderScalarWhereInput | sale_orderScalarWhereInput[]
  }

  export type sale_orderUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<sale_orderCreateWithoutCreatedByInput, sale_orderUncheckedCreateWithoutCreatedByInput> | sale_orderCreateWithoutCreatedByInput[] | sale_orderUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: sale_orderCreateOrConnectWithoutCreatedByInput | sale_orderCreateOrConnectWithoutCreatedByInput[]
    upsert?: sale_orderUpsertWithWhereUniqueWithoutCreatedByInput | sale_orderUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: sale_orderCreateManyCreatedByInputEnvelope
    set?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    disconnect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    delete?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    connect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    update?: sale_orderUpdateWithWhereUniqueWithoutCreatedByInput | sale_orderUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: sale_orderUpdateManyWithWhereWithoutCreatedByInput | sale_orderUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: sale_orderScalarWhereInput | sale_orderScalarWhereInput[]
  }

  export type sale_orderCreateNestedManyWithoutCustomerInput = {
    create?: XOR<sale_orderCreateWithoutCustomerInput, sale_orderUncheckedCreateWithoutCustomerInput> | sale_orderCreateWithoutCustomerInput[] | sale_orderUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: sale_orderCreateOrConnectWithoutCustomerInput | sale_orderCreateOrConnectWithoutCustomerInput[]
    createMany?: sale_orderCreateManyCustomerInputEnvelope
    connect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
  }

  export type loyalty_ledgerCreateNestedManyWithoutCustomerInput = {
    create?: XOR<loyalty_ledgerCreateWithoutCustomerInput, loyalty_ledgerUncheckedCreateWithoutCustomerInput> | loyalty_ledgerCreateWithoutCustomerInput[] | loyalty_ledgerUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: loyalty_ledgerCreateOrConnectWithoutCustomerInput | loyalty_ledgerCreateOrConnectWithoutCustomerInput[]
    createMany?: loyalty_ledgerCreateManyCustomerInputEnvelope
    connect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
  }

  export type sms_feedbackCreateNestedManyWithoutCustomerInput = {
    create?: XOR<sms_feedbackCreateWithoutCustomerInput, sms_feedbackUncheckedCreateWithoutCustomerInput> | sms_feedbackCreateWithoutCustomerInput[] | sms_feedbackUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: sms_feedbackCreateOrConnectWithoutCustomerInput | sms_feedbackCreateOrConnectWithoutCustomerInput[]
    createMany?: sms_feedbackCreateManyCustomerInputEnvelope
    connect?: sms_feedbackWhereUniqueInput | sms_feedbackWhereUniqueInput[]
  }

  export type sale_orderUncheckedCreateNestedManyWithoutCustomerInput = {
    create?: XOR<sale_orderCreateWithoutCustomerInput, sale_orderUncheckedCreateWithoutCustomerInput> | sale_orderCreateWithoutCustomerInput[] | sale_orderUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: sale_orderCreateOrConnectWithoutCustomerInput | sale_orderCreateOrConnectWithoutCustomerInput[]
    createMany?: sale_orderCreateManyCustomerInputEnvelope
    connect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
  }

  export type loyalty_ledgerUncheckedCreateNestedManyWithoutCustomerInput = {
    create?: XOR<loyalty_ledgerCreateWithoutCustomerInput, loyalty_ledgerUncheckedCreateWithoutCustomerInput> | loyalty_ledgerCreateWithoutCustomerInput[] | loyalty_ledgerUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: loyalty_ledgerCreateOrConnectWithoutCustomerInput | loyalty_ledgerCreateOrConnectWithoutCustomerInput[]
    createMany?: loyalty_ledgerCreateManyCustomerInputEnvelope
    connect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
  }

  export type sms_feedbackUncheckedCreateNestedManyWithoutCustomerInput = {
    create?: XOR<sms_feedbackCreateWithoutCustomerInput, sms_feedbackUncheckedCreateWithoutCustomerInput> | sms_feedbackCreateWithoutCustomerInput[] | sms_feedbackUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: sms_feedbackCreateOrConnectWithoutCustomerInput | sms_feedbackCreateOrConnectWithoutCustomerInput[]
    createMany?: sms_feedbackCreateManyCustomerInputEnvelope
    connect?: sms_feedbackWhereUniqueInput | sms_feedbackWhereUniqueInput[]
  }

  export type NullableEnumpayment_methodFieldUpdateOperationsInput = {
    set?: $Enums.payment_method | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type sale_orderUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<sale_orderCreateWithoutCustomerInput, sale_orderUncheckedCreateWithoutCustomerInput> | sale_orderCreateWithoutCustomerInput[] | sale_orderUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: sale_orderCreateOrConnectWithoutCustomerInput | sale_orderCreateOrConnectWithoutCustomerInput[]
    upsert?: sale_orderUpsertWithWhereUniqueWithoutCustomerInput | sale_orderUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: sale_orderCreateManyCustomerInputEnvelope
    set?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    disconnect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    delete?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    connect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    update?: sale_orderUpdateWithWhereUniqueWithoutCustomerInput | sale_orderUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: sale_orderUpdateManyWithWhereWithoutCustomerInput | sale_orderUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: sale_orderScalarWhereInput | sale_orderScalarWhereInput[]
  }

  export type loyalty_ledgerUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<loyalty_ledgerCreateWithoutCustomerInput, loyalty_ledgerUncheckedCreateWithoutCustomerInput> | loyalty_ledgerCreateWithoutCustomerInput[] | loyalty_ledgerUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: loyalty_ledgerCreateOrConnectWithoutCustomerInput | loyalty_ledgerCreateOrConnectWithoutCustomerInput[]
    upsert?: loyalty_ledgerUpsertWithWhereUniqueWithoutCustomerInput | loyalty_ledgerUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: loyalty_ledgerCreateManyCustomerInputEnvelope
    set?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    disconnect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    delete?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    connect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    update?: loyalty_ledgerUpdateWithWhereUniqueWithoutCustomerInput | loyalty_ledgerUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: loyalty_ledgerUpdateManyWithWhereWithoutCustomerInput | loyalty_ledgerUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: loyalty_ledgerScalarWhereInput | loyalty_ledgerScalarWhereInput[]
  }

  export type sms_feedbackUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<sms_feedbackCreateWithoutCustomerInput, sms_feedbackUncheckedCreateWithoutCustomerInput> | sms_feedbackCreateWithoutCustomerInput[] | sms_feedbackUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: sms_feedbackCreateOrConnectWithoutCustomerInput | sms_feedbackCreateOrConnectWithoutCustomerInput[]
    upsert?: sms_feedbackUpsertWithWhereUniqueWithoutCustomerInput | sms_feedbackUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: sms_feedbackCreateManyCustomerInputEnvelope
    set?: sms_feedbackWhereUniqueInput | sms_feedbackWhereUniqueInput[]
    disconnect?: sms_feedbackWhereUniqueInput | sms_feedbackWhereUniqueInput[]
    delete?: sms_feedbackWhereUniqueInput | sms_feedbackWhereUniqueInput[]
    connect?: sms_feedbackWhereUniqueInput | sms_feedbackWhereUniqueInput[]
    update?: sms_feedbackUpdateWithWhereUniqueWithoutCustomerInput | sms_feedbackUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: sms_feedbackUpdateManyWithWhereWithoutCustomerInput | sms_feedbackUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: sms_feedbackScalarWhereInput | sms_feedbackScalarWhereInput[]
  }

  export type sale_orderUncheckedUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<sale_orderCreateWithoutCustomerInput, sale_orderUncheckedCreateWithoutCustomerInput> | sale_orderCreateWithoutCustomerInput[] | sale_orderUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: sale_orderCreateOrConnectWithoutCustomerInput | sale_orderCreateOrConnectWithoutCustomerInput[]
    upsert?: sale_orderUpsertWithWhereUniqueWithoutCustomerInput | sale_orderUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: sale_orderCreateManyCustomerInputEnvelope
    set?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    disconnect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    delete?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    connect?: sale_orderWhereUniqueInput | sale_orderWhereUniqueInput[]
    update?: sale_orderUpdateWithWhereUniqueWithoutCustomerInput | sale_orderUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: sale_orderUpdateManyWithWhereWithoutCustomerInput | sale_orderUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: sale_orderScalarWhereInput | sale_orderScalarWhereInput[]
  }

  export type loyalty_ledgerUncheckedUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<loyalty_ledgerCreateWithoutCustomerInput, loyalty_ledgerUncheckedCreateWithoutCustomerInput> | loyalty_ledgerCreateWithoutCustomerInput[] | loyalty_ledgerUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: loyalty_ledgerCreateOrConnectWithoutCustomerInput | loyalty_ledgerCreateOrConnectWithoutCustomerInput[]
    upsert?: loyalty_ledgerUpsertWithWhereUniqueWithoutCustomerInput | loyalty_ledgerUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: loyalty_ledgerCreateManyCustomerInputEnvelope
    set?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    disconnect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    delete?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    connect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    update?: loyalty_ledgerUpdateWithWhereUniqueWithoutCustomerInput | loyalty_ledgerUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: loyalty_ledgerUpdateManyWithWhereWithoutCustomerInput | loyalty_ledgerUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: loyalty_ledgerScalarWhereInput | loyalty_ledgerScalarWhereInput[]
  }

  export type sms_feedbackUncheckedUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<sms_feedbackCreateWithoutCustomerInput, sms_feedbackUncheckedCreateWithoutCustomerInput> | sms_feedbackCreateWithoutCustomerInput[] | sms_feedbackUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: sms_feedbackCreateOrConnectWithoutCustomerInput | sms_feedbackCreateOrConnectWithoutCustomerInput[]
    upsert?: sms_feedbackUpsertWithWhereUniqueWithoutCustomerInput | sms_feedbackUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: sms_feedbackCreateManyCustomerInputEnvelope
    set?: sms_feedbackWhereUniqueInput | sms_feedbackWhereUniqueInput[]
    disconnect?: sms_feedbackWhereUniqueInput | sms_feedbackWhereUniqueInput[]
    delete?: sms_feedbackWhereUniqueInput | sms_feedbackWhereUniqueInput[]
    connect?: sms_feedbackWhereUniqueInput | sms_feedbackWhereUniqueInput[]
    update?: sms_feedbackUpdateWithWhereUniqueWithoutCustomerInput | sms_feedbackUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: sms_feedbackUpdateManyWithWhereWithoutCustomerInput | sms_feedbackUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: sms_feedbackScalarWhereInput | sms_feedbackScalarWhereInput[]
  }

  export type customerCreateNestedOneWithoutOrdersInput = {
    create?: XOR<customerCreateWithoutOrdersInput, customerUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: customerCreateOrConnectWithoutOrdersInput
    connect?: customerWhereUniqueInput
  }

  export type account_userCreateNestedOneWithoutCreatedOrdersInput = {
    create?: XOR<account_userCreateWithoutCreatedOrdersInput, account_userUncheckedCreateWithoutCreatedOrdersInput>
    connectOrCreate?: account_userCreateOrConnectWithoutCreatedOrdersInput
    connect?: account_userWhereUniqueInput
  }

  export type sale_order_itemCreateNestedManyWithoutOrderInput = {
    create?: XOR<sale_order_itemCreateWithoutOrderInput, sale_order_itemUncheckedCreateWithoutOrderInput> | sale_order_itemCreateWithoutOrderInput[] | sale_order_itemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: sale_order_itemCreateOrConnectWithoutOrderInput | sale_order_itemCreateOrConnectWithoutOrderInput[]
    createMany?: sale_order_itemCreateManyOrderInputEnvelope
    connect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
  }

  export type loyalty_ledgerCreateNestedManyWithoutOrderInput = {
    create?: XOR<loyalty_ledgerCreateWithoutOrderInput, loyalty_ledgerUncheckedCreateWithoutOrderInput> | loyalty_ledgerCreateWithoutOrderInput[] | loyalty_ledgerUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: loyalty_ledgerCreateOrConnectWithoutOrderInput | loyalty_ledgerCreateOrConnectWithoutOrderInput[]
    createMany?: loyalty_ledgerCreateManyOrderInputEnvelope
    connect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
  }

  export type location_contextCreateNestedManyWithoutOrderInput = {
    create?: XOR<location_contextCreateWithoutOrderInput, location_contextUncheckedCreateWithoutOrderInput> | location_contextCreateWithoutOrderInput[] | location_contextUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: location_contextCreateOrConnectWithoutOrderInput | location_contextCreateOrConnectWithoutOrderInput[]
    createMany?: location_contextCreateManyOrderInputEnvelope
    connect?: location_contextWhereUniqueInput | location_contextWhereUniqueInput[]
  }

  export type sale_order_itemUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<sale_order_itemCreateWithoutOrderInput, sale_order_itemUncheckedCreateWithoutOrderInput> | sale_order_itemCreateWithoutOrderInput[] | sale_order_itemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: sale_order_itemCreateOrConnectWithoutOrderInput | sale_order_itemCreateOrConnectWithoutOrderInput[]
    createMany?: sale_order_itemCreateManyOrderInputEnvelope
    connect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
  }

  export type loyalty_ledgerUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<loyalty_ledgerCreateWithoutOrderInput, loyalty_ledgerUncheckedCreateWithoutOrderInput> | loyalty_ledgerCreateWithoutOrderInput[] | loyalty_ledgerUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: loyalty_ledgerCreateOrConnectWithoutOrderInput | loyalty_ledgerCreateOrConnectWithoutOrderInput[]
    createMany?: loyalty_ledgerCreateManyOrderInputEnvelope
    connect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
  }

  export type location_contextUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<location_contextCreateWithoutOrderInput, location_contextUncheckedCreateWithoutOrderInput> | location_contextCreateWithoutOrderInput[] | location_contextUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: location_contextCreateOrConnectWithoutOrderInput | location_contextCreateOrConnectWithoutOrderInput[]
    createMany?: location_contextCreateManyOrderInputEnvelope
    connect?: location_contextWhereUniqueInput | location_contextWhereUniqueInput[]
  }

  export type Enumorder_statusFieldUpdateOperationsInput = {
    set?: $Enums.order_status
  }

  export type Enumpayment_methodFieldUpdateOperationsInput = {
    set?: $Enums.payment_method
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type customerUpdateOneWithoutOrdersNestedInput = {
    create?: XOR<customerCreateWithoutOrdersInput, customerUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: customerCreateOrConnectWithoutOrdersInput
    upsert?: customerUpsertWithoutOrdersInput
    disconnect?: customerWhereInput | boolean
    delete?: customerWhereInput | boolean
    connect?: customerWhereUniqueInput
    update?: XOR<XOR<customerUpdateToOneWithWhereWithoutOrdersInput, customerUpdateWithoutOrdersInput>, customerUncheckedUpdateWithoutOrdersInput>
  }

  export type account_userUpdateOneRequiredWithoutCreatedOrdersNestedInput = {
    create?: XOR<account_userCreateWithoutCreatedOrdersInput, account_userUncheckedCreateWithoutCreatedOrdersInput>
    connectOrCreate?: account_userCreateOrConnectWithoutCreatedOrdersInput
    upsert?: account_userUpsertWithoutCreatedOrdersInput
    connect?: account_userWhereUniqueInput
    update?: XOR<XOR<account_userUpdateToOneWithWhereWithoutCreatedOrdersInput, account_userUpdateWithoutCreatedOrdersInput>, account_userUncheckedUpdateWithoutCreatedOrdersInput>
  }

  export type sale_order_itemUpdateManyWithoutOrderNestedInput = {
    create?: XOR<sale_order_itemCreateWithoutOrderInput, sale_order_itemUncheckedCreateWithoutOrderInput> | sale_order_itemCreateWithoutOrderInput[] | sale_order_itemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: sale_order_itemCreateOrConnectWithoutOrderInput | sale_order_itemCreateOrConnectWithoutOrderInput[]
    upsert?: sale_order_itemUpsertWithWhereUniqueWithoutOrderInput | sale_order_itemUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: sale_order_itemCreateManyOrderInputEnvelope
    set?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    disconnect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    delete?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    connect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    update?: sale_order_itemUpdateWithWhereUniqueWithoutOrderInput | sale_order_itemUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: sale_order_itemUpdateManyWithWhereWithoutOrderInput | sale_order_itemUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: sale_order_itemScalarWhereInput | sale_order_itemScalarWhereInput[]
  }

  export type loyalty_ledgerUpdateManyWithoutOrderNestedInput = {
    create?: XOR<loyalty_ledgerCreateWithoutOrderInput, loyalty_ledgerUncheckedCreateWithoutOrderInput> | loyalty_ledgerCreateWithoutOrderInput[] | loyalty_ledgerUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: loyalty_ledgerCreateOrConnectWithoutOrderInput | loyalty_ledgerCreateOrConnectWithoutOrderInput[]
    upsert?: loyalty_ledgerUpsertWithWhereUniqueWithoutOrderInput | loyalty_ledgerUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: loyalty_ledgerCreateManyOrderInputEnvelope
    set?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    disconnect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    delete?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    connect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    update?: loyalty_ledgerUpdateWithWhereUniqueWithoutOrderInput | loyalty_ledgerUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: loyalty_ledgerUpdateManyWithWhereWithoutOrderInput | loyalty_ledgerUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: loyalty_ledgerScalarWhereInput | loyalty_ledgerScalarWhereInput[]
  }

  export type location_contextUpdateManyWithoutOrderNestedInput = {
    create?: XOR<location_contextCreateWithoutOrderInput, location_contextUncheckedCreateWithoutOrderInput> | location_contextCreateWithoutOrderInput[] | location_contextUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: location_contextCreateOrConnectWithoutOrderInput | location_contextCreateOrConnectWithoutOrderInput[]
    upsert?: location_contextUpsertWithWhereUniqueWithoutOrderInput | location_contextUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: location_contextCreateManyOrderInputEnvelope
    set?: location_contextWhereUniqueInput | location_contextWhereUniqueInput[]
    disconnect?: location_contextWhereUniqueInput | location_contextWhereUniqueInput[]
    delete?: location_contextWhereUniqueInput | location_contextWhereUniqueInput[]
    connect?: location_contextWhereUniqueInput | location_contextWhereUniqueInput[]
    update?: location_contextUpdateWithWhereUniqueWithoutOrderInput | location_contextUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: location_contextUpdateManyWithWhereWithoutOrderInput | location_contextUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: location_contextScalarWhereInput | location_contextScalarWhereInput[]
  }

  export type sale_order_itemUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<sale_order_itemCreateWithoutOrderInput, sale_order_itemUncheckedCreateWithoutOrderInput> | sale_order_itemCreateWithoutOrderInput[] | sale_order_itemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: sale_order_itemCreateOrConnectWithoutOrderInput | sale_order_itemCreateOrConnectWithoutOrderInput[]
    upsert?: sale_order_itemUpsertWithWhereUniqueWithoutOrderInput | sale_order_itemUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: sale_order_itemCreateManyOrderInputEnvelope
    set?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    disconnect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    delete?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    connect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    update?: sale_order_itemUpdateWithWhereUniqueWithoutOrderInput | sale_order_itemUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: sale_order_itemUpdateManyWithWhereWithoutOrderInput | sale_order_itemUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: sale_order_itemScalarWhereInput | sale_order_itemScalarWhereInput[]
  }

  export type loyalty_ledgerUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<loyalty_ledgerCreateWithoutOrderInput, loyalty_ledgerUncheckedCreateWithoutOrderInput> | loyalty_ledgerCreateWithoutOrderInput[] | loyalty_ledgerUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: loyalty_ledgerCreateOrConnectWithoutOrderInput | loyalty_ledgerCreateOrConnectWithoutOrderInput[]
    upsert?: loyalty_ledgerUpsertWithWhereUniqueWithoutOrderInput | loyalty_ledgerUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: loyalty_ledgerCreateManyOrderInputEnvelope
    set?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    disconnect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    delete?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    connect?: loyalty_ledgerWhereUniqueInput | loyalty_ledgerWhereUniqueInput[]
    update?: loyalty_ledgerUpdateWithWhereUniqueWithoutOrderInput | loyalty_ledgerUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: loyalty_ledgerUpdateManyWithWhereWithoutOrderInput | loyalty_ledgerUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: loyalty_ledgerScalarWhereInput | loyalty_ledgerScalarWhereInput[]
  }

  export type location_contextUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<location_contextCreateWithoutOrderInput, location_contextUncheckedCreateWithoutOrderInput> | location_contextCreateWithoutOrderInput[] | location_contextUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: location_contextCreateOrConnectWithoutOrderInput | location_contextCreateOrConnectWithoutOrderInput[]
    upsert?: location_contextUpsertWithWhereUniqueWithoutOrderInput | location_contextUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: location_contextCreateManyOrderInputEnvelope
    set?: location_contextWhereUniqueInput | location_contextWhereUniqueInput[]
    disconnect?: location_contextWhereUniqueInput | location_contextWhereUniqueInput[]
    delete?: location_contextWhereUniqueInput | location_contextWhereUniqueInput[]
    connect?: location_contextWhereUniqueInput | location_contextWhereUniqueInput[]
    update?: location_contextUpdateWithWhereUniqueWithoutOrderInput | location_contextUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: location_contextUpdateManyWithWhereWithoutOrderInput | location_contextUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: location_contextScalarWhereInput | location_contextScalarWhereInput[]
  }

  export type sale_orderCreateNestedOneWithoutItemsInput = {
    create?: XOR<sale_orderCreateWithoutItemsInput, sale_orderUncheckedCreateWithoutItemsInput>
    connectOrCreate?: sale_orderCreateOrConnectWithoutItemsInput
    connect?: sale_orderWhereUniqueInput
  }

  export type menu_itemCreateNestedOneWithoutOrderItemsInput = {
    create?: XOR<menu_itemCreateWithoutOrderItemsInput, menu_itemUncheckedCreateWithoutOrderItemsInput>
    connectOrCreate?: menu_itemCreateOrConnectWithoutOrderItemsInput
    connect?: menu_itemWhereUniqueInput
  }

  export type Enummenu_item_categoryFieldUpdateOperationsInput = {
    set?: $Enums.menu_item_category
  }

  export type sale_orderUpdateOneRequiredWithoutItemsNestedInput = {
    create?: XOR<sale_orderCreateWithoutItemsInput, sale_orderUncheckedCreateWithoutItemsInput>
    connectOrCreate?: sale_orderCreateOrConnectWithoutItemsInput
    upsert?: sale_orderUpsertWithoutItemsInput
    connect?: sale_orderWhereUniqueInput
    update?: XOR<XOR<sale_orderUpdateToOneWithWhereWithoutItemsInput, sale_orderUpdateWithoutItemsInput>, sale_orderUncheckedUpdateWithoutItemsInput>
  }

  export type menu_itemUpdateOneWithoutOrderItemsNestedInput = {
    create?: XOR<menu_itemCreateWithoutOrderItemsInput, menu_itemUncheckedCreateWithoutOrderItemsInput>
    connectOrCreate?: menu_itemCreateOrConnectWithoutOrderItemsInput
    upsert?: menu_itemUpsertWithoutOrderItemsInput
    disconnect?: menu_itemWhereInput | boolean
    delete?: menu_itemWhereInput | boolean
    connect?: menu_itemWhereUniqueInput
    update?: XOR<XOR<menu_itemUpdateToOneWithWhereWithoutOrderItemsInput, menu_itemUpdateWithoutOrderItemsInput>, menu_itemUncheckedUpdateWithoutOrderItemsInput>
  }

  export type sale_order_itemCreateNestedManyWithoutMenuItemInput = {
    create?: XOR<sale_order_itemCreateWithoutMenuItemInput, sale_order_itemUncheckedCreateWithoutMenuItemInput> | sale_order_itemCreateWithoutMenuItemInput[] | sale_order_itemUncheckedCreateWithoutMenuItemInput[]
    connectOrCreate?: sale_order_itemCreateOrConnectWithoutMenuItemInput | sale_order_itemCreateOrConnectWithoutMenuItemInput[]
    createMany?: sale_order_itemCreateManyMenuItemInputEnvelope
    connect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
  }

  export type sale_order_itemUncheckedCreateNestedManyWithoutMenuItemInput = {
    create?: XOR<sale_order_itemCreateWithoutMenuItemInput, sale_order_itemUncheckedCreateWithoutMenuItemInput> | sale_order_itemCreateWithoutMenuItemInput[] | sale_order_itemUncheckedCreateWithoutMenuItemInput[]
    connectOrCreate?: sale_order_itemCreateOrConnectWithoutMenuItemInput | sale_order_itemCreateOrConnectWithoutMenuItemInput[]
    createMany?: sale_order_itemCreateManyMenuItemInputEnvelope
    connect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
  }

  export type Enumstock_stateFieldUpdateOperationsInput = {
    set?: $Enums.stock_state
  }

  export type sale_order_itemUpdateManyWithoutMenuItemNestedInput = {
    create?: XOR<sale_order_itemCreateWithoutMenuItemInput, sale_order_itemUncheckedCreateWithoutMenuItemInput> | sale_order_itemCreateWithoutMenuItemInput[] | sale_order_itemUncheckedCreateWithoutMenuItemInput[]
    connectOrCreate?: sale_order_itemCreateOrConnectWithoutMenuItemInput | sale_order_itemCreateOrConnectWithoutMenuItemInput[]
    upsert?: sale_order_itemUpsertWithWhereUniqueWithoutMenuItemInput | sale_order_itemUpsertWithWhereUniqueWithoutMenuItemInput[]
    createMany?: sale_order_itemCreateManyMenuItemInputEnvelope
    set?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    disconnect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    delete?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    connect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    update?: sale_order_itemUpdateWithWhereUniqueWithoutMenuItemInput | sale_order_itemUpdateWithWhereUniqueWithoutMenuItemInput[]
    updateMany?: sale_order_itemUpdateManyWithWhereWithoutMenuItemInput | sale_order_itemUpdateManyWithWhereWithoutMenuItemInput[]
    deleteMany?: sale_order_itemScalarWhereInput | sale_order_itemScalarWhereInput[]
  }

  export type sale_order_itemUncheckedUpdateManyWithoutMenuItemNestedInput = {
    create?: XOR<sale_order_itemCreateWithoutMenuItemInput, sale_order_itemUncheckedCreateWithoutMenuItemInput> | sale_order_itemCreateWithoutMenuItemInput[] | sale_order_itemUncheckedCreateWithoutMenuItemInput[]
    connectOrCreate?: sale_order_itemCreateOrConnectWithoutMenuItemInput | sale_order_itemCreateOrConnectWithoutMenuItemInput[]
    upsert?: sale_order_itemUpsertWithWhereUniqueWithoutMenuItemInput | sale_order_itemUpsertWithWhereUniqueWithoutMenuItemInput[]
    createMany?: sale_order_itemCreateManyMenuItemInputEnvelope
    set?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    disconnect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    delete?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    connect?: sale_order_itemWhereUniqueInput | sale_order_itemWhereUniqueInput[]
    update?: sale_order_itemUpdateWithWhereUniqueWithoutMenuItemInput | sale_order_itemUpdateWithWhereUniqueWithoutMenuItemInput[]
    updateMany?: sale_order_itemUpdateManyWithWhereWithoutMenuItemInput | sale_order_itemUpdateManyWithWhereWithoutMenuItemInput[]
    deleteMany?: sale_order_itemScalarWhereInput | sale_order_itemScalarWhereInput[]
  }

  export type customerCreateNestedOneWithoutLoyaltyLedgersInput = {
    create?: XOR<customerCreateWithoutLoyaltyLedgersInput, customerUncheckedCreateWithoutLoyaltyLedgersInput>
    connectOrCreate?: customerCreateOrConnectWithoutLoyaltyLedgersInput
    connect?: customerWhereUniqueInput
  }

  export type sale_orderCreateNestedOneWithoutLoyaltyLedgersInput = {
    create?: XOR<sale_orderCreateWithoutLoyaltyLedgersInput, sale_orderUncheckedCreateWithoutLoyaltyLedgersInput>
    connectOrCreate?: sale_orderCreateOrConnectWithoutLoyaltyLedgersInput
    connect?: sale_orderWhereUniqueInput
  }

  export type customerUpdateOneRequiredWithoutLoyaltyLedgersNestedInput = {
    create?: XOR<customerCreateWithoutLoyaltyLedgersInput, customerUncheckedCreateWithoutLoyaltyLedgersInput>
    connectOrCreate?: customerCreateOrConnectWithoutLoyaltyLedgersInput
    upsert?: customerUpsertWithoutLoyaltyLedgersInput
    connect?: customerWhereUniqueInput
    update?: XOR<XOR<customerUpdateToOneWithWhereWithoutLoyaltyLedgersInput, customerUpdateWithoutLoyaltyLedgersInput>, customerUncheckedUpdateWithoutLoyaltyLedgersInput>
  }

  export type sale_orderUpdateOneWithoutLoyaltyLedgersNestedInput = {
    create?: XOR<sale_orderCreateWithoutLoyaltyLedgersInput, sale_orderUncheckedCreateWithoutLoyaltyLedgersInput>
    connectOrCreate?: sale_orderCreateOrConnectWithoutLoyaltyLedgersInput
    upsert?: sale_orderUpsertWithoutLoyaltyLedgersInput
    disconnect?: sale_orderWhereInput | boolean
    delete?: sale_orderWhereInput | boolean
    connect?: sale_orderWhereUniqueInput
    update?: XOR<XOR<sale_orderUpdateToOneWithWhereWithoutLoyaltyLedgersInput, sale_orderUpdateWithoutLoyaltyLedgersInput>, sale_orderUncheckedUpdateWithoutLoyaltyLedgersInput>
  }

  export type sale_orderCreateNestedOneWithoutLocationContextsInput = {
    create?: XOR<sale_orderCreateWithoutLocationContextsInput, sale_orderUncheckedCreateWithoutLocationContextsInput>
    connectOrCreate?: sale_orderCreateOrConnectWithoutLocationContextsInput
    connect?: sale_orderWhereUniqueInput
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type sale_orderUpdateOneRequiredWithoutLocationContextsNestedInput = {
    create?: XOR<sale_orderCreateWithoutLocationContextsInput, sale_orderUncheckedCreateWithoutLocationContextsInput>
    connectOrCreate?: sale_orderCreateOrConnectWithoutLocationContextsInput
    upsert?: sale_orderUpsertWithoutLocationContextsInput
    connect?: sale_orderWhereUniqueInput
    update?: XOR<XOR<sale_orderUpdateToOneWithWhereWithoutLocationContextsInput, sale_orderUpdateWithoutLocationContextsInput>, sale_orderUncheckedUpdateWithoutLocationContextsInput>
  }

  export type customerCreateNestedOneWithoutSmsFeedbacksInput = {
    create?: XOR<customerCreateWithoutSmsFeedbacksInput, customerUncheckedCreateWithoutSmsFeedbacksInput>
    connectOrCreate?: customerCreateOrConnectWithoutSmsFeedbacksInput
    connect?: customerWhereUniqueInput
  }

  export type customerUpdateOneRequiredWithoutSmsFeedbacksNestedInput = {
    create?: XOR<customerCreateWithoutSmsFeedbacksInput, customerUncheckedCreateWithoutSmsFeedbacksInput>
    connectOrCreate?: customerCreateOrConnectWithoutSmsFeedbacksInput
    upsert?: customerUpsertWithoutSmsFeedbacksInput
    connect?: customerWhereUniqueInput
    update?: XOR<XOR<customerUpdateToOneWithWhereWithoutSmsFeedbacksInput, customerUpdateWithoutSmsFeedbacksInput>, customerUncheckedUpdateWithoutSmsFeedbacksInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumuser_roleFilter<$PrismaModel = never> = {
    equals?: $Enums.user_role | Enumuser_roleFieldRefInput<$PrismaModel>
    in?: $Enums.user_role[]
    notIn?: $Enums.user_role[]
    not?: NestedEnumuser_roleFilter<$PrismaModel> | $Enums.user_role
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedEnumuser_roleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.user_role | Enumuser_roleFieldRefInput<$PrismaModel>
    in?: $Enums.user_role[]
    notIn?: $Enums.user_role[]
    not?: NestedEnumuser_roleWithAggregatesFilter<$PrismaModel> | $Enums.user_role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumuser_roleFilter<$PrismaModel>
    _max?: NestedEnumuser_roleFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumpayment_methodNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.payment_method | Enumpayment_methodFieldRefInput<$PrismaModel> | null
    in?: $Enums.payment_method[] | null
    notIn?: $Enums.payment_method[] | null
    not?: NestedEnumpayment_methodNullableFilter<$PrismaModel> | $Enums.payment_method | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumpayment_methodNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.payment_method | Enumpayment_methodFieldRefInput<$PrismaModel> | null
    in?: $Enums.payment_method[] | null
    notIn?: $Enums.payment_method[] | null
    not?: NestedEnumpayment_methodNullableWithAggregatesFilter<$PrismaModel> | $Enums.payment_method | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumpayment_methodNullableFilter<$PrismaModel>
    _max?: NestedEnumpayment_methodNullableFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumorder_statusFilter<$PrismaModel = never> = {
    equals?: $Enums.order_status | Enumorder_statusFieldRefInput<$PrismaModel>
    in?: $Enums.order_status[]
    notIn?: $Enums.order_status[]
    not?: NestedEnumorder_statusFilter<$PrismaModel> | $Enums.order_status
  }

  export type NestedEnumpayment_methodFilter<$PrismaModel = never> = {
    equals?: $Enums.payment_method | Enumpayment_methodFieldRefInput<$PrismaModel>
    in?: $Enums.payment_method[]
    notIn?: $Enums.payment_method[]
    not?: NestedEnumpayment_methodFilter<$PrismaModel> | $Enums.payment_method
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedEnumorder_statusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.order_status | Enumorder_statusFieldRefInput<$PrismaModel>
    in?: $Enums.order_status[]
    notIn?: $Enums.order_status[]
    not?: NestedEnumorder_statusWithAggregatesFilter<$PrismaModel> | $Enums.order_status
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumorder_statusFilter<$PrismaModel>
    _max?: NestedEnumorder_statusFilter<$PrismaModel>
  }

  export type NestedEnumpayment_methodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.payment_method | Enumpayment_methodFieldRefInput<$PrismaModel>
    in?: $Enums.payment_method[]
    notIn?: $Enums.payment_method[]
    not?: NestedEnumpayment_methodWithAggregatesFilter<$PrismaModel> | $Enums.payment_method
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumpayment_methodFilter<$PrismaModel>
    _max?: NestedEnumpayment_methodFilter<$PrismaModel>
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnummenu_item_categoryFilter<$PrismaModel = never> = {
    equals?: $Enums.menu_item_category | Enummenu_item_categoryFieldRefInput<$PrismaModel>
    in?: $Enums.menu_item_category[]
    notIn?: $Enums.menu_item_category[]
    not?: NestedEnummenu_item_categoryFilter<$PrismaModel> | $Enums.menu_item_category
  }

  export type NestedEnummenu_item_categoryWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.menu_item_category | Enummenu_item_categoryFieldRefInput<$PrismaModel>
    in?: $Enums.menu_item_category[]
    notIn?: $Enums.menu_item_category[]
    not?: NestedEnummenu_item_categoryWithAggregatesFilter<$PrismaModel> | $Enums.menu_item_category
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnummenu_item_categoryFilter<$PrismaModel>
    _max?: NestedEnummenu_item_categoryFilter<$PrismaModel>
  }

  export type NestedEnumstock_stateFilter<$PrismaModel = never> = {
    equals?: $Enums.stock_state | Enumstock_stateFieldRefInput<$PrismaModel>
    in?: $Enums.stock_state[]
    notIn?: $Enums.stock_state[]
    not?: NestedEnumstock_stateFilter<$PrismaModel> | $Enums.stock_state
  }

  export type NestedEnumstock_stateWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.stock_state | Enumstock_stateFieldRefInput<$PrismaModel>
    in?: $Enums.stock_state[]
    notIn?: $Enums.stock_state[]
    not?: NestedEnumstock_stateWithAggregatesFilter<$PrismaModel> | $Enums.stock_state
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumstock_stateFilter<$PrismaModel>
    _max?: NestedEnumstock_stateFilter<$PrismaModel>
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type sale_orderCreateWithoutCreatedByInput = {
    id?: string
    orderNumber: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    customer?: customerCreateNestedOneWithoutOrdersInput
    items?: sale_order_itemCreateNestedManyWithoutOrderInput
    loyaltyLedgers?: loyalty_ledgerCreateNestedManyWithoutOrderInput
    locationContexts?: location_contextCreateNestedManyWithoutOrderInput
  }

  export type sale_orderUncheckedCreateWithoutCreatedByInput = {
    id?: string
    orderNumber: string
    customerId?: string | null
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    items?: sale_order_itemUncheckedCreateNestedManyWithoutOrderInput
    loyaltyLedgers?: loyalty_ledgerUncheckedCreateNestedManyWithoutOrderInput
    locationContexts?: location_contextUncheckedCreateNestedManyWithoutOrderInput
  }

  export type sale_orderCreateOrConnectWithoutCreatedByInput = {
    where: sale_orderWhereUniqueInput
    create: XOR<sale_orderCreateWithoutCreatedByInput, sale_orderUncheckedCreateWithoutCreatedByInput>
  }

  export type sale_orderCreateManyCreatedByInputEnvelope = {
    data: sale_orderCreateManyCreatedByInput | sale_orderCreateManyCreatedByInput[]
    skipDuplicates?: boolean
  }

  export type sale_orderUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: sale_orderWhereUniqueInput
    update: XOR<sale_orderUpdateWithoutCreatedByInput, sale_orderUncheckedUpdateWithoutCreatedByInput>
    create: XOR<sale_orderCreateWithoutCreatedByInput, sale_orderUncheckedCreateWithoutCreatedByInput>
  }

  export type sale_orderUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: sale_orderWhereUniqueInput
    data: XOR<sale_orderUpdateWithoutCreatedByInput, sale_orderUncheckedUpdateWithoutCreatedByInput>
  }

  export type sale_orderUpdateManyWithWhereWithoutCreatedByInput = {
    where: sale_orderScalarWhereInput
    data: XOR<sale_orderUpdateManyMutationInput, sale_orderUncheckedUpdateManyWithoutCreatedByInput>
  }

  export type sale_orderScalarWhereInput = {
    AND?: sale_orderScalarWhereInput | sale_orderScalarWhereInput[]
    OR?: sale_orderScalarWhereInput[]
    NOT?: sale_orderScalarWhereInput | sale_orderScalarWhereInput[]
    id?: StringFilter<"sale_order"> | string
    orderNumber?: StringFilter<"sale_order"> | string
    customerId?: StringNullableFilter<"sale_order"> | string | null
    createdById?: StringFilter<"sale_order"> | string
    status?: Enumorder_statusFilter<"sale_order"> | $Enums.order_status
    paymentMethod?: Enumpayment_methodFilter<"sale_order"> | $Enums.payment_method
    subtotalPrice?: DecimalFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFilter<"sale_order"> | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFilter<"sale_order"> | boolean
    loyaltyPointsEarned?: IntFilter<"sale_order"> | number
    loyaltyPointsRedeemed?: IntFilter<"sale_order"> | number
    buildTitle?: StringFilter<"sale_order"> | string
    customerSnapshot?: JsonNullableFilter<"sale_order">
    pricingSnapshot?: JsonFilter<"sale_order">
    createdAt?: DateTimeFilter<"sale_order"> | Date | string
    updatedAt?: DateTimeFilter<"sale_order"> | Date | string
    completedAt?: DateTimeNullableFilter<"sale_order"> | Date | string | null
    cancelledAt?: DateTimeNullableFilter<"sale_order"> | Date | string | null
  }

  export type sale_orderCreateWithoutCustomerInput = {
    id?: string
    orderNumber: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    createdBy: account_userCreateNestedOneWithoutCreatedOrdersInput
    items?: sale_order_itemCreateNestedManyWithoutOrderInput
    loyaltyLedgers?: loyalty_ledgerCreateNestedManyWithoutOrderInput
    locationContexts?: location_contextCreateNestedManyWithoutOrderInput
  }

  export type sale_orderUncheckedCreateWithoutCustomerInput = {
    id?: string
    orderNumber: string
    createdById: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    items?: sale_order_itemUncheckedCreateNestedManyWithoutOrderInput
    loyaltyLedgers?: loyalty_ledgerUncheckedCreateNestedManyWithoutOrderInput
    locationContexts?: location_contextUncheckedCreateNestedManyWithoutOrderInput
  }

  export type sale_orderCreateOrConnectWithoutCustomerInput = {
    where: sale_orderWhereUniqueInput
    create: XOR<sale_orderCreateWithoutCustomerInput, sale_orderUncheckedCreateWithoutCustomerInput>
  }

  export type sale_orderCreateManyCustomerInputEnvelope = {
    data: sale_orderCreateManyCustomerInput | sale_orderCreateManyCustomerInput[]
    skipDuplicates?: boolean
  }

  export type loyalty_ledgerCreateWithoutCustomerInput = {
    id?: string
    changePoints: number
    balanceAfter: number
    reasonCode: string
    reasonDetail?: string | null
    createdAt?: Date | string
    order?: sale_orderCreateNestedOneWithoutLoyaltyLedgersInput
  }

  export type loyalty_ledgerUncheckedCreateWithoutCustomerInput = {
    id?: string
    orderId?: string | null
    changePoints: number
    balanceAfter: number
    reasonCode: string
    reasonDetail?: string | null
    createdAt?: Date | string
  }

  export type loyalty_ledgerCreateOrConnectWithoutCustomerInput = {
    where: loyalty_ledgerWhereUniqueInput
    create: XOR<loyalty_ledgerCreateWithoutCustomerInput, loyalty_ledgerUncheckedCreateWithoutCustomerInput>
  }

  export type loyalty_ledgerCreateManyCustomerInputEnvelope = {
    data: loyalty_ledgerCreateManyCustomerInput | loyalty_ledgerCreateManyCustomerInput[]
    skipDuplicates?: boolean
  }

  export type sms_feedbackCreateWithoutCustomerInput = {
    id?: string
    smsBody: string
    sentimentScore: number
    actionableNeed: string
    receivedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type sms_feedbackUncheckedCreateWithoutCustomerInput = {
    id?: string
    smsBody: string
    sentimentScore: number
    actionableNeed: string
    receivedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type sms_feedbackCreateOrConnectWithoutCustomerInput = {
    where: sms_feedbackWhereUniqueInput
    create: XOR<sms_feedbackCreateWithoutCustomerInput, sms_feedbackUncheckedCreateWithoutCustomerInput>
  }

  export type sms_feedbackCreateManyCustomerInputEnvelope = {
    data: sms_feedbackCreateManyCustomerInput | sms_feedbackCreateManyCustomerInput[]
    skipDuplicates?: boolean
  }

  export type sale_orderUpsertWithWhereUniqueWithoutCustomerInput = {
    where: sale_orderWhereUniqueInput
    update: XOR<sale_orderUpdateWithoutCustomerInput, sale_orderUncheckedUpdateWithoutCustomerInput>
    create: XOR<sale_orderCreateWithoutCustomerInput, sale_orderUncheckedCreateWithoutCustomerInput>
  }

  export type sale_orderUpdateWithWhereUniqueWithoutCustomerInput = {
    where: sale_orderWhereUniqueInput
    data: XOR<sale_orderUpdateWithoutCustomerInput, sale_orderUncheckedUpdateWithoutCustomerInput>
  }

  export type sale_orderUpdateManyWithWhereWithoutCustomerInput = {
    where: sale_orderScalarWhereInput
    data: XOR<sale_orderUpdateManyMutationInput, sale_orderUncheckedUpdateManyWithoutCustomerInput>
  }

  export type loyalty_ledgerUpsertWithWhereUniqueWithoutCustomerInput = {
    where: loyalty_ledgerWhereUniqueInput
    update: XOR<loyalty_ledgerUpdateWithoutCustomerInput, loyalty_ledgerUncheckedUpdateWithoutCustomerInput>
    create: XOR<loyalty_ledgerCreateWithoutCustomerInput, loyalty_ledgerUncheckedCreateWithoutCustomerInput>
  }

  export type loyalty_ledgerUpdateWithWhereUniqueWithoutCustomerInput = {
    where: loyalty_ledgerWhereUniqueInput
    data: XOR<loyalty_ledgerUpdateWithoutCustomerInput, loyalty_ledgerUncheckedUpdateWithoutCustomerInput>
  }

  export type loyalty_ledgerUpdateManyWithWhereWithoutCustomerInput = {
    where: loyalty_ledgerScalarWhereInput
    data: XOR<loyalty_ledgerUpdateManyMutationInput, loyalty_ledgerUncheckedUpdateManyWithoutCustomerInput>
  }

  export type loyalty_ledgerScalarWhereInput = {
    AND?: loyalty_ledgerScalarWhereInput | loyalty_ledgerScalarWhereInput[]
    OR?: loyalty_ledgerScalarWhereInput[]
    NOT?: loyalty_ledgerScalarWhereInput | loyalty_ledgerScalarWhereInput[]
    id?: StringFilter<"loyalty_ledger"> | string
    customerId?: StringFilter<"loyalty_ledger"> | string
    orderId?: StringNullableFilter<"loyalty_ledger"> | string | null
    changePoints?: IntFilter<"loyalty_ledger"> | number
    balanceAfter?: IntFilter<"loyalty_ledger"> | number
    reasonCode?: StringFilter<"loyalty_ledger"> | string
    reasonDetail?: StringNullableFilter<"loyalty_ledger"> | string | null
    createdAt?: DateTimeFilter<"loyalty_ledger"> | Date | string
  }

  export type sms_feedbackUpsertWithWhereUniqueWithoutCustomerInput = {
    where: sms_feedbackWhereUniqueInput
    update: XOR<sms_feedbackUpdateWithoutCustomerInput, sms_feedbackUncheckedUpdateWithoutCustomerInput>
    create: XOR<sms_feedbackCreateWithoutCustomerInput, sms_feedbackUncheckedCreateWithoutCustomerInput>
  }

  export type sms_feedbackUpdateWithWhereUniqueWithoutCustomerInput = {
    where: sms_feedbackWhereUniqueInput
    data: XOR<sms_feedbackUpdateWithoutCustomerInput, sms_feedbackUncheckedUpdateWithoutCustomerInput>
  }

  export type sms_feedbackUpdateManyWithWhereWithoutCustomerInput = {
    where: sms_feedbackScalarWhereInput
    data: XOR<sms_feedbackUpdateManyMutationInput, sms_feedbackUncheckedUpdateManyWithoutCustomerInput>
  }

  export type sms_feedbackScalarWhereInput = {
    AND?: sms_feedbackScalarWhereInput | sms_feedbackScalarWhereInput[]
    OR?: sms_feedbackScalarWhereInput[]
    NOT?: sms_feedbackScalarWhereInput | sms_feedbackScalarWhereInput[]
    id?: StringFilter<"sms_feedback"> | string
    customerId?: StringFilter<"sms_feedback"> | string
    smsBody?: StringFilter<"sms_feedback"> | string
    sentimentScore?: IntFilter<"sms_feedback"> | number
    actionableNeed?: StringFilter<"sms_feedback"> | string
    receivedAt?: DateTimeFilter<"sms_feedback"> | Date | string
    createdAt?: DateTimeFilter<"sms_feedback"> | Date | string
    updatedAt?: DateTimeFilter<"sms_feedback"> | Date | string
  }

  export type customerCreateWithoutOrdersInput = {
    id?: string
    name: string
    phone: string
    email?: string | null
    dietaryNotesText?: string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: $Enums.payment_method | null
    loyaltyPoints?: number
    visitCount?: number
    lastVisitAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    loyaltyLedgers?: loyalty_ledgerCreateNestedManyWithoutCustomerInput
    smsFeedbacks?: sms_feedbackCreateNestedManyWithoutCustomerInput
  }

  export type customerUncheckedCreateWithoutOrdersInput = {
    id?: string
    name: string
    phone: string
    email?: string | null
    dietaryNotesText?: string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: $Enums.payment_method | null
    loyaltyPoints?: number
    visitCount?: number
    lastVisitAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    loyaltyLedgers?: loyalty_ledgerUncheckedCreateNestedManyWithoutCustomerInput
    smsFeedbacks?: sms_feedbackUncheckedCreateNestedManyWithoutCustomerInput
  }

  export type customerCreateOrConnectWithoutOrdersInput = {
    where: customerWhereUniqueInput
    create: XOR<customerCreateWithoutOrdersInput, customerUncheckedCreateWithoutOrdersInput>
  }

  export type account_userCreateWithoutCreatedOrdersInput = {
    id?: string
    account: string
    password: string
    email: string
    role: $Enums.user_role
    displayName: string
    phone?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type account_userUncheckedCreateWithoutCreatedOrdersInput = {
    id?: string
    account: string
    password: string
    email: string
    role: $Enums.user_role
    displayName: string
    phone?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type account_userCreateOrConnectWithoutCreatedOrdersInput = {
    where: account_userWhereUniqueInput
    create: XOR<account_userCreateWithoutCreatedOrdersInput, account_userUncheckedCreateWithoutCreatedOrdersInput>
  }

  export type sale_order_itemCreateWithoutOrderInput = {
    id?: string
    category: $Enums.menu_item_category
    itemName: string
    unitPrice: Decimal | DecimalJsLike | number | string
    quantity?: number
    lineTotalPrice: Decimal | DecimalJsLike | number | string
    isRewardFree?: boolean
    sortOrder?: number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
    menuItem?: menu_itemCreateNestedOneWithoutOrderItemsInput
  }

  export type sale_order_itemUncheckedCreateWithoutOrderInput = {
    id?: string
    menuItemId?: string | null
    category: $Enums.menu_item_category
    itemName: string
    unitPrice: Decimal | DecimalJsLike | number | string
    quantity?: number
    lineTotalPrice: Decimal | DecimalJsLike | number | string
    isRewardFree?: boolean
    sortOrder?: number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type sale_order_itemCreateOrConnectWithoutOrderInput = {
    where: sale_order_itemWhereUniqueInput
    create: XOR<sale_order_itemCreateWithoutOrderInput, sale_order_itemUncheckedCreateWithoutOrderInput>
  }

  export type sale_order_itemCreateManyOrderInputEnvelope = {
    data: sale_order_itemCreateManyOrderInput | sale_order_itemCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type loyalty_ledgerCreateWithoutOrderInput = {
    id?: string
    changePoints: number
    balanceAfter: number
    reasonCode: string
    reasonDetail?: string | null
    createdAt?: Date | string
    customer: customerCreateNestedOneWithoutLoyaltyLedgersInput
  }

  export type loyalty_ledgerUncheckedCreateWithoutOrderInput = {
    id?: string
    customerId: string
    changePoints: number
    balanceAfter: number
    reasonCode: string
    reasonDetail?: string | null
    createdAt?: Date | string
  }

  export type loyalty_ledgerCreateOrConnectWithoutOrderInput = {
    where: loyalty_ledgerWhereUniqueInput
    create: XOR<loyalty_ledgerCreateWithoutOrderInput, loyalty_ledgerUncheckedCreateWithoutOrderInput>
  }

  export type loyalty_ledgerCreateManyOrderInputEnvelope = {
    data: loyalty_ledgerCreateManyOrderInput | loyalty_ledgerCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type location_contextCreateWithoutOrderInput = {
    id?: string
    gpsLat?: Decimal | DecimalJsLike | number | string | null
    gpsLong?: Decimal | DecimalJsLike | number | string | null
    tempF?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    capturedAt?: Date | string
  }

  export type location_contextUncheckedCreateWithoutOrderInput = {
    id?: string
    gpsLat?: Decimal | DecimalJsLike | number | string | null
    gpsLong?: Decimal | DecimalJsLike | number | string | null
    tempF?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    capturedAt?: Date | string
  }

  export type location_contextCreateOrConnectWithoutOrderInput = {
    where: location_contextWhereUniqueInput
    create: XOR<location_contextCreateWithoutOrderInput, location_contextUncheckedCreateWithoutOrderInput>
  }

  export type location_contextCreateManyOrderInputEnvelope = {
    data: location_contextCreateManyOrderInput | location_contextCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type customerUpsertWithoutOrdersInput = {
    update: XOR<customerUpdateWithoutOrdersInput, customerUncheckedUpdateWithoutOrdersInput>
    create: XOR<customerCreateWithoutOrdersInput, customerUncheckedCreateWithoutOrdersInput>
    where?: customerWhereInput
  }

  export type customerUpdateToOneWithWhereWithoutOrdersInput = {
    where?: customerWhereInput
    data: XOR<customerUpdateWithoutOrdersInput, customerUncheckedUpdateWithoutOrdersInput>
  }

  export type customerUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryNotesText?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: NullableEnumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method | null
    loyaltyPoints?: IntFieldUpdateOperationsInput | number
    visitCount?: IntFieldUpdateOperationsInput | number
    lastVisitAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    loyaltyLedgers?: loyalty_ledgerUpdateManyWithoutCustomerNestedInput
    smsFeedbacks?: sms_feedbackUpdateManyWithoutCustomerNestedInput
  }

  export type customerUncheckedUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryNotesText?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: NullableEnumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method | null
    loyaltyPoints?: IntFieldUpdateOperationsInput | number
    visitCount?: IntFieldUpdateOperationsInput | number
    lastVisitAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    loyaltyLedgers?: loyalty_ledgerUncheckedUpdateManyWithoutCustomerNestedInput
    smsFeedbacks?: sms_feedbackUncheckedUpdateManyWithoutCustomerNestedInput
  }

  export type account_userUpsertWithoutCreatedOrdersInput = {
    update: XOR<account_userUpdateWithoutCreatedOrdersInput, account_userUncheckedUpdateWithoutCreatedOrdersInput>
    create: XOR<account_userCreateWithoutCreatedOrdersInput, account_userUncheckedCreateWithoutCreatedOrdersInput>
    where?: account_userWhereInput
  }

  export type account_userUpdateToOneWithWhereWithoutCreatedOrdersInput = {
    where?: account_userWhereInput
    data: XOR<account_userUpdateWithoutCreatedOrdersInput, account_userUncheckedUpdateWithoutCreatedOrdersInput>
  }

  export type account_userUpdateWithoutCreatedOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    account?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: Enumuser_roleFieldUpdateOperationsInput | $Enums.user_role
    displayName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type account_userUncheckedUpdateWithoutCreatedOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    account?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: Enumuser_roleFieldUpdateOperationsInput | $Enums.user_role
    displayName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sale_order_itemUpsertWithWhereUniqueWithoutOrderInput = {
    where: sale_order_itemWhereUniqueInput
    update: XOR<sale_order_itemUpdateWithoutOrderInput, sale_order_itemUncheckedUpdateWithoutOrderInput>
    create: XOR<sale_order_itemCreateWithoutOrderInput, sale_order_itemUncheckedCreateWithoutOrderInput>
  }

  export type sale_order_itemUpdateWithWhereUniqueWithoutOrderInput = {
    where: sale_order_itemWhereUniqueInput
    data: XOR<sale_order_itemUpdateWithoutOrderInput, sale_order_itemUncheckedUpdateWithoutOrderInput>
  }

  export type sale_order_itemUpdateManyWithWhereWithoutOrderInput = {
    where: sale_order_itemScalarWhereInput
    data: XOR<sale_order_itemUpdateManyMutationInput, sale_order_itemUncheckedUpdateManyWithoutOrderInput>
  }

  export type sale_order_itemScalarWhereInput = {
    AND?: sale_order_itemScalarWhereInput | sale_order_itemScalarWhereInput[]
    OR?: sale_order_itemScalarWhereInput[]
    NOT?: sale_order_itemScalarWhereInput | sale_order_itemScalarWhereInput[]
    id?: StringFilter<"sale_order_item"> | string
    orderId?: StringFilter<"sale_order_item"> | string
    menuItemId?: StringNullableFilter<"sale_order_item"> | string | null
    category?: Enummenu_item_categoryFilter<"sale_order_item"> | $Enums.menu_item_category
    itemName?: StringFilter<"sale_order_item"> | string
    unitPrice?: DecimalFilter<"sale_order_item"> | Decimal | DecimalJsLike | number | string
    quantity?: IntFilter<"sale_order_item"> | number
    lineTotalPrice?: DecimalFilter<"sale_order_item"> | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFilter<"sale_order_item"> | boolean
    sortOrder?: IntFilter<"sale_order_item"> | number
    snapshot?: JsonNullableFilter<"sale_order_item">
  }

  export type loyalty_ledgerUpsertWithWhereUniqueWithoutOrderInput = {
    where: loyalty_ledgerWhereUniqueInput
    update: XOR<loyalty_ledgerUpdateWithoutOrderInput, loyalty_ledgerUncheckedUpdateWithoutOrderInput>
    create: XOR<loyalty_ledgerCreateWithoutOrderInput, loyalty_ledgerUncheckedCreateWithoutOrderInput>
  }

  export type loyalty_ledgerUpdateWithWhereUniqueWithoutOrderInput = {
    where: loyalty_ledgerWhereUniqueInput
    data: XOR<loyalty_ledgerUpdateWithoutOrderInput, loyalty_ledgerUncheckedUpdateWithoutOrderInput>
  }

  export type loyalty_ledgerUpdateManyWithWhereWithoutOrderInput = {
    where: loyalty_ledgerScalarWhereInput
    data: XOR<loyalty_ledgerUpdateManyMutationInput, loyalty_ledgerUncheckedUpdateManyWithoutOrderInput>
  }

  export type location_contextUpsertWithWhereUniqueWithoutOrderInput = {
    where: location_contextWhereUniqueInput
    update: XOR<location_contextUpdateWithoutOrderInput, location_contextUncheckedUpdateWithoutOrderInput>
    create: XOR<location_contextCreateWithoutOrderInput, location_contextUncheckedCreateWithoutOrderInput>
  }

  export type location_contextUpdateWithWhereUniqueWithoutOrderInput = {
    where: location_contextWhereUniqueInput
    data: XOR<location_contextUpdateWithoutOrderInput, location_contextUncheckedUpdateWithoutOrderInput>
  }

  export type location_contextUpdateManyWithWhereWithoutOrderInput = {
    where: location_contextScalarWhereInput
    data: XOR<location_contextUpdateManyMutationInput, location_contextUncheckedUpdateManyWithoutOrderInput>
  }

  export type location_contextScalarWhereInput = {
    AND?: location_contextScalarWhereInput | location_contextScalarWhereInput[]
    OR?: location_contextScalarWhereInput[]
    NOT?: location_contextScalarWhereInput | location_contextScalarWhereInput[]
    id?: StringFilter<"location_context"> | string
    orderId?: StringFilter<"location_context"> | string
    gpsLat?: DecimalNullableFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    gpsLong?: DecimalNullableFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    tempF?: DecimalNullableFilter<"location_context"> | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: StringNullableFilter<"location_context"> | string | null
    capturedAt?: DateTimeFilter<"location_context"> | Date | string
  }

  export type sale_orderCreateWithoutItemsInput = {
    id?: string
    orderNumber: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    customer?: customerCreateNestedOneWithoutOrdersInput
    createdBy: account_userCreateNestedOneWithoutCreatedOrdersInput
    loyaltyLedgers?: loyalty_ledgerCreateNestedManyWithoutOrderInput
    locationContexts?: location_contextCreateNestedManyWithoutOrderInput
  }

  export type sale_orderUncheckedCreateWithoutItemsInput = {
    id?: string
    orderNumber: string
    customerId?: string | null
    createdById: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    loyaltyLedgers?: loyalty_ledgerUncheckedCreateNestedManyWithoutOrderInput
    locationContexts?: location_contextUncheckedCreateNestedManyWithoutOrderInput
  }

  export type sale_orderCreateOrConnectWithoutItemsInput = {
    where: sale_orderWhereUniqueInput
    create: XOR<sale_orderCreateWithoutItemsInput, sale_orderUncheckedCreateWithoutItemsInput>
  }

  export type menu_itemCreateWithoutOrderItemsInput = {
    id?: string
    name: string
    category: $Enums.menu_item_category
    price: Decimal | DecimalJsLike | number | string
    stockState?: $Enums.stock_state
    isPremiumReward?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type menu_itemUncheckedCreateWithoutOrderItemsInput = {
    id?: string
    name: string
    category: $Enums.menu_item_category
    price: Decimal | DecimalJsLike | number | string
    stockState?: $Enums.stock_state
    isPremiumReward?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type menu_itemCreateOrConnectWithoutOrderItemsInput = {
    where: menu_itemWhereUniqueInput
    create: XOR<menu_itemCreateWithoutOrderItemsInput, menu_itemUncheckedCreateWithoutOrderItemsInput>
  }

  export type sale_orderUpsertWithoutItemsInput = {
    update: XOR<sale_orderUpdateWithoutItemsInput, sale_orderUncheckedUpdateWithoutItemsInput>
    create: XOR<sale_orderCreateWithoutItemsInput, sale_orderUncheckedCreateWithoutItemsInput>
    where?: sale_orderWhereInput
  }

  export type sale_orderUpdateToOneWithWhereWithoutItemsInput = {
    where?: sale_orderWhereInput
    data: XOR<sale_orderUpdateWithoutItemsInput, sale_orderUncheckedUpdateWithoutItemsInput>
  }

  export type sale_orderUpdateWithoutItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customer?: customerUpdateOneWithoutOrdersNestedInput
    createdBy?: account_userUpdateOneRequiredWithoutCreatedOrdersNestedInput
    loyaltyLedgers?: loyalty_ledgerUpdateManyWithoutOrderNestedInput
    locationContexts?: location_contextUpdateManyWithoutOrderNestedInput
  }

  export type sale_orderUncheckedUpdateWithoutItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerId?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    loyaltyLedgers?: loyalty_ledgerUncheckedUpdateManyWithoutOrderNestedInput
    locationContexts?: location_contextUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type menu_itemUpsertWithoutOrderItemsInput = {
    update: XOR<menu_itemUpdateWithoutOrderItemsInput, menu_itemUncheckedUpdateWithoutOrderItemsInput>
    create: XOR<menu_itemCreateWithoutOrderItemsInput, menu_itemUncheckedCreateWithoutOrderItemsInput>
    where?: menu_itemWhereInput
  }

  export type menu_itemUpdateToOneWithWhereWithoutOrderItemsInput = {
    where?: menu_itemWhereInput
    data: XOR<menu_itemUpdateWithoutOrderItemsInput, menu_itemUncheckedUpdateWithoutOrderItemsInput>
  }

  export type menu_itemUpdateWithoutOrderItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stockState?: Enumstock_stateFieldUpdateOperationsInput | $Enums.stock_state
    isPremiumReward?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type menu_itemUncheckedUpdateWithoutOrderItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stockState?: Enumstock_stateFieldUpdateOperationsInput | $Enums.stock_state
    isPremiumReward?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sale_order_itemCreateWithoutMenuItemInput = {
    id?: string
    category: $Enums.menu_item_category
    itemName: string
    unitPrice: Decimal | DecimalJsLike | number | string
    quantity?: number
    lineTotalPrice: Decimal | DecimalJsLike | number | string
    isRewardFree?: boolean
    sortOrder?: number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
    order: sale_orderCreateNestedOneWithoutItemsInput
  }

  export type sale_order_itemUncheckedCreateWithoutMenuItemInput = {
    id?: string
    orderId: string
    category: $Enums.menu_item_category
    itemName: string
    unitPrice: Decimal | DecimalJsLike | number | string
    quantity?: number
    lineTotalPrice: Decimal | DecimalJsLike | number | string
    isRewardFree?: boolean
    sortOrder?: number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type sale_order_itemCreateOrConnectWithoutMenuItemInput = {
    where: sale_order_itemWhereUniqueInput
    create: XOR<sale_order_itemCreateWithoutMenuItemInput, sale_order_itemUncheckedCreateWithoutMenuItemInput>
  }

  export type sale_order_itemCreateManyMenuItemInputEnvelope = {
    data: sale_order_itemCreateManyMenuItemInput | sale_order_itemCreateManyMenuItemInput[]
    skipDuplicates?: boolean
  }

  export type sale_order_itemUpsertWithWhereUniqueWithoutMenuItemInput = {
    where: sale_order_itemWhereUniqueInput
    update: XOR<sale_order_itemUpdateWithoutMenuItemInput, sale_order_itemUncheckedUpdateWithoutMenuItemInput>
    create: XOR<sale_order_itemCreateWithoutMenuItemInput, sale_order_itemUncheckedCreateWithoutMenuItemInput>
  }

  export type sale_order_itemUpdateWithWhereUniqueWithoutMenuItemInput = {
    where: sale_order_itemWhereUniqueInput
    data: XOR<sale_order_itemUpdateWithoutMenuItemInput, sale_order_itemUncheckedUpdateWithoutMenuItemInput>
  }

  export type sale_order_itemUpdateManyWithWhereWithoutMenuItemInput = {
    where: sale_order_itemScalarWhereInput
    data: XOR<sale_order_itemUpdateManyMutationInput, sale_order_itemUncheckedUpdateManyWithoutMenuItemInput>
  }

  export type customerCreateWithoutLoyaltyLedgersInput = {
    id?: string
    name: string
    phone: string
    email?: string | null
    dietaryNotesText?: string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: $Enums.payment_method | null
    loyaltyPoints?: number
    visitCount?: number
    lastVisitAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    orders?: sale_orderCreateNestedManyWithoutCustomerInput
    smsFeedbacks?: sms_feedbackCreateNestedManyWithoutCustomerInput
  }

  export type customerUncheckedCreateWithoutLoyaltyLedgersInput = {
    id?: string
    name: string
    phone: string
    email?: string | null
    dietaryNotesText?: string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: $Enums.payment_method | null
    loyaltyPoints?: number
    visitCount?: number
    lastVisitAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    orders?: sale_orderUncheckedCreateNestedManyWithoutCustomerInput
    smsFeedbacks?: sms_feedbackUncheckedCreateNestedManyWithoutCustomerInput
  }

  export type customerCreateOrConnectWithoutLoyaltyLedgersInput = {
    where: customerWhereUniqueInput
    create: XOR<customerCreateWithoutLoyaltyLedgersInput, customerUncheckedCreateWithoutLoyaltyLedgersInput>
  }

  export type sale_orderCreateWithoutLoyaltyLedgersInput = {
    id?: string
    orderNumber: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    customer?: customerCreateNestedOneWithoutOrdersInput
    createdBy: account_userCreateNestedOneWithoutCreatedOrdersInput
    items?: sale_order_itemCreateNestedManyWithoutOrderInput
    locationContexts?: location_contextCreateNestedManyWithoutOrderInput
  }

  export type sale_orderUncheckedCreateWithoutLoyaltyLedgersInput = {
    id?: string
    orderNumber: string
    customerId?: string | null
    createdById: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    items?: sale_order_itemUncheckedCreateNestedManyWithoutOrderInput
    locationContexts?: location_contextUncheckedCreateNestedManyWithoutOrderInput
  }

  export type sale_orderCreateOrConnectWithoutLoyaltyLedgersInput = {
    where: sale_orderWhereUniqueInput
    create: XOR<sale_orderCreateWithoutLoyaltyLedgersInput, sale_orderUncheckedCreateWithoutLoyaltyLedgersInput>
  }

  export type customerUpsertWithoutLoyaltyLedgersInput = {
    update: XOR<customerUpdateWithoutLoyaltyLedgersInput, customerUncheckedUpdateWithoutLoyaltyLedgersInput>
    create: XOR<customerCreateWithoutLoyaltyLedgersInput, customerUncheckedCreateWithoutLoyaltyLedgersInput>
    where?: customerWhereInput
  }

  export type customerUpdateToOneWithWhereWithoutLoyaltyLedgersInput = {
    where?: customerWhereInput
    data: XOR<customerUpdateWithoutLoyaltyLedgersInput, customerUncheckedUpdateWithoutLoyaltyLedgersInput>
  }

  export type customerUpdateWithoutLoyaltyLedgersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryNotesText?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: NullableEnumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method | null
    loyaltyPoints?: IntFieldUpdateOperationsInput | number
    visitCount?: IntFieldUpdateOperationsInput | number
    lastVisitAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: sale_orderUpdateManyWithoutCustomerNestedInput
    smsFeedbacks?: sms_feedbackUpdateManyWithoutCustomerNestedInput
  }

  export type customerUncheckedUpdateWithoutLoyaltyLedgersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryNotesText?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: NullableEnumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method | null
    loyaltyPoints?: IntFieldUpdateOperationsInput | number
    visitCount?: IntFieldUpdateOperationsInput | number
    lastVisitAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: sale_orderUncheckedUpdateManyWithoutCustomerNestedInput
    smsFeedbacks?: sms_feedbackUncheckedUpdateManyWithoutCustomerNestedInput
  }

  export type sale_orderUpsertWithoutLoyaltyLedgersInput = {
    update: XOR<sale_orderUpdateWithoutLoyaltyLedgersInput, sale_orderUncheckedUpdateWithoutLoyaltyLedgersInput>
    create: XOR<sale_orderCreateWithoutLoyaltyLedgersInput, sale_orderUncheckedCreateWithoutLoyaltyLedgersInput>
    where?: sale_orderWhereInput
  }

  export type sale_orderUpdateToOneWithWhereWithoutLoyaltyLedgersInput = {
    where?: sale_orderWhereInput
    data: XOR<sale_orderUpdateWithoutLoyaltyLedgersInput, sale_orderUncheckedUpdateWithoutLoyaltyLedgersInput>
  }

  export type sale_orderUpdateWithoutLoyaltyLedgersInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customer?: customerUpdateOneWithoutOrdersNestedInput
    createdBy?: account_userUpdateOneRequiredWithoutCreatedOrdersNestedInput
    items?: sale_order_itemUpdateManyWithoutOrderNestedInput
    locationContexts?: location_contextUpdateManyWithoutOrderNestedInput
  }

  export type sale_orderUncheckedUpdateWithoutLoyaltyLedgersInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerId?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    items?: sale_order_itemUncheckedUpdateManyWithoutOrderNestedInput
    locationContexts?: location_contextUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type sale_orderCreateWithoutLocationContextsInput = {
    id?: string
    orderNumber: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    customer?: customerCreateNestedOneWithoutOrdersInput
    createdBy: account_userCreateNestedOneWithoutCreatedOrdersInput
    items?: sale_order_itemCreateNestedManyWithoutOrderInput
    loyaltyLedgers?: loyalty_ledgerCreateNestedManyWithoutOrderInput
  }

  export type sale_orderUncheckedCreateWithoutLocationContextsInput = {
    id?: string
    orderNumber: string
    customerId?: string | null
    createdById: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
    items?: sale_order_itemUncheckedCreateNestedManyWithoutOrderInput
    loyaltyLedgers?: loyalty_ledgerUncheckedCreateNestedManyWithoutOrderInput
  }

  export type sale_orderCreateOrConnectWithoutLocationContextsInput = {
    where: sale_orderWhereUniqueInput
    create: XOR<sale_orderCreateWithoutLocationContextsInput, sale_orderUncheckedCreateWithoutLocationContextsInput>
  }

  export type sale_orderUpsertWithoutLocationContextsInput = {
    update: XOR<sale_orderUpdateWithoutLocationContextsInput, sale_orderUncheckedUpdateWithoutLocationContextsInput>
    create: XOR<sale_orderCreateWithoutLocationContextsInput, sale_orderUncheckedCreateWithoutLocationContextsInput>
    where?: sale_orderWhereInput
  }

  export type sale_orderUpdateToOneWithWhereWithoutLocationContextsInput = {
    where?: sale_orderWhereInput
    data: XOR<sale_orderUpdateWithoutLocationContextsInput, sale_orderUncheckedUpdateWithoutLocationContextsInput>
  }

  export type sale_orderUpdateWithoutLocationContextsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customer?: customerUpdateOneWithoutOrdersNestedInput
    createdBy?: account_userUpdateOneRequiredWithoutCreatedOrdersNestedInput
    items?: sale_order_itemUpdateManyWithoutOrderNestedInput
    loyaltyLedgers?: loyalty_ledgerUpdateManyWithoutOrderNestedInput
  }

  export type sale_orderUncheckedUpdateWithoutLocationContextsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerId?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    items?: sale_order_itemUncheckedUpdateManyWithoutOrderNestedInput
    loyaltyLedgers?: loyalty_ledgerUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type customerCreateWithoutSmsFeedbacksInput = {
    id?: string
    name: string
    phone: string
    email?: string | null
    dietaryNotesText?: string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: $Enums.payment_method | null
    loyaltyPoints?: number
    visitCount?: number
    lastVisitAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    orders?: sale_orderCreateNestedManyWithoutCustomerInput
    loyaltyLedgers?: loyalty_ledgerCreateNestedManyWithoutCustomerInput
  }

  export type customerUncheckedCreateWithoutSmsFeedbacksInput = {
    id?: string
    name: string
    phone: string
    email?: string | null
    dietaryNotesText?: string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: $Enums.payment_method | null
    loyaltyPoints?: number
    visitCount?: number
    lastVisitAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    orders?: sale_orderUncheckedCreateNestedManyWithoutCustomerInput
    loyaltyLedgers?: loyalty_ledgerUncheckedCreateNestedManyWithoutCustomerInput
  }

  export type customerCreateOrConnectWithoutSmsFeedbacksInput = {
    where: customerWhereUniqueInput
    create: XOR<customerCreateWithoutSmsFeedbacksInput, customerUncheckedCreateWithoutSmsFeedbacksInput>
  }

  export type customerUpsertWithoutSmsFeedbacksInput = {
    update: XOR<customerUpdateWithoutSmsFeedbacksInput, customerUncheckedUpdateWithoutSmsFeedbacksInput>
    create: XOR<customerCreateWithoutSmsFeedbacksInput, customerUncheckedCreateWithoutSmsFeedbacksInput>
    where?: customerWhereInput
  }

  export type customerUpdateToOneWithWhereWithoutSmsFeedbacksInput = {
    where?: customerWhereInput
    data: XOR<customerUpdateWithoutSmsFeedbacksInput, customerUncheckedUpdateWithoutSmsFeedbacksInput>
  }

  export type customerUpdateWithoutSmsFeedbacksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryNotesText?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: NullableEnumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method | null
    loyaltyPoints?: IntFieldUpdateOperationsInput | number
    visitCount?: IntFieldUpdateOperationsInput | number
    lastVisitAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: sale_orderUpdateManyWithoutCustomerNestedInput
    loyaltyLedgers?: loyalty_ledgerUpdateManyWithoutCustomerNestedInput
  }

  export type customerUncheckedUpdateWithoutSmsFeedbacksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryNotesText?: NullableStringFieldUpdateOperationsInput | string | null
    dietaryTags?: NullableJsonNullValueInput | InputJsonValue
    paymentPreference?: NullableEnumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method | null
    loyaltyPoints?: IntFieldUpdateOperationsInput | number
    visitCount?: IntFieldUpdateOperationsInput | number
    lastVisitAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: sale_orderUncheckedUpdateManyWithoutCustomerNestedInput
    loyaltyLedgers?: loyalty_ledgerUncheckedUpdateManyWithoutCustomerNestedInput
  }

  export type sale_orderCreateManyCreatedByInput = {
    id?: string
    orderNumber: string
    customerId?: string | null
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
  }

  export type sale_orderUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customer?: customerUpdateOneWithoutOrdersNestedInput
    items?: sale_order_itemUpdateManyWithoutOrderNestedInput
    loyaltyLedgers?: loyalty_ledgerUpdateManyWithoutOrderNestedInput
    locationContexts?: location_contextUpdateManyWithoutOrderNestedInput
  }

  export type sale_orderUncheckedUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    items?: sale_order_itemUncheckedUpdateManyWithoutOrderNestedInput
    loyaltyLedgers?: loyalty_ledgerUncheckedUpdateManyWithoutOrderNestedInput
    locationContexts?: location_contextUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type sale_orderUncheckedUpdateManyWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type sale_orderCreateManyCustomerInput = {
    id?: string
    orderNumber: string
    createdById: string
    status?: $Enums.order_status
    paymentMethod: $Enums.payment_method
    subtotalPrice: Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: Decimal | DecimalJsLike | number | string
    totalPrice: Decimal | DecimalJsLike | number | string
    rewardApplied?: boolean
    loyaltyPointsEarned?: number
    loyaltyPointsRedeemed?: number
    buildTitle: string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    completedAt?: Date | string | null
    cancelledAt?: Date | string | null
  }

  export type loyalty_ledgerCreateManyCustomerInput = {
    id?: string
    orderId?: string | null
    changePoints: number
    balanceAfter: number
    reasonCode: string
    reasonDetail?: string | null
    createdAt?: Date | string
  }

  export type sms_feedbackCreateManyCustomerInput = {
    id?: string
    smsBody: string
    sentimentScore: number
    actionableNeed: string
    receivedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type sale_orderUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: account_userUpdateOneRequiredWithoutCreatedOrdersNestedInput
    items?: sale_order_itemUpdateManyWithoutOrderNestedInput
    loyaltyLedgers?: loyalty_ledgerUpdateManyWithoutOrderNestedInput
    locationContexts?: location_contextUpdateManyWithoutOrderNestedInput
  }

  export type sale_orderUncheckedUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    createdById?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    items?: sale_order_itemUncheckedUpdateManyWithoutOrderNestedInput
    loyaltyLedgers?: loyalty_ledgerUncheckedUpdateManyWithoutOrderNestedInput
    locationContexts?: location_contextUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type sale_orderUncheckedUpdateManyWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    createdById?: StringFieldUpdateOperationsInput | string
    status?: Enumorder_statusFieldUpdateOperationsInput | $Enums.order_status
    paymentMethod?: Enumpayment_methodFieldUpdateOperationsInput | $Enums.payment_method
    subtotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardDiscountPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rewardApplied?: BoolFieldUpdateOperationsInput | boolean
    loyaltyPointsEarned?: IntFieldUpdateOperationsInput | number
    loyaltyPointsRedeemed?: IntFieldUpdateOperationsInput | number
    buildTitle?: StringFieldUpdateOperationsInput | string
    customerSnapshot?: NullableJsonNullValueInput | InputJsonValue
    pricingSnapshot?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type loyalty_ledgerUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    changePoints?: IntFieldUpdateOperationsInput | number
    balanceAfter?: IntFieldUpdateOperationsInput | number
    reasonCode?: StringFieldUpdateOperationsInput | string
    reasonDetail?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: sale_orderUpdateOneWithoutLoyaltyLedgersNestedInput
  }

  export type loyalty_ledgerUncheckedUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: NullableStringFieldUpdateOperationsInput | string | null
    changePoints?: IntFieldUpdateOperationsInput | number
    balanceAfter?: IntFieldUpdateOperationsInput | number
    reasonCode?: StringFieldUpdateOperationsInput | string
    reasonDetail?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type loyalty_ledgerUncheckedUpdateManyWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: NullableStringFieldUpdateOperationsInput | string | null
    changePoints?: IntFieldUpdateOperationsInput | number
    balanceAfter?: IntFieldUpdateOperationsInput | number
    reasonCode?: StringFieldUpdateOperationsInput | string
    reasonDetail?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sms_feedbackUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    smsBody?: StringFieldUpdateOperationsInput | string
    sentimentScore?: IntFieldUpdateOperationsInput | number
    actionableNeed?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sms_feedbackUncheckedUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    smsBody?: StringFieldUpdateOperationsInput | string
    sentimentScore?: IntFieldUpdateOperationsInput | number
    actionableNeed?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sms_feedbackUncheckedUpdateManyWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    smsBody?: StringFieldUpdateOperationsInput | string
    sentimentScore?: IntFieldUpdateOperationsInput | number
    actionableNeed?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sale_order_itemCreateManyOrderInput = {
    id?: string
    menuItemId?: string | null
    category: $Enums.menu_item_category
    itemName: string
    unitPrice: Decimal | DecimalJsLike | number | string
    quantity?: number
    lineTotalPrice: Decimal | DecimalJsLike | number | string
    isRewardFree?: boolean
    sortOrder?: number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type loyalty_ledgerCreateManyOrderInput = {
    id?: string
    customerId: string
    changePoints: number
    balanceAfter: number
    reasonCode: string
    reasonDetail?: string | null
    createdAt?: Date | string
  }

  export type location_contextCreateManyOrderInput = {
    id?: string
    gpsLat?: Decimal | DecimalJsLike | number | string | null
    gpsLong?: Decimal | DecimalJsLike | number | string | null
    tempF?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    capturedAt?: Date | string
  }

  export type sale_order_itemUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    itemName?: StringFieldUpdateOperationsInput | string
    unitPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: IntFieldUpdateOperationsInput | number
    lineTotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
    menuItem?: menu_itemUpdateOneWithoutOrderItemsNestedInput
  }

  export type sale_order_itemUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    menuItemId?: NullableStringFieldUpdateOperationsInput | string | null
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    itemName?: StringFieldUpdateOperationsInput | string
    unitPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: IntFieldUpdateOperationsInput | number
    lineTotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type sale_order_itemUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    menuItemId?: NullableStringFieldUpdateOperationsInput | string | null
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    itemName?: StringFieldUpdateOperationsInput | string
    unitPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: IntFieldUpdateOperationsInput | number
    lineTotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type loyalty_ledgerUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    changePoints?: IntFieldUpdateOperationsInput | number
    balanceAfter?: IntFieldUpdateOperationsInput | number
    reasonCode?: StringFieldUpdateOperationsInput | string
    reasonDetail?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    customer?: customerUpdateOneRequiredWithoutLoyaltyLedgersNestedInput
  }

  export type loyalty_ledgerUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    changePoints?: IntFieldUpdateOperationsInput | number
    balanceAfter?: IntFieldUpdateOperationsInput | number
    reasonCode?: StringFieldUpdateOperationsInput | string
    reasonDetail?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type loyalty_ledgerUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    changePoints?: IntFieldUpdateOperationsInput | number
    balanceAfter?: IntFieldUpdateOperationsInput | number
    reasonCode?: StringFieldUpdateOperationsInput | string
    reasonDetail?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type location_contextUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    gpsLat?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    gpsLong?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    tempF?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type location_contextUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    gpsLat?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    gpsLong?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    tempF?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type location_contextUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    gpsLat?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    gpsLong?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    tempF?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sale_order_itemCreateManyMenuItemInput = {
    id?: string
    orderId: string
    category: $Enums.menu_item_category
    itemName: string
    unitPrice: Decimal | DecimalJsLike | number | string
    quantity?: number
    lineTotalPrice: Decimal | DecimalJsLike | number | string
    isRewardFree?: boolean
    sortOrder?: number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type sale_order_itemUpdateWithoutMenuItemInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    itemName?: StringFieldUpdateOperationsInput | string
    unitPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: IntFieldUpdateOperationsInput | number
    lineTotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
    order?: sale_orderUpdateOneRequiredWithoutItemsNestedInput
  }

  export type sale_order_itemUncheckedUpdateWithoutMenuItemInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    itemName?: StringFieldUpdateOperationsInput | string
    unitPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: IntFieldUpdateOperationsInput | number
    lineTotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }

  export type sale_order_itemUncheckedUpdateManyWithoutMenuItemInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    category?: Enummenu_item_categoryFieldUpdateOperationsInput | $Enums.menu_item_category
    itemName?: StringFieldUpdateOperationsInput | string
    unitPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: IntFieldUpdateOperationsInput | number
    lineTotalPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isRewardFree?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    snapshot?: NullableJsonNullValueInput | InputJsonValue
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}