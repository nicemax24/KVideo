import type { VideoSource } from '@/lib/types';

// Curated 2026-12-20: tested 198 sources from puppet680/KVideo-config + 335459215/kvideo-sources + existing list; kept fastest with search results and m3u8 play URLs.
export const DEFAULT_SOURCES: VideoSource[] = [
  { id: 'jiangyu', name: '鲸鱼资源', baseUrl: 'https://jyzyapi.com/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 1 },
  { id: 'moduzy', name: '魔都影视', baseUrl: 'https://www.moduzy.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 2 },
  { id: 'hongniu3', name: '红牛资源3', baseUrl: 'https://www.hongniuzy3.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 3 },
  { id: 'bdzy', name: '百度云zy', baseUrl: 'https://api.apibdzy.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 4 },
  { id: 'modudm', name: '魔都动漫', baseUrl: 'https://caiji.moduapi.cc/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 5 },
  { id: '360zy', name: '360 资源', baseUrl: 'https://360zyzz.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 6 },
  { id: 'ryzy', name: '如意资源', baseUrl: 'https://cj.rycjapi.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 7 },
  { id: 'jinying', name: '金鹰点播', baseUrl: 'https://jinyingzy.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 8 },
  { id: 'wujinnet', name: '无尽NET', baseUrl: 'https://api.wujinapi.net/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 9 },
  { id: 'zuidazy-co', name: '最大点播', baseUrl: 'https://zuidazy.me/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 10 },
  { id: 'feifan', name: '非凡资源', baseUrl: 'http://ffzy5.tv/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 11 },
  { id: 'www-huyaapi-com', name: '虎牙资源', baseUrl: 'https://www.huyaapi.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 12 },
  { id: 'baofeng2', name: '暴风APP', baseUrl: 'https://app.bfzyapi.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 13 },
  { id: 'hhzy', name: '豪华资源', baseUrl: 'https://hhzyapi.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 14 },
  { id: 'feifancj2', name: '非凡采集HTTPS', baseUrl: 'https://cj.ffzyapi.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 15 },
  { id: 'youku', name: '优酷资源', baseUrl: 'https://api.ukuapi.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 16 },
  { id: 'xinlang', name: '新浪资源', baseUrl: 'https://api.xinlangapi.com/xinlangapi.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 17 },
  { id: 'lzizy-net', name: '量子影视', baseUrl: 'https://cj.lziapi.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 18 },
  { id: 'mahua-1080zyku', name: '麻花资源', baseUrl: 'https://api.1080zyku.com/inc/api_mac10.php', searchPath: '', detailPath: '', enabled: true, priority: 19 },
  { id: 'jisu', name: '极速资源', baseUrl: 'https://jszyapi.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 20 },
  { id: 'ikun', name: 'iKun资源', baseUrl: 'https://ikunzyapi.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 21 },
  { id: 'subo', name: '速播资源', baseUrl: 'https://subocaiji.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 22 },
  { id: 'uku', name: 'U酷影视', baseUrl: 'https://api.ukuapi88.com/api.php/provide/vod', searchPath: '', detailPath: '', enabled: true, priority: 23 },
];
