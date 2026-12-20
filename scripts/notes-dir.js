'use strict';

// 让 source/_notes/ 中的 Markdown 文件像 source/_posts/ 一样被 Hexo 完整处理
// （支持 front-matter、Pandoc、TOC、评论、摘要、日期、分页、搜索等全部特性）
const { extname } = require('path');
const { Pattern } = require('hexo-util');
const createPostProcessor = require('hexo/dist/plugins/processor/post');
const { isTmpFile, isHiddenFile, isMatch } = require('hexo/dist/plugins/processor/common');

const NOTES_DIR = '_notes/';
const postProcessor = createPostProcessor(hexo);

hexo.extend.processor.register(
  new Pattern(path => {
    if (isTmpFile(path) || !path.startsWith(NOTES_DIR)) return;
    const rel = path.substring(NOTES_DIR.length);
    if (!rel || isHiddenFile(rel)) return;
    let renderable = hexo.render.isRenderable(path) && !isMatch(path, hexo.config.skip_render);
    if (renderable && hexo.config.post_asset_folder) {
      renderable = extname(hexo.config.new_post_name) === extname(path);
    }
    return { published: true, path: rel, renderable };
  }),
  file => postProcessor.process(file)
);
