export type Spec<Deps, Params, X> = [
  init: (deps: Deps) => (params: Params) => X,
  exe: (x: X, deps: Deps, params: Params) => void | (() => void),
];
