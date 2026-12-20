'use strict';

// 替代手动修改 node_modules/hexo-generator-index2/lib/generator2.js
// 为 /notes/ 列表页设置中文页面标题
hexo.extend.filter.register('template_locals', function (locals) {
  const page = locals.page;
  if (page && typeof page.path === 'string' && /^notes(\/|$)/.test(page.path)) {
    page.title = '随笔';
  }
  return locals;
});
