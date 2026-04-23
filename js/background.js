// 后台服务
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // 首次安装时的初始化
    console.log('Markdown Notes extension installed');
  }
});
