const { createElement } = require('react');

const IGNORED = new Set(['children', 'testID', 'patternTransform', 'patternUnits', 'origin', 'rotation']);

const tag = (name) => (props) => {
  const rest = Object.fromEntries(Object.entries(props).filter(([key]) => !IGNORED.has(key)));
  if (props.testID !== undefined) rest['data-testid'] = props.testID;
  return createElement(name, rest, props.children);
};

module.exports = { Circle: tag('circle'), Defs: tag('defs'), G: tag('g'), Line: tag('line'), Path: tag('path'), Pattern: tag('pattern'), Rect: tag('rect'), Svg: tag('svg'), Text: tag('text') };
