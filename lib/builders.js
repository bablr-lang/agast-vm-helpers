import { isNode } from '@bablr/agast-helpers/path';
import {
  Tag,
  EmbeddedObject,
  Instruction,
  Node,
  RegexMatcher,
  StringMatcher,
  Callable,
  TreeNodeMatcher,
  GapNodeMatcher,
  NullNodeMatcher,
} from './symbols.js';
import { freezeRecord, isRecord, isString } from '@bablr/agast-helpers/object';

let buildTag = (type, value) => {
  return freezeRecord({ type, value });
};

let isObject = (val) => val !== null && typeof val === 'object';

export const buildOptions = (options) => {
  let { literal, shift, bind, allowEmpty, escape, internal } = options;

  let s = !shift ? 'S' : ' ';
  let b = bind ? 'b' : ' ';
  let e = allowEmpty ? 'e' : ' ';
  let p = escape ? 'p' : ' ';
  let i = internal ? 'i' : ' ';

  return `${s}${b}${e}${p}${i}`;
};

export const getNonspeculative = (verb) => {
  switch (verb) {
    case Symbol.for('eatMatch'):
      return Symbol.for('eat');
    case Symbol.for('shiftMatch'):
      return Symbol.for('shift');
    default:
      return verb;
  }
};

export const buildCall = (verb, ...args) => {
  return freezeRecord({ verb, arguments: freezeRecord(args) });
};

export const buildObjectTag = (obj) => {
  if (!isObject(obj)) throw new Error();
  return buildTag(EmbeddedObject, freezeRecord(obj));
};

export const buildCallableTag = (matcher) => {
  if (!isObject(matcher)) throw new Error();

  return buildTag(Callable, matcher);
};

export const buildRegexMatcherTag = (matcher) => {
  if (!isString(matcher)) throw new Error();

  // TODO more rigorous check?
  return buildTag(RegexMatcher, matcher.endsWith('y') ? matcher : matcher + 'y');
};

export const buildStringMatcherTag = (matcher) => {
  if (!isString(matcher)) throw new Error();
  return buildTag(StringMatcher, matcher);
};

export const buildInstructionTag = (instr) => {
  if (!isRecord(instr)) throw new Error();

  return buildTag(Instruction, instr);
};

export const buildTagTag = (tag) => {
  if (!isString(tag)) throw new Error();

  return buildTag(Tag, tag);
};

export const buildNodeTag = (node) => {
  if (!isNode(node)) throw new Error();
  return buildTag(Node, node);
};

export const buildTreeNodeMatcherTag = (matcher) => {
  return buildTag(TreeNodeMatcher, freezeRecord(matcher));
};

export const buildTreeNodeMatcher = (
  flags,
  type = null,
  name = null,
  literalValue = null,
  attributes = '{}',
  children = [],
  isSelfClosing = literalValue === null && !children.length,
) => {
  freezeRecord(flags);
  freezeRecord(children);

  let { token: isToken, object: isObject, array: isArray, shift: isShift } = flags;

  if (!isString(attributes)) throw new Error();

  return freezeRecord({
    isToken,
    isObject,
    isArray,
    isShift,
    isComponent: false,
    type,
    name,
    literalValue,
    attributes,
    children,
    isSelfClosing,
  });
};

export const buildGapNodeMatcherTag = (matcher) => {
  return buildTag(GapNodeMatcher, freezeRecord(matcher));
};

export const buildNullNodeMatcherTag = (matcher) => {
  return buildTag(NullNodeMatcher, freezeRecord(matcher));
};
