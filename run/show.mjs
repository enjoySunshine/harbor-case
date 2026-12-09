import { parse, parseFragment, serialize } from '../dist/index.js';
const cases = [
  ["up", "frag", "<DIV class=ab>A</DIV>"],
  ["low", "frag", "<div class=ab>A</div>"],
  ["sp", "frag", "<div class=\"a b\"></div>"],
  ["br", "frag", "<br>"],
];
for (const [name, mode, html] of cases) {
  const tree = mode === 'doc' ? parse(html) : parseFragment(html);
  console.log(name, JSON.stringify(serialize(tree)));
}
