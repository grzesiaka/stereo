// oxlint-disable no-undef

import "taskyo/_cache/index-db";

import "taskyo/_cache/memory";
import { spec, run } from "taskyo";

const LOG =
  (msg = "") =>
  (p?: unknown) => {
    console.log(msg, p);
    const div = document.createElement("div");
    Object.assign(div.style, { padding: "2px", margin: "2px", backgroundColor: "rgba(0,0,0,0.1)" });
    if (msg) {
      const h = document.createElement("b");
      h.innerText = msg;
      div.append(h);
    }
    if (p) {
      const h = document.createElement("pre");
      h.innerText = JSON.stringify(p, null, 4);
      div.append(h);
    }
    document.body.append(div);
  };
const LG = LOG();

const t = spec()((p: 1) => Promise.resolve(p + p))({
  Id: "",
  abc: 1,
  //   cache: {
  //     key: (p) => `${p}`,
  //     stores: ["memory"],
  //     ttl: 1,
  //   },
});

const x = run(t)(1);
// x.state(LOG("STATE"));
LG(x);
