import { IntRange } from "type-fest";
import { N } from "typier";
import { Fn$O } from "~types";

type BaseUnitPosition = IntRange<0, 7>;

type OneAt<N extends number, Acc extends number[] = []> = Acc["length"] extends 7
  ? Acc
  : OneAt<N, [...Acc, Acc["length"] extends N ? 1 : 0]>;

const at = <At extends BaseUnitPosition>(at: At) => Array(7).map((i) => (i === at ? 1 : 0)) as OneAt<At>;

export type Unit<
  Symbol extends string,
  Name extends string,
  Quantity extends string,
  Position extends BaseUnitPosition,
> = Fn$O<Fn$O<typeof U<Symbol, Name, Quantity, Position>>>;

const U = <Symbol extends string, Name extends string, Quantity extends string, Position extends BaseUnitPosition>(
  symbol: Symbol,
  name: Name,
  qty: Quantity,
  position: Position,
) => N({ units: at(position), quantity: qty })(`si.${name}`, symbol);

export const s = U("s", "second", "time", 0);
export const m = U("m", "metre", "length", 1);
export const kg = U("kg", "kilogram", "mass", 2);
export const A = U("A", "ampere", "electric current", 3);
export const K = U("K", "kelvin", "thermodynamic temperature", 4);
export const mol = U("mol", "mole", "amount of substance", 5);
export const cd = U("cd", "candela", "luminous intensity", 6);
